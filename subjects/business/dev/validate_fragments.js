const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/jayde/Documents/GitHub/fresh/subjects/business/data/videos/fragments/';
const ALLOWED = new Set(['animated_scenario_hook','flow_diagram','split_screen_comparison','formula_substitution','interactive_graph_build','evaluation_split','timeline_animation','funnel_animation','org_chart_morph','curve_reveal','causal_chain_flow','recap_quiz']);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
let clean = 0; const issues = [];
function err(f, m) { issues.push(f + ': ' + m); }
for (const f of files) {
  let v;
  try { v = JSON.parse(fs.readFileSync(dir + f, 'utf8')); } catch (e) { err(f, 'INVALID JSON ' + e.message); continue; }
  const need = ['video_id','unit_number','unit_title','chapter_code','chapter_title','video_title','target_duration_sec','status','learning_objectives','scenes','end_of_video_recap_quiz','audits'];
  for (const k of need) if (!(k in v)) err(f, 'missing field ' + k);
  if (f.replace('.json','') !== v.video_id) err(f, 'filename/id mismatch ' + v.video_id);
  if (!(v.unit_number >= 1 && v.unit_number <= 6)) err(f, 'unit_number');
  if (v.target_duration_sec < 180 || v.target_duration_sec > 300) err(f, 'duration ' + v.target_duration_sec);
  if (!Array.isArray(v.scenes) || v.scenes.length < 8 || v.scenes.length > 12) err(f, 'scene count ' + (v.scenes.length || 0));
  let prev = 0, badTiming = false, wordProblems = 0, labelProblems = 0, beatProblems = 0, typeProblems = 0, hook = false, variety = new Set(), visualProblems = 0, lastType = '';
  (v.scenes || []).forEach((s, i) => {
    if (s.scene_number !== i + 1) badTiming = true;
    if (s.start_sec !== prev) badTiming = true;
    if (s.end_sec <= s.start_sec) badTiming = true;
    prev = s.end_sec;
    if (!ALLOWED.has(s.visual_type)) typeProblems++;
    if (s.visual_type === lastType) visualProblems++;
    lastType = s.visual_type;
    variety.add(s.visual_type);
    if (i === 0 && s.visual_type === 'animated_scenario_hook') hook = true;
    if (!s.on_screen_title || String(s.on_screen_title).length < 4) visualProblems++;
    const ad = s.animation_directives || {};
    if (!Array.isArray(ad.elements) || ad.elements.length < 2) visualProblems++;
    if (!ad.camera_motion || String(ad.camera_motion).trim().length < 3) visualProblems++;
    const wc = (s.voiceover_script || '').trim().split(/\s+/).length;
    if (wc < 40 || wc > 70 || wc !== s.word_count) wordProblems++;
    if (!Array.isArray(s.on_screen_labels) || s.on_screen_labels.length < 3 || s.on_screen_labels.length > 5) labelProblems++;
    const beats = ad.visual_beats || [];
    if (beats.length < 3) beatProblems++;
    beats.forEach(b => { if (b.at_sec < s.start_sec || b.at_sec > s.end_sec || !b.directive) beatProblems++; });
  });
  if (badTiming || prev !== v.target_duration_sec) err(f, 'timing chain broken');
  if (wordProblems) err(f, wordProblems + ' scenes word_count/length bad');
  if (labelProblems) err(f, labelProblems + ' scenes with bad label count');
  if (beatProblems) err(f, beatProblems + ' scenes with bad visual_beats');
  if (typeProblems) err(f, typeProblems + ' invalid visual_type');
  if (!hook) err(f, 'no animated_scenario_hook scene 1');
  if (variety.size < 4) err(f, 'too few visual_types (' + variety.size + ')');
  const q = v.end_of_video_recap_quiz || {};
  if (!Array.isArray(q.options) || q.options.length !== 4) err(f, 'quiz options');
  if (!(q.correct_index >= 0 && q.correct_index < 4)) err(f, 'quiz correct_index');
  if (!q.visual_explanation) err(f, 'quiz visual_explanation');
  if (!clean) {} // placeholder
  const ok = issues.filter(x => x.startsWith(f + ':')).length === 0;
  if (ok) clean++;
}
console.log('FRAGMENTS ' + files.length + ' | CLEAN ' + clean + ' | WITH ISSUES ' + (files.length - clean));
issues.forEach(x => console.log('ISSUE ' + x));
