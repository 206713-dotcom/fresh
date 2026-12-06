const setTextArt = (() => {
  const SEED = "#f1cc86";
  const DARK = "#152932";
  const LEAF = "#4c8976";
  const PINK = "#ed9b9a";
  const CREAM = "#fff1ce";
  const BLUE = "#85b8cc";

  function paint(canvas, shot, drama, phase = 0, progress = 0) {
    const [motif, action] = shot;
    const move = (start, end, from, to) => {
      const fraction = Math.min(1, Math.max(0, (progress - start) / (end - start)));
      return from + (to - from) * fraction * fraction * (3 - 2 * fraction);
    };
    const wave = (speed = 1, offset = 0) => phase ? Math.sin(phase * speed + offset) : 0;
    const motion = (...names) => names.includes(action);
    const pursuit = motion("pursue", "raid", "escape");
    const camera = move(0, 1, 1, motion("reveal", "spell", "claim", "discover") ? 1.11 : 1.035);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.scale(width / 640, height / 320);
    ctx.translate(320, 151);
    ctx.scale(camera, camera);
    ctx.translate(-320, -151);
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

    function person(x, y, scale, clothes, facing = 1, walking = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(facing * scale, scale);
      const skin = "#b97758";
      oval(0, 78, 27, 6, "#192d35");
      path([[-12,22],[-21+walking,71]], null, DARK, 12);
      path([[11,22],[22-walking,71]], null, DARK, 12);
      path([[-10,-30],[-24,-12],[-25,29],[18,29],[22,-13],[11,-30]], clothes);
      path([[16,-21],[28,-1],[43-walking,-7+walking]], null, clothes, 8);
      oval(45-walking,-7+walking,5,5,skin);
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
      ctx.rotate(wave(1.7) * .022);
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
      ctx.bezierCurveTo(89,56,94,-47+wave(5)*15,53,-41+wave(5)*15);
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

    function plane(x, y) {
      path([[x,y],[x+57,y+16],[x+81,y+9],[x+72,y+20],[x+50,y+24],
        [x+39,y+34],[x+32,y+34],[x+35,y+23],[x,y+9]],CREAM);
    }

    function sparkTrail(x, y, length = 54) {
      for (let i = 0; i < 7; i++) {
        const drift = (phase * 21 + i * 13) % length;
        star(x + i * 12 + wave(4,i)*6, y - drift, 3+i%3, i%2 ? SEED : CREAM);
      }
    }

    function personEntering(x, y, to, color, size, facing = 1) {
      person(move(0,.68,x,to), y - Math.abs(wave(9))*3, size, color, facing, wave(9)*12);
    }

    const sky = ctx.createLinearGradient(0,0,0,320);
    sky.addColorStop(0, motion("heat") ? "#785846" : drama ? "#171934" : "#203e45");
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
      case "drought":
      case "rain": {
        const raining = motif === "rain" || (action === "renewal" && progress > .46);
        building(160,202,105,62,CREAM);
        building(264,186,134,78,"#ceaa78");
        for (let i=0; raining && i<68; i++) {
          const x=(i*83+9)%640, y=(i*43+phase*53)%264;
          path([[x,y],[x-7,y+12]],null,BLUE,1.6);
        }
        if (raining) {
          const flight = move(.04,.85,-75,610);
          plane(flight,45);
          const drop = move(.25,.84,-38,217);
          path([[383,drop],[400,drop-31],[417,drop]],null,CREAM,2);
          rect(383,drop,34,22,SEED);
        } else {
          for(let i=0;i<5;i++) path([[225+i*18,256],[262+i*12,273],[236+i*25,295]],null,"#d1a47e",2);
          oval(489,93,49+wave(2)*3,45,SEED);
        }
        personEntering(524,217,448,PINK,.56,-1);
        break;
      }
      case "roof":
      case "house":
        building(186,151,263,138,"#c89970");
        if (motif === "roof") {
          personEntering(257,103,349,SEED,.69);
          plane(move(0,.94,-85,640),63);
        } else {
          personEntering(275,231,321,PINK,.69);
          personEntering(463,240,411,LEAF,.56,-1);
          const spin = phase * (action === "fan" ? 8 : 2);
          for (let i=0; i<3; i++) {
            const angle = spin+i*Math.PI*2/3;
            oval(323+Math.cos(angle)*12,147+Math.sin(angle)*11,11,4,CREAM,angle);
          }
        }
        break;
      case "letters":
        rect(169,203,300,52,"#95634e");
        rect(185,252,17,40,"#785042");
        rect(433,252,17,40,"#785042");
        envelope(move(0,.7,218,274),move(0,.7,199,159),1.45,CREAM,-.28+wave(2)*.08);
        if (motion("open","reveal","write")) {
          const page = move(.18,.73,173,89);
          rect(232,page,74,48,CREAM);
          for(let i=0;i<3;i++) rect(244,page+12+i*9,43-i*4,2,"#95634e");
        }
        envelope(move(.1,.9,395,456),132+wave(3)*7,1.25,SEED,.22+wave(2)*.12);
        envelope(368,205,.63,PINK,.1);
        break;
      case "wedding":
        path([[142,244],[142,105],[492,105],[492,244]],null,PINK,10);
        for(let i=0;i<13;i++) oval(154+i*27,105+Math.sin(i/12*Math.PI)*28,6,9,i%2?PINK:SEED);
        oval(318,253,130,21,BLUE);
        if (action === "splash") {
          for (let i=0;i<12;i++) {
            const arc = Math.sin(move(.27,.8,0,Math.PI));
            oval(318+(i-6)*arc*13,250-arc*(43+i%3*12),3,5,CREAM);
          }
        }
        person(move(0,.66,205,323),motion("splash") ? move(.3,.62,181,255) : 181-wave(5)*9,.65,PINK,1,14*wave(5));
        break;
      case "tree":
      case "crowd":
      case "stall":
        tree(motif==="stall"?421:319,272,1.08,LEAF,true);
        person(motif==="stall"?423:323,action === "climb" ? move(.05,.69,265,122) : 122+wave(2)*2,.45,SEED,1,action === "climb" ? wave(7)*15 : 0);
        if(motif==="crowd") {
          [124,187,257,418,490].forEach((x,i)=>{
            const towardsTree = x<320 ? 1 : -1;
            personEntering(x-towardsTree*90,234,x,[PINK,BLUE,CREAM,LEAF,SEED][i],.48,towardsTree);
          });
          if (action === "ladder") for(let i=0;i<8;i++)
            path([[315-i*6,149+i*14],[346-i*6,149+i*14]],null,SEED,3);
        } else if (motif==="stall") {
          rect(112,220,164,53,"#94614e");
          path([[100,202],[132,164],[263,164],[291,202]],PINK);
          rect(115,202,7,43,SEED);
          rect(271,202,7,43,SEED);
          [142,181,222,248].forEach((x,i)=>oval(x+wave(3,i)*3,221,12,8,SEED));
          if (motion("trade","build")) {
            personEntering(30,229,116,PINK,.55);
            oval(move(.3,.8,116,206),move(.3,.8,216,191)+wave(8)*4,7,6,SEED);
          }
        } else {
          if (action === "build") building(56,214,136,57,"#969fa4");
          else if (action === "climb") van(move(0,.8,76,-140),268,BLUE,"bus");
          else if (action === "forage") personEntering(70,237,215,PINK,.58);
          if (action === "leap") monkey(move(.03,.75,120,288),206-Math.abs(wave(5))*57,.59);
        }
        break;
      case "icecream":
        van(motion("departure","arrive") ? move(0,.83,action === "departure" ? 191 : -140,action === "departure" ? 656 : 191) : 191,262-wave(4)*2,BLUE,"icecream");
        personEntering(505,211,405,PINK,.74,-1);
        person(351+(pursuit ? wave(4)*29 : 0),221,.60,SEED,1,pursuit ? wave(9)*14 : 0);
        break;
      case "pot":
        path([[231,243],[248,202],[262,226],[279,186],[297,235],[319,192],[333,231],[365,208],[386,251]],PINK);
        path([[221,176],[238,230],[270,250],[370,250],[403,229],[420,176]],"#704859");
        oval(320,177,107,22,DARK);
        oval(320,175,80,12,"#d68a64");
        if (action === "spy") {
          personEntering(573,170,440,LEAF,.73,-1);
          path([[418,139],[525,105]],null,"#785345",8);
        }
        if (motion("stir","hunger")) path([[329+wave(4)*40,176],[377+wave(4)*42,97]],null,SEED,7);
        for(let i=0;i<5;i++) {
          const x=270+i*24+Math.sin(phase*2+i)*7;
          path([[x,158],[x-8,139],[x+9,117],[x+3,96]],null,CREAM,2);
        }
        break;
      case "bottle":
      case "monkey": {
        path([[114,249],[513,232]],null,"#785345",17);
        const leap = Math.abs(wave(5)) * (motion("leap","steal","carry","raid") ? 55 : 17);
        const monkeyX = move(0,.93,motion("carry") ? 253 : 515,motion("carry") ? -94 : 294);
        monkey(monkeyX,201-leap,1.35);
        monkey(move(.11,.94,575,447),209-Math.abs(wave(6))*31,.88);
        if (motion("steal","carry")) oval(monkeyX-63,202-leap,action==="carry"?16:11,9,action==="carry"?LEAF:CREAM);
        if (motif==="bottle") {
          bottle(move(0,.8,154,183),212-wave(3)*4,motion("tumble") ? move(.1,.8,-.32,1.6) : -.32);
          bottle(211,224,.28+wave(4)*.17);
        } else {
          tree(127,248,.61,LEAF);
          tree(531,241,.64,LEAF);
        }
        break;
      }
      case "train":
      case "convoy": {
        path([[89,276],[560,276]],null,CREAM,3);
        if (motif==="train") path([[89,285],[560,285]],null,BLUE,3);
        const roll = move(0,.82,action==="departure"?90:-220,action==="departure"?460:action==="stall"?-48:0);
        van(122+roll,251,motif==="train"?PINK:BLUE,motif==="train"?"train":"icecream");
        van(276+roll,251,LEAF,motif==="train"?"train":"bus");
        van(430+roll,251,motif==="train"?BLUE:SEED,motif==="train"?"train":"bus");
        if (motion("escape","raid","commute")) personEntering(140,222,337,PINK,.68);
        if (action === "stall") rect(271,249,44,26,SEED);
        break;
      }
      case "net": {
        person(452,210,.82,SEED,-1);
        ctx.save();
        ctx.translate(405,242);
        ctx.rotate(move(0,.67,-.35,.23)+wave(3)*.16);
        ctx.translate(-405,-242);
        path([[148,104],[406,242]],null,"#a97550",8);
        oval(159,112,59,34,SEED,.24);
        oval(159,112,54,29,"#42635b",.24);
        for(let i=0;i<7;i++) path([[110+i*14,97],[121+i*15,136]],null,CREAM,1);
        path([[111,108],[208,127]],null,CREAM,1);
        path([[119,120],[200,140]],null,CREAM,1);
        ctx.restore();
        if (action === "pigeon") {
          const x=move(.07,.84,306,584);
          const flap=wave(13)*20;
          oval(x,119,17,8,LEAF,-.2);
          path([[x-3,121],[x-22,103-flap],[x-5,107],[x+12,120]],LEAF);
        } else monkey(move(.08,.9,278,78),226-Math.abs(wave(5))*27,.75);
        break;
      }
      case "guava":
        ctx.save();
        ctx.translate(320,170);
        ctx.rotate(wave(2)*.06);
        ctx.translate(-320,move(0,.9,-141,-170));
        oval(319,171,87,91,"#35634d",-.17);
        oval(312,164,78,82,"#9ab16e",-.17);
        oval(336,139,15,10,"#7f533d",.3);
        path([[321,90],[330,65],[346,50]],null,"#92674c",8);
        oval(353,65,34,13,LEAF,-.34);
        ctx.restore();
        sparkTrail(228,251,50);
        break;
      case "court":
      case "office":
        path([[190,133],[320,75],[450,133]],SEED);
        rect(185,133,270,14,motif==="court"?CREAM:BLUE);
        for (let i=0;i<5;i++) rect(193+i*60,149,16,108,CREAM);
        rect(175,257,290,14,SEED);
        personEntering(185,224,244,PINK,.61);
        personEntering(481,222,397,BLUE,.63,-1);
        if (motion("news","brief","plan","claim")) envelope(move(.27,.83,246,373),209,.56,CREAM,-.1+wave(3)*.15);
        break;
      case "stage":
      case "curtain":
        rect(126,74,389,211,"#262546");
        rect(116,256,409,25,"#aa6066");
        const reveal=move(0,.48,action==="curtain"?-21:35,0);
        path([[123,76],[278+reveal,76],[243+reveal,126],[217+reveal,229],[123,253]],"#a15368");
        path([[518,76],[362-reveal,76],[396-reveal,126],[424-reveal,229],[518,253]],"#a15368");
        path([[127,80],[231,103],[321,111],[412,103],[517,80]],null,SEED,6);
        personEntering(238,204,290,SEED,.63);
        personEntering(411,207,368,motif==="stage"?BLUE:PINK,.59,-1);
        if (motif==="curtain") sparkTrail(407,168);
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
        if (motion("spell","restore")) {
          const y=move(.12,.72,110,205);
          oval(move(.12,.72,383,429),y,6,11,BLUE);
          sparkTrail(387,y+8);
        } else star(422,119+wave(2)*6,17,CREAM);
        break;
      case "sleep":
      case "dawn":
        tree(149,260,.86,"#547493");
        tree(490,258,.82,"#547493");
        oval(318,248,110,15,LEAF,.04);
        ctx.save();
        ctx.translate(325,223);
        ctx.rotate(motif==="dawn" ? move(.1,.8,-1.55,0) : -1.55);
        person(0,0,.72,motif==="sleep"?PINK:BLUE);
        ctx.restore();
        if (motif==="sleep") sparkTrail(247,181);
        else {
          oval(324,move(0,.85,188,130),37,37,SEED);
          path([[267,151],[239,151]],null,SEED,3);
          path([[381,151],[409,151]],null,SEED,3);
        }
        break;
      case "donkey": {
        ctx.save();
        ctx.translate(wave(3)*9,-Math.abs(wave(4))*6);
        person(323,225,1.02,BLUE);
        ctx.globalAlpha = action === "transform" ? move(.18,.59,0,1) : 1;
        oval(325,167,32,28,"#a6a9c7",-.4);
        oval(301,131,10,29,"#b8b5d1",-.48);
        oval(333,127,10,29,"#b8b5d1",.32);
        oval(341,179,23,16,CREAM,-.3);
        oval(344,158,4,4,DARK);
        ctx.restore();
        personEntering(541,223,436,PINK,.62,-1);
        sparkTrail(429,153);
        break;
      }
      case "lovers":
        [155,263,379,489].forEach((x,i) => {
          const direction = i%2 ? -1 : 1;
          const destination = x+(motion("part") ? -direction*48 : direction*45);
          personEntering(x,214,destination,[PINK,BLUE,SEED,LEAF][i],.78,direction);
        });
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
