// Directions follow the four narrated shots in each lesson. Marks are ground positions
// [x, y, height]. A second mark stages an entrance, exit or movement within the shot.
const setTextDirection = (() => {
  const cast = (name, x, y, height, pose = "stand", to = null, facing = 1) =>
    ({ name, x, y, height, pose, to, facing });
  const scene = (place, effect, ...people) => ({ place, effect, people });
  const cutOnSecondSentence = (from, after) => ({ ...from, after });

  const sampath = (...marks) => cast("sampath", ...marks);
  const kulfi = (...marks) => cast("kulfi", ...marks);
  const pinky = (...marks) => cast("pinky", ...marks);
  const chawla = (...marks) => cast("chawla", ...marks);
  const ammaji = (...marks) => cast("ammaji", ...marks);
  const boy = (...marks) => cast("boy", ...marks);
  const spy = (...marks) => cast("spy", ...marks);
  const brigadier = (...marks) => cast("brigadier", ...marks);
  const hermia = (...marks) => cast("hermia", ...marks);
  const helena = (...marks) => cast("helena", ...marks);
  const lysander = (...marks) => cast("lysander", ...marks);
  const demetrius = (...marks) => cast("demetrius", ...marks);
  const oberon = (...marks) => cast("oberon", ...marks);
  const titania = (...marks) => cast("titania", ...marks);
  const puck = (...marks) => cast("puck", ...marks);
  const bottom = (...marks) => cast("bottom", ...marks);
  const quince = (...marks) => cast("quince", ...marks);
  const theseus = (...marks) => cast("theseus", ...marks);
  const hippolyta = (...marks) => cast("hippolyta", ...marks);
  const egeus = (...marks) => cast("egeus", ...marks);
  const fairy = (...marks) => cast("fairy", ...marks);

  const inTree = () => sampath(191, 143, 92, "perch");
  const family = () => [chawla(323, 266, 115, "gesture", null, -1), ammaji(411, 275, 111, "stand", null, -1), pinky(500, 291, 135, "stand", null, -1)];
  const arrivals = () => [cast("visitor", 682, 294, 133, "walk", [409, 276]), cast("visitor2", 548, 263, 97, "walk", [337, 251]), cast("visitor3", -54, 296, 139, "walk", [273, 287])];
  const officers = () => [chawla(129, 272, 128, "gesture"), cast("official", 273, 266, 117, "stand", null, -1), brigadier(460, 291, 149, "gesture", null, -1)];
  const players = () => [quince(149, 282, 144, "gesture"), cast("player", 285, 269, 110, "stand", null, -1), cast("player2", 386, 269, 111, "stand", null, -1)];
  const couplesAtRest = () => [hermia(121, 257, 106, "sleep"), lysander(237, 291, 123, "sleep"), helena(406, 265, 111, "sleep"), demetrius(515, 302, 118, "sleep")];

  const hullabaloo = {
    1: [
      scene("town", "heat", cast("visitor", 539, 269, 122, "walk", [397, 280], -1)),
      scene("home", "sketch", kulfi(203, 292, 171, "reach", [292, 281])),
      scene("town", "relief", ammaji(142, 280, 124, "stand"), cast("newborn", 157, 213, 33)),
      scene("town", "rain", cast("visitor2", 101, 275, 118, "gesture"), chawla(367, 290, 142, "stand", null, -1)),
    ],
    2: [
      scene("home", "heat", sampath(367, 273, 130, "wake")),
      scene("home", "fan", ammaji(173, 248, 96, "sleep"), chawla(381, 247, 104, "sleep"), sampath(276, 302, 142, "wake")),
      scene("roof", "plane", sampath(138, 290, 155, "walk", [261, 283])),
      scene("roof", "plane", sampath(237, 285, 158, "stand")),
    ],
    3: [
      scene("home", "breakfast", chawla(258, 286, 153, "reach"), kulfi(477, 278, 141, "stand", null, -1)),
      scene("home", "newspaper", chawla(274, 285, 155, "perch")),
      scene("home", "sketch", kulfi(256, 283, 153, "stand")),
      scene("home", "breakfast", chawla(230, 282, 149, "walk", [460, 283]), ammaji(157, 265, 123, "perch"), pinky(508, 280, 121, "stand", null, -1)),
    ],
    4: [
      scene("town", "bicycle", sampath(20, 266, 110, "ride", [354, 273]), pinky(-26, 268, 104, "ride", [307, 275])),
      scene("town", "fence", sampath(90, 282, 141, "duck", [447, 272])),
      scene("post", "letter", sampath(316, 284, 172, "read")),
      scene("post", "letter", sampath(317, 289, 155, "read")),
    ],
    5: [
      scene("wedding", "tray", sampath(89, 296, 143, "walk", [330, 276]), cast("visitor3", 510, 265, 106, "stand", null, -1)),
      scene("home", "mirror", sampath(297, 294, 170, "gesture")),
      scene("wedding", "splash", sampath(215, 257, 133, "jump", [442, 219])),
      scene("wedding", "exit", sampath(337, 281, 141, "walk", [-85, 300], -1), chawla(479, 267, 124, "gesture", null, -1)),
    ],
    6: [
      scene("town", "bus", sampath(70, 301, 138, "walk", [373, 280])),
      scene("town", "escape", sampath(356, 199, 105, "jump", [510, 289])),
      scene("tree", "guavas", sampath(310, 272, 115, "climb", [191, 143], -1)),
      scene("tree", "guavas", inTree()),
    ],
    7: [
      scene("tree", "guavas", inTree(), ...family()),
      scene("orchard", "ladder", inTree(), ammaji(343, 267, 112, "gesture", null, -1), cast("visitor3", 475, 293, 142, "walk", [375, 279], -1)),
      scene("orchard", "letter", inTree(), ...arrivals()),
      scene("orchard", "crowd", inTree(), ...arrivals()),
    ],
    8: [
      scene("orchard", "stall", inTree(), chawla(385, 270, 139, "gesture"), ...arrivals()),
      scene("tree", "bed", inTree(), kulfi(344, 288, 137, "walk", [264, 272], -1), ammaji(457, 268, 112, "stand", null, -1)),
      scene("orchard", "crowd", inTree(), ...arrivals()),
      scene("orchard", "stall", chawla(282, 265, 118, "gesture"), cast("visitor2", 526, 284, 136, "walk", [394, 275], -1)),
    ],
    9: [
      scene("home", "exit", pinky(279, 276, 150, "walk", [675, 299]), ammaji(143, 266, 112, "gesture")),
      scene("town", "van", pinky(92, 289, 142, "walk", [290, 278]), boy(439, 274, 125, "reach", null, -1)),
      scene("town", "teeth", pinky(425, 277, 123, "stand", null, -1), boy(284, 291, 140, "jump", [372, 274])),
      scene("town", "van", pinky(250, 287, 151, "gesture"), boy(388, 268, 119, "stand", null, -1)),
    ],
    10: [
      scene("orchard", "stall", chawla(331, 289, 149, "reach"), ...arrivals()),
      scene("orchard", "bus", chawla(184, 280, 137, "gesture"), cast("visitor", 345, 265, 113, "walk", [255, 278], -1)),
      scene("orchard", "offering", chawla(268, 268, 124, "reach"), cast("visitor2", 463, 281, 136, "reach", [365, 283], -1)),
      scene("orchard", "stall", inTree(), chawla(356, 273, 136, "gesture"), ...arrivals()),
    ],
    11: [
      scene("tree", "guavas", kulfi(561, 299, 132, "walk", [308, 276], -1)),
      scene("kitchen", "stir", kulfi(325, 285, 164, "reach")),
      scene("kitchen", "stir", spy(83, 283, 115, "duck", [200, 270]), kulfi(359, 279, 136, "reach")),
      scene("kitchen", "stir", kulfi(163, 293, 156, "walk", [345, 282])),
    ],
    12: [
      scene("tree", "langurs", inTree()),
      scene("tree", "langurs", inTree(), ammaji(427, 272, 116, "stand", null, -1)),
      scene("town", "ear", pinky(505, 291, 153, "walk", [302, 291], -1), boy(270, 283, 139, "gesture", [245, 283], -1)),
      scene("orchard", "langurs", inTree(), ...arrivals()),
    ],
    13: [
      scene("tree", "bottles", inTree(), cast("visitor", 363, 277, 116, "walk", [646, 290])),
      scene("orchard", "bottles"),
      scene("orchard", "roadRaid", cast("visitor", 492, 265, 121, "walk", [669, 291])),
      scene("orchard", "roadRaid", inTree()),
    ],
    14: [
      scene("orchard", "stall", chawla(267, 271, 137, "gesture"), ...arrivals()),
      scene("tree", "walls", inTree(), chawla(371, 293, 145, "gesture", null, -1)),
      scene("orchard", "bottles", chawla(535, 281, 123, "walk", [682, 299])),
      scene("office", "papers", ...officers()),
    ],
    15: [
      scene("home", "newspaper", cast("official", 275, 280, 160, "read")),
      scene("home", "breakfast", cast("official", 349, 284, 132, "perch")),
      scene("home", "papers", cast("official", 227, 277, 137, "gesture"), brigadier(611, 286, 155, "walk", [440, 273], -1)),
      scene("office", "papers", ...officers()),
    ],
    16: [
      scene("home", "ear", boy(344, 288, 142, "gesture", null, -1)),
      scene("tree", "guavas", inTree(), pinky(364, 272, 119, "gesture", null, -1)),
      scene("town", "letter", pinky(236, 288, 146, "reach"), boy(488, 274, 134, "walk", [355, 281], -1)),
      scene("town", "van", boy(400, 273, 119, "walk", [587, 281]), pinky(125, 293, 150, "walk", [337, 280])),
    ],
    17: [
      scene("tree", "poem", sampath(191, 143, 92, "read")),
      scene("orchard", "crowd", inTree(), ...arrivals(), spy(568, 274, 117, "stand", null, -1)),
      scene("kitchen", "stir", kulfi(328, 280, 142, "reach")),
      scene("kitchen", "stir", kulfi(322, 281, 148, "reach")),
    ],
    18: [
      scene("town", "langurs", cast("visitor2", 534, 279, 122, "walk", [687, 295])),
      scene("home", "newspaper", cast("official", 283, 284, 153, "read"), brigadier(452, 286, 140, "stand", null, -1)),
      scene("town", "temple", cast("visitor3", 234, 285, 131, "gesture"), brigadier(450, 284, 139, "gesture", null, -1)),
      scene("town", "langurs", cast("visitor", 342, 282, 130, "stand", null, -1)),
    ],
    19: [
      scene("office", "papers", ...officers()),
      scene("orchard", "stall", chawla(272, 287, 151, "gesture"), cast("official", 418, 275, 126, "stand", null, -1)),
      scene("orchard", "crowd", inTree(), ...family()),
      scene("tree", "wind", inTree(), ...arrivals()),
    ],
    20: [
      scene("station", "train", cast("official", 595, 278, 132, "walk", [445, 287], -1)),
      scene("office", "papers", cast("official", 262, 285, 155, "read"), cast("visitor", 434, 282, 145, "gesture", null, -1)),
      scene("orchard", "crowd", inTree(), ...family(), ...arrivals()),
      scene("station", "train", cast("official", 433, 278, 126, "walk", [530, 286])),
    ],
    21: [
      scene("orchard", "crowd", inTree(), ...arrivals()),
      scene("office", "papers", ...officers()),
      scene("orchard", "net", chawla(358, 282, 151, "reach", null, -1), brigadier(508, 274, 125, "gesture", null, -1)),
      scene("tree", "wind", inTree(), ...family()),
    ],
    22: [
      scene("orchard", "net", brigadier(293, 289, 155, "reach"), cast("visitor", 493, 275, 114, "reach", null, -1)),
      scene("tree", "bed", inTree(), kulfi(315, 269, 108, "reach", null, -1)),
      scene("kitchen", "stir", kulfi(347, 291, 150, "reach")),
      scene("tree", "wind", inTree()),
    ],
    23: [
      scene("home", "breakfast", boy(310, 280, 144, "perch"), cast("visitor", 151, 269, 121, "gesture"), cast("visitor3", 483, 282, 126, "stand", null, -1)),
      scene("town", "letter", pinky(188, 279, 145, "reach"), cast("visitor", 507, 283, 137, "walk", [321, 277], -1)),
      scene("orchard", "departVan", inTree(), pinky(392, 287, 143, "gesture", null, -1)),
      scene("town", "letter", boy(358, 286, 155, "read")),
    ],
    24: [
      scene("town", "blockade", ...officers()),
      scene("orchard", "pigeon", brigadier(208, 283, 146, "walk", [368, 276])),
      scene("town", "blockade", boy(447, 265, 109, "stand", null, -1)),
      scene("town", "roadRaid", ...officers()),
    ],
    25: [
      scene("kitchen", "spy", kulfi(263, 274, 123, "walk", [-67, 288], -1), spy(649, 281, 135, "climb", [464, 187], -1)),
      scene("tree", "markedGuava", ammaji(359, 266, 116, "gesture", null, -1), chawla(449, 270, 118, "stand", null, -1), pinky(530, 290, 128, "stand", null, -1)),
      cutOnSecondSentence(scene("orchard", "carry", ...arrivals()),
        scene("kitchen", "fall", spy(509, 177, 122, "jump", [455, 249], -1))),
      scene("tree", "markedGuava"),
    ],
  };

  const midsummer = {
    "1.1": [
      scene("palace", "sun", theseus(220, 258, 153, "gesture"), hippolyta(412, 267, 151, "stand", null, -1)),
      scene("palace", "sun", theseus(231, 210, 126, "stand"), egeus(376, 270, 146, "gesture", null, -1), hermia(289, 294, 148, "stand", null, -1), demetrius(503, 277, 130), lysander(148, 285, 137)),
      scene("palace", "exit", hermia(270, 277, 135, "walk", [470, 280]), lysander(167, 283, 142, "walk", [378, 281])),
      scene("palace", "exit", helena(187, 283, 146, "walk", [398, 279]), demetrius(401, 278, 141, "walk", [657, 282])),
    ],
    "1.2": [
      scene("workshop", "roles", ...players(), bottom(507, 286, 157, "stand", null, -1)),
      scene("workshop", "roles", quince(176, 270, 129, "read"), bottom(503, 287, 156, "walk", [328, 284], -1)),
      scene("workshop", "roles", ...players(), bottom(492, 280, 143, "read", null, -1)),
      scene("workshop", "wall", bottom(187, 286, 142, "gesture"), cast("player", 450, 280, 138, "reach", null, -1)),
    ],
    "2.1": [
      scene("woods", "fireflies", fairy(168, 275, 115, "walk", [255, 268]), puck(526, 288, 153, "walk", [388, 278], -1)),
      scene("woods", "wind", oberon(178, 272, 151, "gesture"), titania(481, 286, 167, "gesture", [406, 280], -1)),
      scene("woods", "flower", oberon(380, 272, 154, "reach", null, -1), puck(259, 286, 127, "walk", [112, 295], -1)),
      scene("woods", "fireflies", oberon(501, 250, 126, "stand", null, -1), helena(78, 290, 144, "walk", [252, 278]), demetrius(335, 277, 133, "walk", [648, 264])),
    ],
    "2.2": [
      scene("bower", "enchant", titania(398, 265, 166, "sleep"), fairy(536, 248, 102, "walk", [655, 261]), oberon(73, 280, 151, "walk", [289, 274])),
      scene("woods", "fireflies", hermia(164, 262, 121, "sleep"), lysander(454, 282, 132, "sleep"), puck(637, 276, 127, "walk", [537, 273], -1)),
      scene("woods", "enchant", lysander(385, 273, 145, "sleep"), puck(237, 266, 133, "reach"), helena(680, 294, 152, "walk", [466, 281], -1)),
      scene("woods", "fireflies", lysander(248, 278, 146, "walk", [406, 280]), helena(416, 282, 147, "walk", [659, 292])),
    ],
    "3.1": [
      scene("woods", "props", ...players(), bottom(499, 289, 146, "gesture", null, -1)),
      scene("woods", "transform", bottom(307, 278, 157, "gesture"), puck(504, 268, 123, "reach", null, -1), quince(200, 270, 118, "walk", [-45, 287], -1), cast("player", 392, 261, 104, "walk", [655, 278])),
      scene("bower", "donkey", bottom(235, 278, 156, "gesture"), titania(434, 282, 153, "wake", null, -1)),
      scene("bower", "donkey", bottom(271, 283, 150, "stand"), titania(443, 285, 154, "walk", [393, 276], -1)),
    ],
    "3.2": [
      scene("woods", "enchant", demetrius(434, 278, 147, "sleep"), hermia(251, 280, 137, "walk", [53, 270], -1), oberon(542, 273, 137, "walk", [466, 271], -1)),
      scene("woods", "fireflies", helena(343, 287, 151, "walk", [392, 286]), lysander(132, 282, 142, "walk", [280, 279]), demetrius(611, 278, 139, "walk", [488, 280], -1), hermia(144, 294, 128, "stand")),
      scene("woods", "wind", hermia(244, 290, 147, "walk", [296, 290]), helena(430, 289, 153, "gesture", null, -1), lysander(130, 276, 121, "walk", [-48, 272], -1), demetrius(517, 266, 104, "walk", [663, 265]), puck(604, 246, 95, "stand", null, -1)),
      scene("woods", "remedy", ...couplesAtRest(), puck(680, 274, 132, "walk", [300, 277], -1)),
    ],
    "4.1": [
      scene("bower", "donkey", bottom(267, 284, 165, "perch"), titania(421, 282, 154, "reach", null, -1), fairy(458, 261, 112, "stand", null, -1)),
      scene("bower", "undo", oberon(632, 278, 142, "walk", [386, 267], -1), titania(272, 273, 146, "wake"), puck(142, 277, 134, "reach"), bottom(214, 299, 141, "perch")),
      scene("dawn", "sun", ...couplesAtRest().map((person) => ({ ...person, pose: "wake" })), theseus(667, 267, 152, "walk", [537, 264], -1), egeus(633, 255, 126, "stand", null, -1)),
      scene("dawn", "sun", bottom(309, 285, 156, "wake")),
    ],
    "4.2": [
      scene("workshop", "roles", ...players()),
      scene("workshop", "roles", ...players(), bottom(689, 296, 162, "walk", [473, 286], -1)),
      scene("workshop", "props", ...players(), bottom(463, 286, 146, "gesture", null, -1)),
      scene("stage", "curtains", quince(189, 284, 131, "walk", [336, 281]), bottom(463, 292, 152, "walk", [519, 288])),
    ],
    "5.1": [
      scene("palace", "sun", theseus(234, 276, 155, "gesture"), hippolyta(418, 274, 154, "stand", null, -1)),
      scene("stage", "wall", bottom(191, 293, 147, "walk", [257, 278]), cast("player", 426, 290, 142, "walk", [381, 281], -1)),
      scene("stage", "blessing", oberon(203, 263, 138, "walk", [281, 273]), titania(494, 268, 142, "walk", [377, 277], -1), fairy(363, 248, 104, "walk", [319, 283])),
      scene("stage", "bow", puck(502, 286, 155, "bow", [318, 288], -1)),
    ],
  };
  return { hullabaloo, midsummer };
})();
