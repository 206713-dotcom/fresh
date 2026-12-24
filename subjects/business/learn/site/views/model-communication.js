/* EcBiz Business — Communication methods and barriers (lesson 2.3).
 *
 * One interactive model for lesson 2.3: pick a situation (urgent freezer failure, policy change for all staff,
 * external customer complaint, quick praise for a team), a method (meeting, email, text message, social media,
 * phone call, letter, poster, noticeboard) and a barrier. The canvas draws an illustrative qualitative profile of
 * the method (speed, low cost, reach, written record) and a message-clarity gauge; the read-out explains the
 * channel (internal or external), how the method fits the situation, and the lesson's fix for the barrier.
 * Everything comes from lesson 2.3; the bar levels and clarity percentage are illustrative, not measured data.
 * Registered through Models.register() so Models.mount() mounts, restores and tears it down like any live model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Same palette as models.js: picked at draw time because theme-shop.js applies html.dark after this file parses. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };

  /* Word for each qualitative level 0–3. Longer bar always means "more of the good thing": faster, lower cost,
     wider reach, stronger written record. */
  const W = {
    speed: ['Slow', 'Moderate', 'Fast', 'Very fast'],
    cost: ['High cost', 'Medium cost', 'Low cost', 'Very low cost'],
    reach: ['Narrow', 'Limited', 'Wide', 'Very wide'],
    record: ['None', 'Limited', 'Some', 'Strong']
  };

  /* The four situations from the lesson context and its practice question. All are internal or external
     communication, and each has an audience and a purpose that should shape the medium. */
  const SIT_ORDER = ['freezer', 'policy', 'complaint', 'praise'];
  const SITS = {
    freezer: {
      label: 'Urgent freezer failure', tag: 'Internal communication', audience: 'Staff on the shop floor',
      purpose: 'A supermarket manager finds a broken freezer at 6 p.m. Stock worth thousands of pounds could spoil overnight, the store closes at 9 p.m. and staff are on the shop floor.',
      need: 'Urgent and simple: the message must reach staff immediately and be confirmed.'
    },
    policy: {
      label: 'Policy change for all staff', tag: 'Internal communication', audience: 'All staff inside the business',
      purpose: 'A new policy must be explained so that instructions are understood and decisions are implemented.',
      need: 'Reach everyone, keep a written record and invite feedback.'
    },
    complaint: {
      label: 'External customer complaint', tag: 'External communication', audience: 'A customer outside the business',
      purpose: 'Reply to a customer’s complaint, put things right and keep a record of what was agreed.',
      need: 'Reach the customer directly, keep a written record and check they feel heard.'
    },
    praise: {
      label: 'Quick praise for a team', tag: 'Internal communication', audience: 'One team inside the business',
      purpose: 'Recognise good work and thank the team so they feel valued.',
      need: 'Quick, cheap and personal; a short message is enough.'
    }
  };

  /* The eight methods from lesson 2.3. Speed, low cost, reach and written record are illustrative levels 0–3,
     chosen to show how the methods differ; they are not measured figures. fit gives the method's notes for each
     situation, and channel says whether it is used inside the business, outside it, or both. */
  const M_ORDER = ['meeting', 'email', 'text', 'social', 'phone', 'letter', 'poster', 'notice'];
  const METHODS = {
    meeting: {
      name: 'Meeting', channel: 'Internal or external',
      speed: 3, cost: 1, reach: 1, record: 1,
      fit: {
        freezer: 'A brief face-to-face announcement reaches staff on the shop floor immediately and lets them confirm they have heard; the lesson pairs it with a short text message.',
        policy: 'A meeting lets you explain the policy and answer questions, but getting every member of staff together can be costly and hard to arrange.',
        complaint: 'A face-to-face meeting lets you hear the customer and respond, but it takes time and needs a written follow-up to keep a record.',
        praise: 'A few words at a team meeting are immediate, personal and cheap, and the team can respond straight away.'
      }
    },
    email: {
      name: 'Email', channel: 'Internal or external',
      speed: 3, cost: 3, reach: 3, record: 3,
      fit: {
        freezer: 'Email is fast and cheap, but staff on the shop floor may not check it before the store closes at 9 p.m.',
        policy: 'Email is fast, cheap and reaches all staff, and it leaves a written record of the policy that staff can read again.',
        complaint: 'Email reaches the customer quickly, is cheap and keeps a written record of the complaint and the reply.',
        praise: 'Email is fast, cheap and reaches the whole team with a written record, though it can feel less personal than telling them directly.'
      }
    },
    text: {
      name: 'Text message', channel: 'Internal or external',
      speed: 3, cost: 3, reach: 2, record: 2,
      fit: {
        freezer: 'A short text message reaches staff immediately; the lesson pairs it with a face-to-face briefing so receipt is confirmed.',
        policy: 'A text message is fast and cheap, but it is short and informal — not the best way to explain a policy in full.',
        complaint: 'A text message is fast and cheap, but it is short and informal for a serious complaint that needs a fuller reply and record.',
        praise: 'A short text message is immediate, cheap and personal — well suited to a quick, simple message of thanks.'
      }
    },
    social: {
      name: 'Social media', channel: 'Mainly external',
      speed: 3, cost: 3, reach: 3, record: 1,
      fit: {
        freezer: 'Social media is fast and wide, but it is mainly an external channel for customers and the public, not a reliable way to alert staff on shift.',
        policy: 'Social media is fast and wide, but it is mainly external communication; a policy for all staff is internal communication.',
        complaint: 'Social media is public and wide, but a complaint is usually better answered directly with the customer than in front of an audience.',
        praise: 'Social media is fast and wide, but it is mainly external; praise for a team is internal communication and can be kept personal.'
      }
    },
    phone: {
      name: 'Phone call', channel: 'Internal or external',
      speed: 3, cost: 2, reach: 1, record: 0,
      fit: {
        freezer: 'A phone call is immediate and lets the receiver confirm, but ringing staff one by one is slow and leaves no written record.',
        policy: 'Phone calls are immediate and allow questions, but calling every member of staff takes time and leaves no written record of the policy.',
        complaint: 'A phone call is personal and immediate and allows feedback, but it leaves no written record unless notes are made afterwards.',
        praise: 'A phone call is immediate and personal, but calling each team member takes time and leaves no written record.'
      }
    },
    letter: {
      name: 'Letter', channel: 'Mainly external',
      speed: 0, cost: 1, reach: 1, record: 3,
      fit: {
        freezer: 'A letter is far too slow for an urgent freezer failure; it would not reach staff on the shop floor before the store closes.',
        policy: 'A letter gives a formal written record, but it is slow and costly to send to every member of staff when faster internal channels exist.',
        complaint: 'A letter is a formal external channel with a strong written record, but it is slow when the customer wants a quick reply.',
        praise: 'A letter is formal and slow — too much cost and effort for a quick word of thanks.'
      }
    },
    poster: {
      name: 'Poster', channel: 'Internal or external',
      speed: 1, cost: 2, reach: 2, record: 1,
      fit: {
        freezer: 'A poster takes time to create and display, and staff may not look at it in time to save the stock.',
        policy: 'A poster is cheap and can remind staff of the key points, but on its own it cannot explain a policy in detail or check understanding.',
        complaint: 'A poster speaks to many people at once, not to one customer, so it cannot answer an individual complaint.',
        praise: 'A poster is a one-way message for many people; a quick, personal thank-you is better given to the team directly.'
      }
    },
    notice: {
      name: 'Noticeboard', channel: 'Internal',
      speed: 1, cost: 3, reach: 1, record: 2,
      fit: {
        freezer: 'A notice on the staff noticeboard may be missed, and the lesson notes it would not reach staff in time to save the stock.',
        policy: 'A noticeboard is cheap, but staff may miss it, so it works only as a reminder alongside a channel that reaches everyone.',
        complaint: 'A noticeboard is an internal channel and cannot reply to an individual customer’s complaint.',
        praise: 'A noticeboard is cheap and can recognise a team, but it may be missed and is less personal than telling the team directly.'
      }
    }
  };

  /* The six barrier choices: none plus the five barriers named in the lesson. drop is the illustrative fall in
     the clarity gauge; text names the barrier and gives the lesson's way of removing it. */
  const BAR_ORDER = ['none', 'unclear', 'overload', 'noise', 'attitudes', 'culture'];
  const BARRIERS = {
    none: {
      label: 'None', canvas: 'No barrier', drop: 0,
      text: 'No barrier selected. Use plain language, choose the right channel, reduce information overload, encourage feedback and check that the receiver understands.'
    },
    unclear: {
      label: 'Unclear language', canvas: 'Barrier: unclear language', drop: 65,
      text: 'Jargon or long words stop the receiver understanding. <b>Fix:</b> use plain language, then check that the receiver understands.'
    },
    overload: {
      label: 'Information overload', canvas: 'Barrier: information overload', drop: 60,
      text: 'Too much detail hides the key message. <b>Fix:</b> reduce information overload — keep only what the receiver needs — then check understanding.'
    },
    noise: {
      label: 'Noise', canvas: 'Barrier: noise', drop: 50,
      text: 'Background sound or a distracting setting blocks the message. <b>Fix:</b> choose the right channel — a quieter place or one that gets through — and check that the receiver understands.'
    },
    attitudes: {
      label: 'Poor attitudes', canvas: 'Barrier: poor attitudes', drop: 55,
      text: 'A receiver who ignores the message or resents the sender will not act on it. <b>Fix:</b> encourage feedback and check that the receiver understands.'
    },
    culture: {
      label: 'Cultural differences', canvas: 'Barrier: cultural differences', drop: 60,
      text: 'Words, tone or gestures can mean different things to different people. <b>Fix:</b> use plain language and check that the receiver understands.'
    }
  };

  const clarityOf = b => 100 - BARRIERS[b].drop;

  function cv(canvas, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col, px, al, wt) {
    g.fillStyle = col; g.font = `${wt || 500} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  function rr(g, x, y, w, h, r) { if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }

  window.Models.register('communication', 'Communication methods and barriers', function (root) {
    root.className = 'fig';
    const segBtns = (order, labelOf, on) => order.map(v => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${labelOf(v)}</button>`).join('');
    root.innerHTML = `<div class="fig-head"><h3>Communication methods and barriers</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Illustrative profile of the chosen communication method: horizontal bars for speed, low cost, reach and written record, plus a message clarity gauge. Change the situation, method or barrier to update it."></canvas>
          <div class="ctl">
            <div class="cf-field"><span class="cf-flab" id="bm-com-sit">Situation</span><div class="seg" role="group" aria-labelledby="bm-com-sit" data-seg="situation">${segBtns(SIT_ORDER, v => SITS[v].label, 'freezer')}</div></div>
            <div class="cf-field"><span class="cf-flab" id="bm-com-meth">Method</span><div class="seg" role="group" aria-labelledby="bm-com-meth" data-seg="method">${segBtns(M_ORDER, v => METHODS[v].name, 'text')}</div></div>
            <div class="cf-field"><span class="cf-flab" id="bm-com-bar">Barrier</span><div class="seg" role="group" aria-labelledby="bm-com-bar" data-seg="barrier">${segBtns(BAR_ORDER, v => BARRIERS[v].label, 'none')}</div></div>
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note"><b>Illustrative figures:</b> the bar levels and clarity percentage are a qualitative profile invented to show how the methods differ, not measured data. Internal communication is between people inside the business; external communication reaches customers, suppliers, investors and the public, and the audience and purpose should shape the medium. Barriers include unclear language, information overload, the wrong choice of medium, noise, poor attitudes and cultural differences. Lesson practice: for the 6 p.m. freezer failure the model answer is a short text message backed up by a face-to-face briefing — both are immediate and allow confirmation that the message was received.</p>`;

    const body = root.querySelector('.fig-body'), read = body.querySelector('.read'), canvas = body.querySelector('canvas');
    const S = { situation: 'freezer', method: 'text', barrier: 'none' };

    function draw() {
      const C = dark() ? C_NIGHT : C_DAY, m = METHODS[S.method], clr = clarityOf(S.barrier), bar = BARRIERS[S.barrier];
      const narrow = (canvas.clientWidth || canvas.parentElement.clientWidth || 600) < 440;
      const { g, w, h } = cv(canvas, narrow ? 318 : 334);
      const pad = narrow ? 12 : 16;
      g.clearRect(0, 0, w, h);

      /* Header: method on the left, and the label that keeps the profile honest. */
      txt(g, m.name, pad, 18, C.ink, narrow ? 14 : 15, 'left', 700);
      txt(g, 'Illustrative figures', w - pad, 18, C.ink3, narrow ? 10.5 : 11.5, 'right', 600);
      g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(pad, 31); g.lineTo(w - pad, 31); g.stroke(); g.restore();

      /* Four qualitative bars: speed, low cost, reach, written record. */
      const rows = [
        ['Speed', m.speed, W.speed[m.speed], C.g],
        ['Low cost', m.cost, W.cost[m.cost], C.blue],
        ['Reach', m.reach, W.reach[m.reach], C.lav],
        ['Written record', m.record, W.record[m.record], C.p]
      ];
      const y0 = narrow ? 44 : 46, rowH = narrow ? 48 : 51, bh = narrow ? 9 : 10;
      const bw = w - pad * 2, gap = narrow ? 4 : 5, segW = (bw - gap * 2) / 3;
      rows.forEach(([lab, lvl, word, col], i) => {
        const yl = y0 + i * rowH;
        txt(g, lab, pad, yl, C.ink2, narrow ? 11.5 : 12.5, 'left', 600);
        txt(g, word, w - pad, yl, C.ink, narrow ? 11.5 : 12.5, 'right', 600);
        const top = yl + 11;
        for (let k = 0; k < 3; k++) {
          const x = pad + k * (segW + gap);
          g.save(); g.fillStyle = k < lvl ? col : C.line; g.globalAlpha = k < lvl ? 0.92 : 1;
          g.beginPath(); rr(g, x, top, segW, bh, bh / 2); g.fill(); g.restore();
        }
      });

      /* Separator, then the message clarity gauge. */
      const sepY = y0 + 4 * rowH - 6;
      g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(pad, sepY); g.lineTo(w - pad, sepY); g.stroke(); g.restore();
      const gy = sepY + 24, cCol = clr >= 85 ? C.g : clr >= 60 ? C.gold : C.red;
      txt(g, 'Message clarity', pad, gy, C.ink2, narrow ? 11.5 : 12.5, 'left', 600);
      txt(g, clr + '%', w - pad, gy, cCol, narrow ? 14 : 15, 'right', 700);
      const gtop = gy + 12, gh = narrow ? 11 : 12;
      g.save(); g.fillStyle = C.line; g.beginPath(); rr(g, pad, gtop, bw, gh, gh / 2); g.fill(); g.restore();
      if (clr > 0) {
        const fw = Math.max(gh, bw * clr / 100);
        g.save(); g.fillStyle = cCol; g.beginPath(); rr(g, pad, gtop, fw, gh, gh / 2); g.fill(); g.restore();
      }
      txt(g, bar.canvas, pad, gtop + gh + 16, S.barrier === 'none' ? C.ink3 : cCol, narrow ? 11 : 12, 'left', 600);
    }

    function ui() {
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', b.dataset.v === String(val)));
      });
      const sit = SITS[S.situation], m = METHODS[S.method], bar = BARRIERS[S.barrier], clr = clarityOf(S.barrier);
      read.innerHTML = `<span><b>Situation:</b> ${sit.label} — ${sit.tag}</span>
        <span><b>Audience and purpose:</b> ${sit.audience}. ${sit.purpose}</span>
        <span>Method</span>
        <span class="big">${m.name}</span>
        <span><b>Channel:</b> ${m.channel} · <b>Written record:</b> ${W.record[m.record].toLowerCase()}</span>
        <span style="font-size:13.5px"><b>Speed:</b> ${W.speed[m.speed]} · <b>Cost:</b> ${W.cost[m.cost]} · <b>Reach:</b> ${W.reach[m.reach]}</span>
        <span><b>In this situation:</b> ${m.fit[S.situation]}</span>
        <span><b>Message clarity:</b> ${clr}% (illustrative)${S.barrier === 'none' ? ' — no barrier selected' : ' — ' + bar.label.toLowerCase()}</span>
        <span><b>${S.barrier === 'none' ? 'Removing barriers:' : 'Barrier — ' + bar.label + ':'}</b> ${bar.text}</span>`;
      draw();
    }

    /* Listeners sit on .fig-body, the same data-k / data-seg conventions models.js redraw restores. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      S[b.parentElement.dataset.seg] = b.dataset.v; ui();
    });
    ui();
  }, ['l2-3']);
})();
