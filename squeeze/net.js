// Fresh Squeeze: how the host's screen and the players' phones talk during a live game.
// Fresh has no server, so messages pass through free public MQTT relays over secure WebSockets (BROKERS). Everyone
// connects to all of them and repeats are dropped, so a game goes on while any one works on that Wi-Fi.
// What passes through is locked (AES-GCM) with a key made from the game code, and the channel's name is made from the code
// too: the relay sees neither the code nor the words. Nothing is stored there (no "retain"). Only the game's pip names,
// answers and scores are ever sent. To use a server of our own one day, change BROKERS.
//   const net = await SqueezeNet.open(code, 'host' | 'player', (message) => {...}, (howManyRelays) => {...});  net.send(object); net.close();
(function (root) {
  const BROKERS = ['wss://mqtt.eclipseprojects.io:443/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  // codes leave out letters and numbers that look alike (I, L, O, 0, 1)
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', CODE = /^[A-HJKMNP-Z2-9]{6}$/;
  const newCode = () => { let s = ''; while (s.length < 6) { const b = crypto.getRandomValues(new Uint8Array(1))[0]; if (b < 248) s += ABC[b % 31]; } return s; };
  const clean = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const te = new TextEncoder(), td = new TextDecoder();
  async function keys(code) {
    const base = await crypto.subtle.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('fresh-squeeze-1'), iterations: 150000 }, base, 384));
    return { key: await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), topic: 'fsq1/' + [...bits.slice(32)].map(b => b.toString(16).padStart(2, '0')).join('') };
  }
  // ---- the little of MQTT 3.1.1 that is needed: connect, subscribe, publish (QoS 0), ping ----
  const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  function packet(type, body) { const len = []; let n = body.length; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; len.push(b); } while (n); const p = new Uint8Array(1 + len.length + body.length); p[0] = type; p.set(len, 1); p.set(body, 1 + len.length); return p; }
  function relay(url, topicIn, onData, onState) {
    let ws, ping, retry, slow, up = false, dead = false, wait = 1500, heard = 0, buf = new Uint8Array(0);
    const state = x => { if (x !== up) { up = x; onState(); } };
    function connect() {
      if (dead) return; clearTimeout(retry); try { ws = new WebSocket(url, 'mqtt'); } catch { return; } ws.binaryType = 'arraybuffer'; buf = new Uint8Array(0);
      slow = setTimeout(() => { if (!up) drop(); }, 9000);
      ws.onopen = () => ws.send(packet(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str('fsq' + Math.random().toString(36).slice(2, 14))]));
      ws.onmessage = e => { heard = Date.now(); const add = new Uint8Array(e.data), all = new Uint8Array(buf.length + add.length); all.set(buf); all.set(add, buf.length); buf = all; read(); };
      ws.onclose = () => drop();
    }
    // a phone that slept, or changed Wi-Fi, can hold a socket that looks open and is not: let go of it at once, don't wait to be told
    function drop(now) { clearTimeout(slow); clearInterval(ping); clearTimeout(retry); if (ws) { ws.onopen = ws.onmessage = ws.onclose = null; try { ws.close(); } catch { /* already closed */ } } state(false); if (!dead) { retry = setTimeout(connect, now ? 0 : wait); wait = now ? 1500 : Math.min(wait * 1.7, 8000); } }
    const beat = (ms = 4000) => { if (ws.readyState !== 1) return; const t = Date.now(); ws.send(packet(0xC0, [])); setTimeout(() => { if (!dead && up && heard < t) drop(1); }, ms); };
    function read() {
      for (;;) {
        if (buf.length < 2) return; let len = 0, mul = 1, i = 1, b; do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * mul; mul *= 128; } while (b & 128 && i < 5); if (buf.length < i + len) return;
        const type = buf[0] >> 4, body = buf.slice(i, i + len); buf = buf.slice(i + len);
        if (type === 2) { if (body[1]) { drop(); return; } ws.send(packet(0x82, [0, 1, ...str(topicIn), 0])); ping = setInterval(() => beat(), 8000); }
        else if (type === 9) { wait = 1500; state(true); }
        else if (type === 3) onData(body.slice(2 + (body[0] << 8 | body[1])));
      }
    }
    connect();
    return { get up() { return up; }, poke() { if (dead) return; if (up) beat(2500); else if (ws?.readyState !== 0) drop(1); }, publish(topic, data) { if (!up || ws.readyState !== 1) return; const t = str(topic), p = new Uint8Array(t.length + data.length); p.set(t); p.set(data, t.length); ws.send(packet(0x30, p)); }, close() { dead = true; drop(); } };
  }
  async function open(code, role, onMessage, onState = () => {}) {
    const { key, topic } = await keys(code), mine = topic + (role === 'host' ? '/p' : '/h'), theirs = topic + (role === 'host' ? '/h' : '/p'), seen = new Set(); let relays = [];
    const got = async data => { try { const plain = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12))), m = JSON.parse(td.decode(plain)); if (seen.has(m._)) return; seen.add(m._); if (seen.size > 4000) seen.delete(seen.values().next().value); onMessage(m); } catch { /* not ours */ } };
    const list = root.SQUEEZE_BROKERS || BROKERS; relays = list.map(u => relay(u, mine, got, () => onState(relays.filter(r => r.up).length)));
    const poke = () => relays.forEach(r => r.poke()), seenAgain = () => { if (!document.hidden) poke(); }; if (typeof document !== 'undefined') { document.addEventListener('visibilitychange', seenAgain); addEventListener('online', poke); addEventListener('pageshow', poke); }
    return { poke, async send(m) { const iv = crypto.getRandomValues(new Uint8Array(12)), body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify({ ...m, _: Math.random().toString(36).slice(2, 12) })))), out = new Uint8Array(12 + body.length); out.set(iv); out.set(body, 12); for (const r of relays) r.publish(theirs, out); }, get up() { return relays.filter(r => r.up).length; }, close() { if (typeof document !== 'undefined') { document.removeEventListener('visibilitychange', seenAgain); removeEventListener('online', poke); removeEventListener('pageshow', poke); } relays.forEach(r => r.close()); } };
  }
  // one page playing by itself: the same two ends, with no network
  function pair() { const a = {}, b = {}; const link = (x, y) => { x.up = 1; x.close = x.poke = () => {}; x.send = m => { const s = JSON.stringify(m); setTimeout(() => y.on && y.on(JSON.parse(s)), 0); }; }; link(a, b); link(b, a); return [a, b]; }
  root.SqueezeNet = { open, pair, newCode, clean, isCode: s => CODE.test(s), BROKERS };
})(typeof window === 'undefined' ? globalThis : window);
