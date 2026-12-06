const setTextArt = (() => {
  const SEED = "#f1cc86";
  const DARK = "#152932";
  const LEAF = "#4c8976";
  const PINK = "#ed9b9a";
  const CREAM = "#fff1ce";
  const BLUE = "#85b8cc";

  function paint(canvas, motif, drama, phase = 0) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.scale(width / 640, height / 320);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    function path(points, fill, stroke, weight = 2) {
      ctx.beginPath();
      points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      if (fill) {
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = weight;
        ctx.stroke();
      }
    }

    function oval(x, y, rx, ry, fill, turn = 0) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
    }

    function rect(x, y, w, h, fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, w, h);
    }

    function star(x, y, size, color) {
      path([[x - size,y],[x - 2,y - 2],[x,y - size],[x + 2,y - 2],
        [x + size,y],[x + 2,y + 2],[x,y + size],[x - 2,y + 2]], color);
    }

    function envelope(x, y, scale, color, angle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      rect(-46, -29, 92, 58, color);
      path([[-45,-28],[0,7],[45,-28]], null, "#95634e");
      path([[-45,28],[-13,-2]], null, "#95634e");
      path([[45,28],[13,-2]], null, "#95634e");
      oval(0, 7, 8, 8, "#b65058");
      ctx.restore();
    }

    function person(x, y, scale, clothes, facing = 1, skin = "#b97758") {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(facing * scale, scale);
      oval(0, 78, 27, 6, "#192d35");
      path([[-15,20],[-27,71],[-7,72],[1,47],[9,72],[27,72],[14,20]], DARK);
      path([[-10,-30],[-24,-12],[-25,29],[18,29],[22,-13],[11,-30]], clothes);
      path([[16,-21],[28,-1],[43,-7]], null, clothes, 8);
      oval(45,-7,5,5,skin);
      oval(0,-46,16,19,skin);
      oval(-6,-54,13,12,DARK,-.4);
      oval(7,-46,2,2,DARK);
      ctx.restore();
    }

    function tree(x, y, scale, color, fruit = false) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      path([[-22,0],[-8,-63],[-20,-104],[-68,-143],[-59,-151],[-12,-122],[-5,-167],[10,-167],[11,-112],[53,-151],[63,-143],[16,-85],[22,0]], "#735649");
      [[-63,-145,47,33],[-32,-172,49,38],[14,-171,49,45],[65,-153,46,28],
        [45,-187,39,29],[-65,-175,38,24],[0,-209,44,21]].forEach(([cx,cy,rx,ry],i) => {
        oval(cx, cy, rx, ry, i % 3 === 0 ? color : (i % 3 === 1 ? "#427e65" : "#2e655b"));
      });
      if (fruit) [[-46,-151],[-12,-187],[15,-152],[65,-153],[-68,-186],[44,-194]].forEach(([cx,cy]) =>
        oval(cx,cy,6,7,SEED,-.4));
      ctx.restore();
    }

    function monkey(x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(19,22);
      ctx.bezierCurveTo(89,56,94,-47,53,-41);
      ctx.strokeStyle = "#b5b4ae";
      ctx.lineWidth = 7;
      ctx.stroke();
      oval(-18,35,26,11,"#8892a0",-.22);
      oval(6,10,33,29,"#adb0b2",.38);
      oval(-13,-15,10,10,"#d2b4a0");
      oval(-31,-13,27,25,"#adb0b2");
      oval(-38,-9,17,15,DARK);
      oval(-45,-14,2.3,2.3,CREAM);
      oval(-34,-16,2.3,2.3,CREAM);
      ctx.restore();
    }

    function building(x, y, w, h, color) {
      path([[x-8,y],[x+w/2,y-37],[x+w+8,y]], PINK);
      rect(x,y,w,h,color);
      for (let i = 12; i + 10 < w; i += 26) {
        rect(x+i,y+16,13,24,DARK);
        rect(x+i+1,y+17,11,8,SEED);
      }
      rect(x+w/2-9,y+h-31,18,31,DARK);
    }

    function van(x, y, color, kind) {
      const h = kind === "train" ? 70 : 56;
      path([[x,y],[x,y-h],[x+103,y-h],[x+127,y-30],[x+132,y]],color);
      rect(x+92,y-h+9,16,kind === "train" ? 27 : 18,DARK);
      for (let i=0; i < 3; i++) rect(x+11+i*24,y-h+9,18,18,CREAM);
      rect(x,y-14,132,5,SEED);
      oval(x+25,y+1,12,12,DARK);
      oval(x+105,y+1,12,12,DARK);
      oval(x+25,y+1,4,4,CREAM);
      oval(x+105,y+1,4,4,CREAM);
      if (kind === "icecream") {
        path([[x+42,y-h],[x+27,y-h-42],[x+58,y-h-42]],SEED);
        oval(x+42,y-h-47,19,17,PINK,.15);
      }
    }

    function bottle(x, y, turn) {
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(turn);
      path([[-19,45],[-21,-14],[-9,-27],[-8,-49],[8,-49],[9,-27],[21,-14],[19,45]], "#ae714b");
      rect(-10,-53,20,7,CREAM);
      rect(-17,0,34,23,SEED);
      path([[-10,11],[10,11]],null,"#744838",3);
      ctx.restore();
    }

    const sky = ctx.createLinearGradient(0,0,0,320);
    sky.addColorStop(0, drama ? "#171934" : "#203e45");
    sky.addColorStop(1, drama ? "#47456a" : "#637a68");
    rect(0,0,640,320,sky);
    const moon = drama || ["roof","guava","sleep"].includes(motif);
    oval(494,78,41,41,moon ? CREAM : SEED);
    if (moon) oval(511,66,37,38,drama ? "#20233f" : "#294951");
    for (let i=0; i<35; i++) {
      const x=(i*133+47)%633;
      const y=(i*89+26)%171;
      ctx.globalAlpha = .24 + (Math.sin(phase*1.6+i)+1)*.15;
      star(x,y, i%7===0 ? 5 : 2, moon ? CREAM : SEED);
    }
    ctx.globalAlpha = 1;
    path([[0,249],[0,155],[92,174],[173,129],[275,186],[370,142],[444,164],[524,126],[640,184],[640,320],[0,320]],drama ? "#33375a" : "#4f7260");
    path([[0,211],[93,187],[192,223],[320,189],[455,222],[549,186],[640,216],[640,320],[0,320]],drama ? "#2c314b" : "#375d57");
    oval(321,287,236,17,"#223d43");

    switch (motif) {
      case "rain":
        building(160,202,105,62,CREAM);
        building(264,186,134,78,"#ceaa78");
        for (let i=0; i<68; i++) {
          const x=(i*83+9)%640, y=(i*43+phase*53)%264;
          path([[x,y],[x-7,y+12]],null,BLUE,1.6);
        }
        person(448,214,.56,PINK,-1);
        break;
      case "roof":
      case "house":
        building(186,151,263,138,"#c89970");
        person(motif==="roof"? 353 : 321,motif==="roof"?103:234,.69,motif==="roof"?SEED:PINK);
        if (motif==="roof") path([[88,69],[147,91],[171,86],[158,96],[138,98],[127,108],[120,108],[123,97],[88,78]],CREAM);
        else person(411,240,.56,LEAF,-1);
        break;
      case "letters":
        rect(169,203,300,52,"#95634e");
        rect(185,252,17,40,"#785042");
        rect(433,252,17,40,"#785042");
        envelope(274,168,1.45,CREAM,-.28);
        envelope(383,132+Math.sin(phase)*4,1.25,SEED,.22);
        envelope(368,205,.63,PINK,.1);
        break;
      case "wedding":
        path([[142,244],[142,105],[492,105],[492,244]],null,PINK,10);
        for(let i=0;i<13;i++) oval(154+i*27,105+Math.sin(i/12*Math.PI)*28,6,9,i%2?PINK:SEED);
        oval(318,253,130,21,BLUE);
        for (let i=0;i<3;i++) path([[318,251],[291-i*15,199+i*10],[276-i*15,229+i*4]],null,CREAM,3);
        person(323,181,.65,PINK);
        break;
      case "tree":
      case "crowd":
      case "stall":
        tree(motif==="stall"?421:319,272,1.08,LEAF,true);
        person(motif==="stall"?423:323,122,.45,SEED);
        if(motif==="crowd") {
          [124,187,257,418,490].forEach((x,i)=>person(x,234,.48,[PINK,BLUE,CREAM,LEAF,SEED][i],x<320 ? 1 : -1));
        } else if (motif==="stall") {
          rect(112,220,164,53,"#94614e");
          path([[100,202],[132,164],[263,164],[291,202]],PINK);
          rect(115,202,7,43,SEED);
          rect(271,202,7,43,SEED);
          [142,181,222,248].forEach(x=>oval(x,221,12,8,SEED));
        } else {
          van(70,268,BLUE,"bus");
          path([[252,249],[228,234],[213,238]],null,SEED,3);
        }
        break;
      case "icecream":
        van(191,262,BLUE,"icecream");
        person(405,211,.74,PINK,-1);
        person(351,221,.60,SEED);
        break;
      case "pot":
        path([[231,243],[248,202],[262,226],[279,186],[297,235],[319,192],[333,231],[365,208],[386,251]],PINK);
        path([[221,176],[238,230],[270,250],[370,250],[403,229],[420,176]],"#704859");
        oval(320,177,107,22,DARK);
        oval(320,175,80,12,"#d68a64");
        for(let i=0;i<5;i++) {
          const x=270+i*24+Math.sin(phase*2+i)*7;
          path([[x,158],[x-8,139],[x+9,117],[x+3,96]],null,CREAM,2);
        }
        break;
      case "bottle":
      case "monkey":
        path([[114,249],[513,232]],null,"#785345",17);
        monkey(294,201,1.48);
        monkey(447,209,.88);
        if (motif==="bottle") {
          bottle(154,212,-.32);
          bottle(211,224,.28);
        } else {
          tree(127,248,.61,LEAF);
          tree(531,241,.64,LEAF);
        }
        break;
      case "train":
      case "convoy":
        path([[89,276],[560,276]],null,CREAM,3);
        if (motif==="train") path([[89,285],[560,285]],null,BLUE,3);
        van(122,251,motif==="train"?PINK:BLUE,motif==="train"?"train":"icecream");
        van(276,251,LEAF,motif==="train"?"train":"bus");
        van(430,251,motif==="train"?BLUE:SEED,motif==="train"?"train":"bus");
        break;
      case "net":
        person(452,210,.82,SEED,-1);
        path([[148,104],[406,242]],null,"#a97550",8);
        oval(159,112,59,34,SEED,.24);
        oval(159,112,54,29,"#42635b",.24);
        for(let i=0;i<7;i++) path([[110+i*14,97],[121+i*15,136]],null,CREAM,1);
        path([[111,108],[208,127]],null,CREAM,1);
        path([[119,120],[200,140]],null,CREAM,1);
        monkey(262,226,.75);
        break;
      case "guava":
        oval(319,171,87,91,"#35634d",-.17);
        oval(312,164,78,82,"#9ab16e",-.17);
        oval(336,139,15,10,"#7f533d",.3);
        path([[321,90],[330,65],[346,50]],null,"#92674c",8);
        oval(353,65,34,13,LEAF,-.34);
        for(let i=0;i<9;i++) star(188+i*34,219+(i%2)*24,4,SEED);
        break;
      case "court":
      case "office":
        path([[190,133],[320,75],[450,133]],SEED);
        rect(185,133,270,14,motif==="court"?CREAM:BLUE);
        for (let i=0;i<5;i++) rect(193+i*60,149,16,108,CREAM);
        rect(175,257,290,14,SEED);
        person(244,224,.61,PINK);
        person(397,222,.63,BLUE,-1);
        break;
      case "stage":
      case "curtain":
        rect(126,74,389,211,"#262546");
        rect(116,256,409,25,"#aa6066");
        path([[123,76],[278,76],[243,126],[217,229],[123,253]],"#a15368");
        path([[518,76],[362,76],[396,126],[424,229],[518,253]],"#a15368");
        path([[127,80],[231,103],[321,111],[412,103],[517,80]],null,SEED,6);
        person(290,204,.63,SEED);
        person(368,207,.59,motif==="stage"?BLUE:PINK,-1);
        if (motif==="curtain") star(459,140,15,CREAM);
        break;
      case "flower":
        path([[322,254],[317,161],[328,110]],null,LEAF,10);
        oval(289,198,42,13,LEAF,.5);
        oval(348,180,39,12,LEAF,-.53);
        for(let i=0;i<6;i++) {
          const angle=i*Math.PI/3 + phase*.06;
          oval(326+42*Math.cos(angle),122+42*Math.sin(angle),32,19,i%2?PINK:"#c791c0",angle);
        }
        oval(326,122,22,22,SEED);
        star(422,119+Math.sin(phase*2)*6,17,CREAM);
        break;
      case "sleep":
      case "dawn":
        tree(149,260,.86,"#547493");
        tree(490,258,.82,"#547493");
        oval(318,248,110,15,LEAF,.04);
        ctx.save();
        ctx.translate(325,223);
        ctx.rotate(-1.55);
        person(0,0,.72,motif==="sleep"?PINK:BLUE);
        ctx.restore();
        if (motif==="sleep") star(279,173+Math.sin(phase*2)*4,14,SEED);
        else {
          oval(324,150,37,37,SEED);
          path([[267,151],[239,151]],null,SEED,3);
          path([[381,151],[409,151]],null,SEED,3);
        }
        break;
      case "donkey":
        person(323,225,1.02,BLUE);
        oval(325,167,32,28,"#a6a9c7",-.4);
        oval(301,131,10,29,"#b8b5d1",-.48);
        oval(333,127,10,29,"#b8b5d1",.32);
        oval(341,179,23,16,CREAM,-.3);
        oval(344,158,4,4,DARK);
        person(436,223,.62,PINK,-1);
        star(452,120,12,SEED);
        break;
      case "lovers":
        [155,263,379,489].forEach((x,i)=>person(x,212,.78,[PINK,BLUE,SEED,LEAF][i],i%2 ? -1 : 1));
        path([[183,177],[269,132],[356,176]],null,PINK,3);
        path([[337,174],[419,126],[474,164]],null,SEED,3);
        star(319,103,17,CREAM);
        break;
    }
    for (let i=0;i<98;i++) {
      ctx.globalAlpha = i%2 ? .11 : .06;
      oval((i*79+137)%640,(i*43+8)%320,1.3,1,CREAM);
    }
    ctx.restore();
  }
  return { paint };
})();
