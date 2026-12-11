import { el, link, label, button, input, select, textarea, status, details } from './dom.mjs';
import { get, write, key, download } from './storage.mjs';

export function evidenceDesk({ subject, id, heading, sources, prompt, mode, mount, existingDraft }) {
  const storage = key(subject, 'task:' + id);
  const state = get(storage, {draft:'', evidence:[], versions:[], reviewed:false});
  const box = el('section', undefined, 'sw-view sw-panel');
  box.dataset.pane = 'source';
  const notice = status();
  const save = () => { notice.textContent = write(storage, state) ? 'Saved on this device.' : 'Storage is unavailable. Download your work before leaving.'; };
  const draft = existingDraft || textarea(state.draft, 10);
  if (!existingDraft) draft.addEventListener('input', () => { state.draft = draft.value; save(); });
  const sourceColumn = el('div', undefined, 'sw-source-column');
  const draftColumn = el('div', undefined, 'sw-draft-column');
  const columns = el('div', undefined, 'sw-desk');
  const selected = sources.length ? select(sources.map(source => [source.id, source.title])) : null;
  const scope = subject === 'language' ? 'Sentence' : 'Paragraph';
  const chosen = select([]);
  const tag = select((subject === 'language' ? ['Explicit meaning','Inference','Evidence','Writer’s effect'] :
    ['Evidence','Inference','Purpose','Limitation','Counterevidence']).map(item => [item,item]));
  const note = input();
  note.maxLength = 800;
  const rendered = el('div', undefined, 'sw-source');
  const saved = el('ul', undefined, 'sw-evidence');
  const cards = el('div', undefined, 'sw-grid');
  let highlighted;
  let pins = (state.pins || []).filter(id=>sources.some(source=>source.id===id)).slice(0,2);
  function parts(source) {
    return source.text.split(mode === 'sentence' ? /(?<=[.!?])\s+/ : /\n\s*\n/).filter(Boolean);
  }
  function renderSource() {
    const source = sources.find(item => item.id === selected.value);
    highlighted = undefined;
    rendered.replaceChildren(el('h4', source.title));
    chosen.replaceChildren();
    for (const [i, text] of parts(source).entries()) {
      const paragraph = el('p');
      const prefix = el('span',(i+1) + '. ');
      if (subject === 'language' || subject === 'literature') prefix.hidden = true;
      paragraph.append(prefix,text);
      paragraph.dataset.sourcePart = i;
      rendered.append(paragraph);
      chosen.add(new Option(scope + ' ' + (i+1), i));
    }
    if (source.href) rendered.append(link('Read source reference',source.href));
  }
  function insert(entry) {
    if (draft.disabled || draft.readOnly) return;
    const citation = '[' + entry.reference + ']';
    draft.setRangeText(citation,draft.selectionStart,draft.selectionEnd,'end');
    draft.dispatchEvent(new Event('input', {bubbles:true}));
    box.dataset.pane = 'write';
    if (existingDraft) document.querySelector('[data-desk-pane="write"]')?.click();
    draft.focus();
  }
  function renderNotes() {
    saved.replaceChildren();
    state.evidence.forEach((entry,i) => {
      const item = el('li', undefined, 'sw-print-entry');
      const actions = el('div', undefined, 'sw-actions sw-no-print');
      actions.append(button('Insert reference', () => insert(entry), true),
        button('Remove note', event => {
          state.evidence.splice(i,1); save(); renderNotes();
          (saved.children[i]?.querySelector('button') || saved.children[i-1]?.querySelector('button') || note).focus();
        },true));
      item.append(el('strong',entry.reference+' · '+entry.tag),el('blockquote', entry.quote),el('p',entry.note),actions);
      saved.append(item);
    });
    if (!saved.childElementCount) saved.append(el('li','Saved evidence will appear here.'));
  }
  if (selected) {
    const capture = () => {
      const selection = document.getSelection();
      const parent = selection?.anchorNode?.parentElement?.closest('[data-source-part]');
      const quote = selection?.toString().trim();
      if (!quote || !parent || !rendered.contains(parent) || !parent.contains(selection.focusNode)) return;
      highlighted = {quote:quote.slice(0,800),index:Number(parent.dataset.sourcePart)};
      chosen.value = String(highlighted.index);
      notice.textContent = 'Highlighted words ready to cite. Add a note to save them.';
    };
    rendered.addEventListener('pointerup',capture);
    rendered.addEventListener('keyup',capture);
    chosen.addEventListener('change',()=>{highlighted=undefined;});
    selected.addEventListener('change',renderSource);
    const controls = el('div', undefined, 'sw-controls sw-no-print');
    function showPins() {
      cards.replaceChildren(...pins.map(id => {
        const card = el('div',undefined,'sw-source');
        const source = sources.find(item=>item.id===id);
        card.append(el('h4',source.title),el('p', source.text));
        return card;
      }));
    }
    const pin = button('Pin for comparison', () => {
      if (!pins.includes(selected.value)) pins = [...pins.slice(-1), selected.value];
      state.pins = pins;
      save();
      showPins();
      notice.textContent = pins.length + ' of 2 sources pinned.';
    },true);
    showPins();
    controls.append(label('Source',selected), pin);
    const annotation = el('div',undefined,'sw-controls sw-no-print');
    annotation.append(label(scope,chosen),label('Annotation type',tag),label('Your note',note),button('Save evidence', () => {
      if (!note.value.trim()) { notice.textContent = 'Write a note first.'; note.focus(); return; }
      const source = sources.find(item=>item.id===selected.value);
      const index = highlighted?.index ?? Number(chosen.value);
      state.evidence.push({reference:'Source '+source.id+', '+scope.toLowerCase()+' '+(index+1),
        quote:highlighted?.quote||parts(source)[index],tag:tag.value,note:note.value.trim()});
      note.value = ''; highlighted = undefined; save(); renderNotes(); note.focus();
    }));
    sourceColumn.append(controls,rendered,annotation,cards);
    renderSource();
  }
  if (prompt) draftColumn.append(el('h4','Writing task'),el('p',prompt));
  if (!existingDraft) draftColumn.append(label('Your response',draft));
  draftColumn.append(el('h4','Saved evidence'),saved);
  if (!existingDraft) {
    const versions = el('div',undefined,'sw-copy');
    const comparison = details('Compare an earlier version',versions);
    function showVersions() {
      versions.replaceChildren();
      for (const snapshot of state.versions.slice(-4).reverse()) {
        versions.append(el('h4',snapshot.focus),el('p',snapshot.text));
        if (snapshot.text === draft.value) continue;
        let start = 0;
        const before = snapshot.text.split(/\s+/);
        const after = draft.value.split(/\s+/);
        while (start < Math.min(before.length, after.length) && before[start] === after[start]) start++;
        let end = 0;
        while (end < Math.min(before.length,after.length)-start &&
          before[before.length-1-end] === after[after.length-1-end]) end++;
        const change = el('p',undefined,'sw-overlay');
        const removed = before.slice(start,before.length-end).join(' ');
        const added = after.slice(start,after.length-end).join(' ');
        if (removed) change.append('Earlier: ',el('del',removed),' ');
        if (added) change.append('Current: ',el('ins',added));
        versions.append(change);
      }
    }
    const revision = select(['Relevance','Structure','Evidence','Sentence control','Punctuation'].map(item=>[item,item]));
    const tools = el('div',undefined,'sw-actions sw-no-print');
    tools.append(label('Revision focus',revision),button('Save revision point', () => {
      if (!draft.value.trim()) { notice.textContent = 'Write a response before saving a version.'; return; }
      state.versions = [...state.versions.slice(-7),{focus:revision.value,text:draft.value}];
      save(); showVersions(); comparison.open=true;
    },true),button('Import answer photo',async()=>{
      try {
        const {loadAnswerPhoto}=await import('../subjects/history-workspace.mjs');
        const scanner=await loadAnswerPhoto();
        if (box.isConnected) scanner.open(draft,{replace:()=>{
          draft.dispatchEvent(new Event('input',{bubbles:true}));
          notice.textContent='Transcript saved. Compare names, dates, quotations and units with your photo before using it.';
        }});
      } catch { notice.textContent='The photo reader could not load. You can keep typing your response.'; }
    },true),button('Download draft and notes',()=>download(id+'.txt',draft.value+'\n\n'+state.evidence.map(item=>
      item.reference+'\n'+item.quote+'\n'+item.tag+' · '+item.note).join('\n\n')),true));
    comparison.addEventListener('toggle',()=>{if(comparison.open)showVersions();});
    draft.addEventListener('input',()=>{if(comparison.open)showVersions();});
    showVersions();
    const reviewed = input('', 'checkbox');
    reviewed.checked = state.reviewed;
    reviewed.addEventListener('change',()=>{state.reviewed=reviewed.checked;save();});
    const review = el('div');
    const reviewPrompts = subject === 'language' ?
      ['Answers the question and fits the audience','Uses source evidence or precise details','Organises ideas in a clear order','Controls sentences and punctuation'] :
      subject === 'history' ?
      ['Makes a defensible claim','Uses source details or precise historical evidence','Explains a limitation or alternative','Reaches a supported judgment'] :
      subject === 'literature' ?
      ['Offers a reading of the text','Analyses precise wording or form','Connects the detail to the argument','Considers another plausible interpretation'] :
      ['Identifies the relevant concept','Applies it to the performer or sport','Explains the effect','Checks the evidence or calculation'];
    reviewPrompts.forEach((prompt,index)=>{
      const check=input('', 'checkbox');
      check.checked=Boolean(state.checks?.[index]);
      check.addEventListener('change',()=>{
        (state.checks??={})[index]=check.checked;
        save();
      });
      review.append(label(prompt,check));
    });
    draftColumn.append(tools,comparison,details('Check against these revision criteria',review),label('I reviewed this response',reviewed));
  }
  columns.append(sourceColumn,draftColumn);
  const switcher=el('div',undefined,'sw-actions sw-no-print');
  for (const [pane,title] of [['source','Read sources'],['write','Write and review']]) {
    const toggle=button(title,()=>{
      box.dataset.pane=pane;
      for (const child of switcher.querySelectorAll('[data-mobile-pane]')) child.setAttribute('aria-pressed',String(child.dataset.mobilePane===pane));
    },true);
    toggle.dataset.mobilePane=pane;
    toggle.setAttribute('aria-pressed',String(box.dataset.pane===pane));
    switcher.append(toggle);
  }
  switcher.append(button('Reading type',event=>{
    event.currentTarget.setAttribute('aria-pressed',String(box.classList.toggle('sw-reading')));
  },true));
  if (heading) box.append(el('h3',heading));
  if (sources.length) box.append(switcher);
  else box.dataset.pane='write';
  box.append(columns, notice);
  renderNotes();
  mount.append(box);
  return box;
}
