function paragraphRevisionView() {
  return `<details id="paragraph-revision" class="marking-panel">
    <summary>Compare paragraph revisions</summary>
    <p>Keep one paragraph from your draft, revise it, then compare the two versions.</p>
    <div class="paragraph-comparison">
      <div><label for="revision-before">Before</label><textarea id="revision-before" rows="5" maxlength="4000"></textarea></div>
      <div><label for="revision-after">After</label><textarea id="revision-after" rows="5" maxlength="4000"></textarea></div>
    </div>
    <button id="take-paragraph" type="button" class="secondary">Use a paragraph from my draft</button>
    <fieldset><legend>What improved?</legend>
      <label class="choice"><input type="checkbox" value="evidence"> The new evidence is more precise.</label>
      <label class="choice"><input type="checkbox" value="effect"> The revision explains how a writer’s choice creates an effect.</label>
      <label class="choice"><input type="checkbox" value="interpretation"> The revision develops the interpretation.</label>
    </fieldset>
    <label for="revision-reflection">Why is this version stronger?</label>
    <textarea id="revision-reflection" rows="2" maxlength="500"></textarea>
    <button id="save-revision" type="button" class="secondary">Save comparison</button>
    <p id="revision-status" role="status"></p>
    <details><summary>Saved comparisons for this question</summary><div id="revision-history"></div></details>
  </details>`;
}

function wireParagraphRevision(editor, draftId) {
  const before = $("#revision-before");
  const after = $("#revision-after");
  const reflection = $("#revision-reflection");
  const status = $("#revision-status");
  const checks = [...$("#paragraph-revision").querySelectorAll("input[type=checkbox]")];

  function render() {
    const records = saved.paragraphRevisions?.[draftId()] || [];
    const entries = records.map(record => {
      const entry = document.createElement("details");
      const heading = document.createElement("summary");
      heading.textContent = new Date(record.date).toLocaleString();
      const versions = document.createElement("div");
      versions.className = "paragraph-comparison";
      for (const [label, value] of [["Before", record.before], ["After", record.after]]) {
        const part = document.createElement("div");
        const title = document.createElement("strong");
        const text = document.createElement("p");
        title.textContent = label;
        text.textContent = value;
        part.append(title, text);
        versions.append(part);
      }
      const note = document.createElement("p");
      const skills = checks.filter(check => record.skills.includes(check.value)).map(check => check.value);
      note.textContent = (skills.length ? "Improved " + skills.join(", ") + ". " : "") + record.reflection;
      entry.append(heading, versions, note);
      return entry;
    });
    $("#revision-history").replaceChildren(...(entries.length ? entries : ["No comparisons saved for this question."]));
  }

  $("#take-paragraph").onclick = () => {
    if (before.value.trim()) {
      status.textContent = "Clear the Before box to copy a different paragraph.";
      return;
    }
    const selected = editor.value.slice(editor.selectionStart, editor.selectionEnd).trim();
    const paragraph = selected || editor.value.trim().split(/\r?\n/).find(line => line.trim());
    if (!paragraph || paragraph.length > before.maxLength) {
      status.textContent = "Select a paragraph in your draft to copy.";
      return;
    }
    before.value = paragraph;
    after.focus();
  };
  $("#save-revision").onclick = () => {
    const first = before.value.trim(), revised = after.value.trim();
    if (!first || !revised || first === revised) {
      status.textContent = "Enter the original paragraph and a changed version.";
      return;
    }
    saved.paragraphRevisions ??= {};
    const records = saved.paragraphRevisions[draftId()] ??= [];
    records.unshift({ date: Date.now(), before: first, after: revised, reflection: reflection.value.trim(),
      skills: checks.filter(check => check.checked).map(check => check.value) });
    persist();
    status.textContent = storageFailed ? "Comparison saved for this session." : "Comparison saved on this device.";
    render();
  };
  return () => {
    before.value = after.value = reflection.value = status.textContent = "";
    checks.forEach(check => { check.checked = false; });
    $("#paragraph-revision").open = false;
    render();
  };
}
