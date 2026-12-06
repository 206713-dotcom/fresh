/* Fresh — two small tools shared by Elements and Twistor (Physics).

   Keep your progress (FreshBackup). Progress on these sites lives in this browser's storage only, so clearing the
   browser's data, or Safari after a week without a visit, can delete it. A backup is a file the student downloads:
   nothing is sent anywhere. Opening the file on any device puts the progress back. Saving a backup also asks the
   browser to keep the storage (navigator.storage.persist), and the card reminds the student after a week without one.

   Report a mistake (FreshReport). The question's reference (site, topic, question) is copied, and the subject's Fresh
   contact form opens, the same form as on the Contacts page; the student pastes the reference and says what is wrong.
   Nothing is sent by the page itself, and the reference holds nothing about the student. */
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DAY = 864e5;
  let toastT = 0;
  function toast(msg) {
    let t = document.getElementById('fresh-toast');
    if (!t) {
      t = document.createElement('div'); t.id = 'fresh-toast'; t.setAttribute('role', 'status');
      t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483600;max-width:min(92vw,520px);padding:10px 16px;border-radius:12px;background:#1d1d1f;color:#f5f5f7;font:500 14.5px/1.45 -apple-system,"SF Pro Text","Segoe UI",Roboto,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);opacity:0;transition:opacity .2s;pointer-events:none;text-align:center';
      document.body.appendChild(t);
    }
    t.textContent = msg; t.style.opacity = '1'; clearTimeout(toastT); toastT = setTimeout(() => (t.style.opacity = '0'), 4200);
  }

  /* ---------- keep your progress ---------- */
  const B = (window.FreshBackup = window.FreshBackup || {});
  B.keys = (prefixes) => { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && prefixes.some((p) => k.startsWith(p))) out.push(k); } } catch (e) {} return out; };
  const stampOf = (o) => (o.site === 'elements' ? 'el-' : 'wl-') + 'backup-at';
  B.card = function (o) {
    let at = 0; try { at = +localStorage.getItem(stampOf(o)) || 0; } catch (e) {}
    const n = B.keys(o.prefixes).length, old = n > 3 && (!at || Date.now() - at > 7 * DAY);
    const when = at ? new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    return `<div class="fk">
      <p class="fk-t">Your progress is kept in this browser only. Clearing the browser's data, or Safari after a week without a visit, can delete it. Save a backup file now and then, and open it here on any device to carry on.</p>
      <p class="fk-s"${old ? ' data-old' : ''}>${at ? `Last backup: ${esc(when)}.${old ? ' That was more than a week ago: save a new one.' : ''}` : `No backup yet.${old ? ' Save one now.' : ''}`}</p>
      <div class="fk-b"><button type="button" class="${esc(o.btn || 'btn')}" data-fk-save>Save a backup</button><label class="${esc(o.btn2 || o.btn || 'btn')}">Open a backup<input type="file" accept="application/json,.json" data-fk-open hidden></label></div>
    </div>`;
  };
  B.wire = function (root, o) {
    const save = root.querySelector('[data-fk-save]'), open = root.querySelector('[data-fk-open]');
    if (save) save.onclick = () => {
      const data = {}; B.keys(o.prefixes).forEach((k) => { try { data[k] = localStorage.getItem(k); } catch (e) {} });
      const file = { fresh: o.site, v: 1, at: Date.now(), data };
      const a = document.createElement('a'), d = new Date();
      a.href = URL.createObjectURL(new Blob([JSON.stringify(file)], { type: 'application/json' }));
      a.download = `${o.site}-progress-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      try { localStorage.setItem(stampOf(o), String(Date.now())); } catch (e) {}
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
      const s = root.querySelector('.fk-s'); if (s) { s.textContent = 'Saved. Keep the file somewhere safe, such as your school drive.'; s.removeAttribute('data-old'); }
    };
    if (open) open.onchange = () => {
      const f = open.files && open.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        let file = null; try { file = JSON.parse(r.result); } catch (e) {}
        if (!file || file.fresh !== o.site || !file.data || typeof file.data !== 'object') { toast(`That file is not a backup from ${o.name}.`); open.value = ''; return; }
        const keys = Object.keys(file.data).filter((k) => o.prefixes.some((p) => k.startsWith(p)) && typeof file.data[k] === 'string');
        if (!keys.length) { toast('That backup is empty.'); open.value = ''; return; }
        if (!window.confirm(`Replace the progress in this browser with the backup from ${new Date(file.at || 0).toLocaleDateString()}?`)) { open.value = ''; return; }
        try { keys.forEach((k) => localStorage.setItem(k, file.data[k])); } catch (e) { toast('The backup could not be opened: this browser is out of storage space.'); return; }
        location.reload();
      };
      r.readAsText(f);
    };
  };

  /* ---------- report a mistake ---------- */
  const FORMS = {
    mathematics: 'https://docs.google.com/forms/d/e/1FAIpQLSfSeOR8ZaieP0LHBvSAqDC46_t0RIhkYqxkRGj7qvHyjwCSow/viewform',
    physics: 'https://docs.google.com/forms/d/e/1FAIpQLSfcxaIrXbl1Bcuiayl-qjXXA8ds9qgudjvQu32ewrlM6pRQzw/viewform'
  };
  const R = (window.FreshReport = window.FreshReport || {});
  /* called from a click: the copy and the new tab both happen inside it, so no browser blocks them */
  R.open = function (subject, ref) {
    const text = `${ref}\n${location.origin}${location.pathname}${location.hash}`;
    let ok = false;
    try { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-1000px;opacity:0'; document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); } catch (e) {}
    if (!ok) try { navigator.clipboard.writeText(text); ok = true; } catch (e) {}
    toast(ok ? 'The question’s reference is copied. Paste it into the form, then say what is wrong.' : `Copy this into the form: ${ref}`);
    const a = document.createElement('a'); a.href = FORMS[subject] || FORMS.physics; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  };
})();
