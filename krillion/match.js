// Krillion: reads the question files (data/<subject>.txt) and decides whether a typed answer is on the list.
// Used by the page (window.KrillMatch) and by tests/krillion.test.mjs, so what is tested is what students get.
//
// A question file:
//   ? Name a noble gas.            a question. "?*" also puts it in Coordinated Science; "?=" (or "?*=") means exact
//                                  spelling only (numbers, code, pinyin), with no allowance for typos
//   ~ They have full outer shells.  one line shown after the answer
//   1: helium | He; neon | Ne      answers by rarity, 1 (everyone says it) to 8 (one in a krillion);
//                                  (exactly one 8 a question: the page keeps it secret until it is found);
//                                  ";" between answers, "|" between ways of writing one answer
//                                  a Chinese answer is written "妈妈 māma": characters or pinyin both count
//   x: hydrogen :: Group I or on its own, not a noble gas     near misses that must never count, with the reason
(function (root) {
  // Traditional characters read as their simplified forms, so either script is accepted
  const TRAD = '媽妈爺爷奶奶哥哥書书學学說说話话語语國国車车飛飞機机雞鸡魚鱼豬猪馬马鳥鸟龍龙貓猫狗狗麵面飯饭湯汤餃饺紅红藍蓝綠绿黃黄銀银顏颜頭头髮发臉脸腳脚長长個个們们兒儿孫孙親亲愛爱歡欢樂乐氣气電电腦脑視视聽听讀读寫写買买賣卖貴贵錢钱塊块點点時时間间週周歲岁號号門门開开關关東东西西遠远進进過过這这誰谁幾几麼么嗎吗為为從从會会對对錯错覺觉師师醫医護护員员農农場场廠厂館馆圖图樓楼廚厨廳厅臥卧潔洁濕湿熱热涼凉雲云風风陰阴節节慶庆燈灯籠笼餅饼舊旧業业課课數数歷历體体藝艺術术畫画網网籃篮乒乒遊游運运動动鐵铁輪轮騎骑計计廣广鐘钟褲裤襯衬裙裙襪袜帽帽條条隻只張张雙双輛辆棟栋裡里邊边後后內内葉叶蘋苹檸柠橘桔蔥葱雖虽還还與与壞坏難难簡简單单輕轻緊紧興兴傷伤擔担讓让請请謝谢';
  const T2S = {};
  for (let i = 0; i + 1 < TRAD.length; i += 2) T2S[TRAD[i]] = TRAD[i + 1];

  const base = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').normalize('NFC')
    .replace(/[\u3400-\u9fff]/g, (c) => T2S[c] || c).replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/[−–—]/g, '-').replace(/⁄/g, '/');
  const exactKey = (s) => base(s).replace(/\s+/g, '');
  // one word to its stem: batteries -> battery, waves -> wave
  const stem = (w) => (w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.length > 3 && w.endsWith('s') && !/(?:ss|https)$/.test(w) ? w.slice(0, -1) : w);
  function looseKey(s) {
    let t = base(s).replace(/&/g, ' and ').replace(/\b([a-z])\+\+/g, '$1plusplus').replace(/\b([a-z])#/g, '$1sharp').replace(/\^/g, '').replace(/'/g, '').replace(/(\d),(?=\d{3})/g, '$1')
      .replace(/(^|[^\w])-(?=\d)/g, '$1~').replace(/(\d)\.(?=\d)/g, '$1_').replace(/(\w)\/(?=\w)/g, '$1÷')
      .replace(/[^a-z0-9~_÷%\u0370-\u03ff\u3400-\u9fff]+/g, ' ').trim();
    t = t.replace(/^(?:(?:an?|the|to|its|it is|some|by|using|use of|because of)\s+)+(?=\S)/, '');
    return t.split(' ').map(stem).join('');
  }
  const keyOf = (q, s) => (q.exact ? exactKey(s) : looseKey(s));

  function distance(a, b, max) {          // edit distance (a swap of neighbours counts once), or max + 1
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
      }
      if (Math.min(...c) > max) return max + 1;
      p2 = p; p = c;
    }
    return p[b.length];
  }

  function parse(text) {
    const out = [];
    let q = null;
    text.split(/\r?\n/).forEach((raw, i) => {
      const line = raw.trim();
      if (!line || line[0] === '#') return;
      const bad = (why) => { throw new Error('line ' + (i + 1) + ': ' + why + ': ' + line); };
      let m = line.match(/^\?(\*?)(=?)\s+(.+)$/);
      if (m) { q = { q: m[3], shared: !!m[1], exact: !!m[2], note: '', answers: [], no: [] }; out.push(q); return; }
      if (!q) bad('no question yet');
      if (line[0] === '~') { q.note = line.slice(1).trim(); return; }
      m = line.match(/^([1-8x]):\s*(.+)$/);
      if (!m) bad('not understood');
      if (m[1] === 'x') {
        const [names, why] = m[2].split(/\s+::\s+/);
        for (const n of names.split('|')) q.no.push({ name: n.trim(), why: (why || '').trim() });
        return;
      }
      for (const a of m[2].split(';')) {
        const names = a.split('|').map((s) => s.trim()).filter(Boolean);
        // "妈妈 māma" is shown as it is and typed as either half
        // Two words can share a pinyin (件 and 间): the commoner one, first in the file, gets it, and the other needs its character
        const pinyin = [];
        for (const n of names.slice()) { const h = n.match(/^([\u3400-\u9fff]+) ([^\u3400-\u9fff]+)$/); if (h) { names.push(h[1], h[2]); pinyin.push(h[2]); } }
        if (names.length) q.answers.push({ name: names[0], names, pinyin, tier: +m[1] });
      }
    });
    return out;
  }

  // -> {answer} when it counts, {no} for a named near miss, or {} when it is not on the list
  function check(q, typed) {
    const k = keyOf(q, typed);
    if (!k) return {};
    if (!q.keys) {
      q.keys = q.answers.flatMap((a) => a.names.map((n) => [keyOf(q, n), a]));
      q.noKeys = q.no.map((n) => [keyOf(q, n.name), n]);
    }
    const hit = q.keys.find((e) => e[0] === k);
    if (hit) return { answer: hit[1], exact: true };
    const miss = q.noKeys.find((e) => e[0] === k);
    if (miss) return { no: miss[1] };
    if (q.exact || /[\d\u3400-\u9fff]/.test(k) || k.length < 5) return {};
    const max = k.length >= 9 ? 2 : 1;
    let best = max + 1, found = [];
    for (const [key, a] of q.keys) {
      if (key.length < 5 || /\d/.test(key)) continue;
      const d = distance(k, key, key.length >= 9 ? max : 1);
      if (d > (key.length >= 9 ? max : 1)) continue;
      if (d < best) { best = d; found = [a]; } else if (d === best && !found.includes(a)) found.push(a);
    }
    if (found.length !== 1) return {};
    const near = q.noKeys.find(([key]) => distance(k, key, best) <= best);
    return near ? { no: near[1] } : { answer: found[0], exact: false };
  }

  const api = { parse, check, keyOf, distance };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.KrillMatch = api;
})(typeof window !== 'undefined' ? window : globalThis);
