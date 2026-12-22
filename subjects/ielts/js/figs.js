/* Fresh IELTS: the pictures in the lessons. "!fig <id>" in src/*.txt places one; js/draw.js draws it (formats at the top there).
   build.mjs checks that every !fig has a picture here and that every picture is used. */
(function (root) {
  'use strict';
  const Y = ['1995', '2000', '2005', '2010', '2015'];
  root.IELTS_FIGS = {
    // l-2-4: the sports centre of the worked example
    'sports-centre': { plan: { w: 640, h: 470, title: 'Sports centre: ground floor',
      alt: 'A corridor runs from the entrance at the bottom to E at the top. On the right, from the bottom: Reception, C, D. On the left: A opposite Reception, and B opposite C.',
      areas: [{ x: 60, y: 330, w: 210, h: 90 }, { x: 60, y: 215, w: 210, h: 90 }, { x: 370, y: 330, w: 210, h: 90, t: 'Reception' }, { x: 370, y: 215, w: 210, h: 90 }, { x: 370, y: 105, w: 210, h: 85 }, { x: 190, y: 28, w: 260, h: 58 }].map(a => Object.assign({ shape: 'rect', kind: 'room' }, a)),
      paths: ['M320 460V86', 'M270 375H370', 'M270 260H370', 'M320 147H370'],
      start: { x: 320, y: 460, t: 'Entrance' }, spots: [['A', 165, 375], ['B', 165, 260], ['C', 475, 260], ['D', 475, 147], ['E', 320, 57]] } },
    // w-1-1 and w-1-2: the tables in the notes, as the charts a test would show
    'travel': { type: 'bar', title: 'How students at one college travelled to class', unit: '%', x: ['Bus', 'Car', 'Bicycle', 'On foot'], series: [{ name: '2010', data: [42, 28, 12, 18] }, { name: '2020', data: [30, 15, 31, 24] }] },
    'attractions': { type: 'line', title: 'Visitors to three attractions in one city', unit: 'thousands', x: Y, series: [{ name: 'Museum', data: [120, 150, 210, 240, 240] }, { name: 'Zoo', data: [200, 180, 150, 150, 110] }, { name: 'Castle', data: [60, 60, 65, 60, 62] }] },
    // w-1-3: the process and the two maps
    'apple-juice': { type: 'process', title: 'How apple juice is made', steps: [
      { i: 'tree', t: 'Apples picked by hand' }, { i: 'truck', t: 'Taken by lorry to the factory' }, { i: 'wash', t: 'Washed', n: 'damaged fruit removed' },
      { i: 'crush', t: 'Crushed into pulp' }, { i: 'press', t: 'Pulp pressed, juice collected', n: 'leftover solids sold as animal feed' }, { i: 'filter', t: 'Juice filtered' },
      { i: 'heat', t: 'Heated', n: '85°C for 30 seconds' }, { i: 'bottle', t: 'Poured into bottles and labelled' }, { i: 'shop', t: 'Delivered to shops' }] },
    'westby': { type: 'maps', title: 'The town of Westby in 1990 and today', plans: [
      { w: 520, h: 470, title: '1990', compass: [486, 52], alt: 'Farmland north of the river, a factory in the east, shops on a road open to cars in the centre, woodland in the south-west and a footbridge.', areas: [
        { shape: 'rect', x: 10, y: 10, w: 500, h: 118, kind: 'field', t: 'Farmland', size: 24, at: [130, 70] },
        { shape: 'rect', x: 10, y: 128, w: 500, h: 46, kind: 'water', t: 'River', size: 22, at: [110, 151] },
        { shape: 'rect', x: 14, y: 300, w: 180, h: 156, kind: 'wood', t: 'Woodland', size: 24 },
        { shape: 'rect', x: 380, y: 215, w: 118, h: 100, kind: 'built', t: 'Factory', size: 24 },
        { shape: 'rect', x: 196, y: 212, w: 46, h: 66, kind: 'room' }, { shape: 'rect', x: 278, y: 212, w: 46, h: 66, kind: 'room' }, { shape: 'path', d: 'M0 0', kind: 'room', t: 'Shops', size: 22, at: [118, 245] },
        { shape: 'path', d: 'M0 0', kind: 'room', t: 'Footbridge', size: 22, at: [334, 151] }, { shape: 'path', d: 'M0 0', kind: 'room', t: 'Road (cars)', size: 22, at: [338, 420] }],
        paths: ['M260 184V460'], thin: ['M260 184V106'] },
      { w: 520, h: 470, title: 'Today', compass: [486, 52], alt: 'A housing estate north of the river, a supermarket and car park in the east, the shops on a street for pedestrians only, a smaller woodland and a primary school in the south-west and a road bridge.', areas: [
        { shape: 'rect', x: 10, y: 10, w: 500, h: 118, kind: 'built', t: 'Housing\nestate', size: 24, at: [130, 70] },
        { shape: 'rect', x: 10, y: 128, w: 500, h: 46, kind: 'water', t: 'River', size: 22, at: [110, 151] },
        { shape: 'rect', x: 14, y: 386, w: 180, h: 70, kind: 'wood', t: 'Woodland', size: 24 },
        { shape: 'rect', x: 14, y: 304, w: 180, h: 66, kind: 'room', t: 'Primary\nschool', size: 22 },
        { shape: 'rect', x: 350, y: 200, w: 150, h: 62, kind: 'room', t: 'Supermarket', size: 22 }, { shape: 'rect', x: 350, y: 268, w: 150, h: 60, kind: 'ground', t: 'Car park', size: 22 },
        { shape: 'rect', x: 196, y: 212, w: 46, h: 66, kind: 'room' }, { shape: 'rect', x: 278, y: 212, w: 46, h: 66, kind: 'room' }, { shape: 'path', d: 'M0 0', kind: 'room', t: 'Shops', size: 22, at: [118, 245] },
        { shape: 'path', d: 'M0 0', kind: 'room', t: 'Road bridge', size: 22, at: [342, 151] }, { shape: 'path', d: 'M0 0', kind: 'room', t: 'Pedestrians\nonly', size: 22, at: [340, 420] }],
        paths: ['M260 460V100'] }] }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.IELTS_FIGS;
})(typeof window !== 'undefined' ? window : globalThis);
