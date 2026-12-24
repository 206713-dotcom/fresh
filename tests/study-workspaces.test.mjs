import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pe } from '../study-workspaces/content-pe.mjs';
import { history } from '../study-workspaces/content-history.mjs';
import { language, literature } from '../study-workspaces/content-english.mjs';
import { backupSubject, collect, restore } from '../study-workspaces/storage.mjs';
import { offlinePack } from '../study-workspaces/shared-tools.mjs';

test('all four subject links and stable workspace task keys resolve', () => {
  for (const [subject, data] of Object.entries({pe,history,language,literature})) {
    const ids = data.groups.map(group => group.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(data.groups.length >= 9);
    assert.ok(existsSync(new URL(data.home, new URL('../study-workspaces/',import.meta.url))),subject);
    for (const group of data.groups) {
      assert.ok(group.title && /^[a-z0-9-]+$/.test(group.id));
      if (group.sources) assert.equal(new Set(group.sources.map(source=>source.id)).size,group.sources.length);
      for (const [prompt, options, correct, explanation] of group.checks || []) assert.ok(prompt && options[correct] && explanation);
    }
  }
});

test('portable practice packs escape content and keep answer keys separate', () => {
  const group={prompt:'Read <example>', checks:[['Pick?',['A','B'],1,'Explain choice']],table:[['Result'],['12']]};
  const questions=offlinePack('Practice',[{title:'Task',subject:'PE',group}]);
  const answers=offlinePack('Answers',[{title:'Task',subject:'PE',group}],true);
  assert.match(questions,/&lt;example&gt;/);
  assert.match(questions,/<td>12<\/td>/);
  assert.doesNotMatch(questions,/Explain choice/);
  assert.match(answers,/Explain choice/);
});

test('backup allowlist maps four existing local-storage formats and excludes unrelated data', () => {
  assert.equal(backupSubject('fresh:pe:paper1:full'),'pe');
  assert.equal(backupSubject('fresh.history.0470.v1'),'history');
  assert.equal(backupSubject('fresh-english-0500:draft:summary'),'language');
  assert.equal(backupSubject('english-study-desk-timed-drafts'),'literature');
  assert.equal(backupSubject('fresh-workspace:shared:calendar'),'shared');
  assert.equal(backupSubject('fresh-profile'),null);
});

test('selective restore preserves the existing raw formats and rejects broken workspace drafts', () => {
  const entries=new Map([
    ['fresh-english-0500:draft:summary','Raw English draft.'],
    ['fresh.history.0470.v1','{"drafts":{},"course":{}}'],
    ['fresh-theme','dark']
  ]);
  globalThis.localStorage={
    get length(){return entries.size;},
    key:index=>[...entries.keys()][index],
    getItem:name=>entries.get(name)??null,
    setItem:(name,value)=>entries.set(name,value),
    removeItem:name=>entries.delete(name)
  };
  try {
    const bundle=collect(['language','history']);
    assert.equal(bundle.records['fresh-english-0500:draft:summary'],'Raw English draft.');
    assert.ok(!Object.hasOwn(bundle.records,'fresh-theme'));
    entries.set('fresh-english-0500:draft:summary','New text.');
    assert.equal(restore(bundle,['history']),1);
    assert.equal(entries.get('fresh-english-0500:draft:summary'),'New text.');
    assert.equal(restore(bundle,['language']),1);
    assert.throws(()=>restore({app:'Fresh Study',version:1,records:{'fresh-workspace:pe:task:one':'{}'}},['pe']),/incomplete/);
  } finally {delete globalThis.localStorage;}
});

test('credited local media exist at their referenced paths', () => {
  const folder=new URL('../study-workspaces/media/',import.meta.url);
  for (const name of ['sprint-narrow.mp4','sprint-wide.mp4','long-jump.mp4','basketball-play.mp4','versailles-signatures.webp']) {
    assert.ok(existsSync(new URL(name,folder)));
    assert.ok(readFileSync(new URL('ATTRIBUTION.md',folder),'utf8').includes(name));
  }
});
