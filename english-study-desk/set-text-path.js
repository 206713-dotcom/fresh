// Chapter-by-chapter (or scene-by-scene) learning path for the novel and the play.
// Content is added by set-text-path-<text>.js; lit-video.js turns each chapter or scene into a video lesson.
// Progress stays on this device under a Literature key that Fresh backups include.
const setTextPath = {};

const setTextPathStore = {
  key: id => "fresh-workspace:literature:path:" + id,
  read(id) {
    let value = null;
    try { value = JSON.parse(localStorage.getItem(this.key(id))); } catch {}
    const ok = value && typeof value === "object";
    return {done: ok && value.done || {}, scores: ok && value.scores || {}, seen: ok && value.seen || {}, pos: ok && value.pos || {}};
  },
  write(id, value) {
    try { localStorage.setItem(this.key(id), JSON.stringify(value)); } catch {}
  },
  update(id, change) {
    const value = this.read(id);
    change(value);
    this.write(id, value);
    return value;
  },
};
