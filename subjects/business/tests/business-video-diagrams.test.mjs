import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = f => readFileSync(path.join(root, 'subjects/business', f), 'utf8');
const player = read('learn/site/vplayer.js');
const manifest = JSON.parse(read('data/videos_manifest.json'));
const syllabus = JSON.parse(read('data/syllabus_videos.json'));
const videos = [...manifest.videos, ...syllabus.videos];
const sceneText = v => v.scenes.map(s => [s.on_screen_title, ...(s.on_screen_labels || []), s.voiceover_script].join(' ')).join(' ');
const specLine = key => {
  const line = player.split('\n').find(l => l.includes(`"${key}"`));
  assert.ok(line, `a spec entry exists for ${key}`);
  return line;
};

test('Maslow: the pyramid spec keeps five levels, base first', () => {
  const video = videos.find(v => v.video_id === 'VID_U2_01');
  const scene = video.scenes[1];
  assert.equal(scene.visual_type, 'interactive_graph_build');
  assert.equal(scene.on_screen_labels.length, 5, 'five labelled levels');
  assert.match(scene.on_screen_labels[0], /^Physiological:/, 'the base is physiological needs');
  assert.match(scene.on_screen_labels[4], /^Self-actualisation:/, 'the top is self-actualisation');

  const line = specLine('VID_U2_01:1');
  assert.match(line, /\{ pyr: \{ levels: \[/, 'the scene uses the pyramid spec, not generic cards');
  assert.equal((line.match(/\{ l: "/g) || []).length, 5, 'the spec carries all five levels');
  assert.match(player, /function dPyramid\(c, R, p, o, spoken\)/, 'dPyramid accepts the spoken line');
  assert.match(player, /var topW = \.20;/, 'a small flat top keeps the top label readable');
  assert.match(player, /i === active && t > \.35/, 'the spoken level is outlined');
  assert.match(player, /else if \(spec\.pyr\) dPyramid\(c, R, p, spec\.pyr, spoken\)/, 'registered in drawSpec');
  assert.match(player, /var key = l\.split\(":"\)\[0\]/, 'the label card matcher ignores the colon tail');
});

test('break-even: the topic video carries the documented numbers', () => {
  for (const key of ['VID_U4_02:4', 'VID_U4_02:5', 'VID_U4_02:6']) {
    const line = specLine(key);
    assert.match(line, /fc: 2000/, `${key} fixed cost $2,000`);
    assert.match(line, /vc: 2/, `${key} variable cost $2 per loaf`);
    assert.match(line, /pr: 6/, `${key} price $6 per loaf`);
    assert.match(line, /maxQ: 1000/, `${key} output to 1,000 loaves`);
    assert.match(line, /cur: "\$"/, `${key} dollars`);
    assert.match(line, /unit: "loaves"/, `${key} loaves`);
  }
  assert.match(specLine('VID_U4_02:5'), /profit: true/, 'scene 6 shows the $2,000 profit bracket');
  assert.match(specLine('VID_U4_02:6'), /mos: true, actualQ: 700/, 'scene 7 shows a 200-loaf margin of safety');
  assert.match(specLine('VID_U4_02:8'), /fc: 2400/, 'the recap scene raises fixed costs to $2,400');
  assert.match(specLine('VID_U4_02:8'), /maxV: 7200/, 'the recap y-axis reaches $7.2k');
});

test('break-even: the syllabus video uses $24,000 / $9 / $15 and 4,000 bottles', () => {
  const build = specLine('VID_U4_0403:2');
  assert.match(build, /fc: 24000/, 'fixed costs $24,000');
  assert.match(build, /vc: 9/, 'variable cost $9 a bottle');
  assert.match(build, /pr: 15/, 'price $15 a bottle');
  assert.match(build, /maxQ: 8000/, 'output axis reaches 8,000 bottles');
  assert.match(build, /maxV: 120000/, 'money axis reaches $120,000');
  assert.match(build, /cur: "\$"/, 'dollars, not pounds');
  assert.match(build, /unit: "bottles"/, 'bottles, not loaves');
  // 24,000 / (15 - 9) = 4,000 bottles, 4,000 x 15 = $60,000
  assert.equal(24000 / (15 - 9), 4000);
  assert.equal(4000 * 15, 60000);

  assert.match(specLine('VID_U4_0403:4'), /zoneLabels: true/, 'the loss/profit scene names the shaded zones');
  assert.match(specLine('VID_U4_0403:5'), /mos: true, actualQ: 5500/, 'the margin-of-safety scene uses 5,500 actual');
  assert.equal(5500 - 4000, 1500, 'the margin of safety is 1,500 bottles');
});

test('break-even: scene 8 moves the point to 2,000 and 3,000', () => {
  const moves = specLine('VID_U4_0403:7');
  assert.match(moves, /\{ bemoves: \{/, 'the scene uses the two-panel moves spec');
  assert.match(moves, /fc: 24000, vc: 9, pr: 15/, 'it starts from the base costs');
  assert.match(player, /Raise the price to " \+ cur \+ "21"/, 'left panel raises the price to $21');
  assert.match(player, /Cut fixed costs to " \+ cur \+ "18,000"/, 'right panel cuts fixed costs to $18,000');
  assert.equal(24000 / (21 - 9), 2000, 'price $21 gives break-even 2,000');
  assert.equal(18000 / (15 - 9), 3000, 'fixed costs $18,000 give break-even 3,000');
  assert.match(player, /Contribution " \+ cur \+ "12: break-even 2,000"/, 'the panel states contribution $12 and 2,000');
  assert.match(player, /Contribution " \+ cur \+ "6: break-even 3,000"/, 'the panel states contribution $6 and 3,000');
  assert.match(player, /baseQ: 4000, baseV: 60000/, 'the old 4,000 point is ghosted on both panels');
});

test('the break-even renderer is generic and registered', () => {
  assert.match(player, /function dBreakEven\(c, R, p, o\)/, 'dBreakEven exists');
  assert.match(player, /function beMini\(/, 'the mini chart helper exists');
  assert.match(player, /function dBreakEvenMoves\(/, 'the moves renderer exists');
  assert.match(player, /else if \(spec\.be\) dBreakEven\(c, R, p, spec\.be\)/, 'be is registered');
  assert.match(player, /else if \(spec\.bemoves\) dBreakEvenMoves\(c, R, p, spec\.bemoves\)/, 'bemoves is registered');
  assert.match(player, /tag\("Break-even: " \+ bq\.toLocaleString/, 'the break-even point prints its coordinates');
  assert.match(player, /tag\("Margin of safety: "/, 'the margin of safety prints its size');
  assert.match(player, /tag\("Profit " \+ cur/, 'the profit bracket prints its value');
});

test('Ansoff, Boston and the PPF are not part of this 0264 video set', () => {
  const all = videos.map(sceneText).join(' ');
  assert.doesNotMatch(all, /ansoff/i, 'no Ansoff content in the 86 videos');
  assert.doesNotMatch(all, /boston|cash cow|problem child|product portfolio|growth.share matrix/i, 'no Boston matrix content');
  assert.doesNotMatch(all, /production possibility|\bPPF\b/i, 'no production possibility frontier content');
  assert.doesNotMatch(player, /ansoff|boston|production possibility/i, 'the player invents none of them either');
});

test('high-DPI: the canvas allows 3x while the 2560px budget stays', () => {
  assert.match(player, /Math\.min\(window\.devicePixelRatio \|\| 1, 3\)/, 'dpr is capped at 3, not 2');
  assert.match(player, /Math\.min\(2560, w \* dpr\)/, 'the width budget is still 2560px');
});

test('no debug logging and no boss files were touched', () => {
  assert.doesNotMatch(player, /console\.log\(/, 'no console.log left behind');
  assert.doesNotMatch(player, /boss/i, 'the player does not reach into Boss Battle');
  const bossCanvas = read('learn/site/boss-canvas.js');
  const bossView = read('learn/site/views/boss.js');
  assert.doesNotMatch(bossCanvas, /vplayer|BizVideo/, 'the jetpack canvas does not load the video player');
  assert.doesNotMatch(bossView, /vplayer|BizVideo/, 'the boss view does not load the video player');
});
