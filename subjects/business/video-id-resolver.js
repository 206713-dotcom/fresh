/* EcBiz Business video.html — additive ?id= resolver for the 61 syllabus-point videos.
   No dependencies, no build step. Loaded by video.html before js/views/videos.js.
   Exposes window.ECBizVideoIdResolver with index(data) and resolve(input, data).

   Accepted forms, resolved against data/syllabus_videos.json:
     exact id   VID_U1_0101  -> that syllabus-point video
     chapter    1.1.1        -> the video with that chapter_code
     short id   VID_U1_01    -> first point of that chapter (VID_U1_0101)
                VID_U1_1     -> same, unpadded chapter form

   The 25 chapter films in data/videos_manifest.json are deliberately NOT
   rewritten here: an exact manifest id keeps the existing player path. Only
   call the resolver when that path did not open a player. */
(function () {
  'use strict';

  function index(data) {
    var ix = { byId: Object.create(null), byCode: Object.create(null), byShort: Object.create(null) };
    ((data && data.videos) || []).forEach(function (v) {
      if (!v || !v.video_id) return;
      var id = String(v.video_id);
      ix.byId[id] = v;
      if (v.chapter_code) ix.byCode[String(v.chapter_code)] = v;
      /* Short, chapter-level ids map to the first point in that chapter.
         Keeping the first match means VID_U1_01 -> VID_U1_0101, VID_U1_03 -> VID_U1_0301. */
      var m = /^VID_U(\d+)_(\d{2})(\d{2})$/.exec(id);
      if (!m) return;
      var keys = ['VID_U' + m[1] + '_' + m[2], 'VID_U' + m[1] + '_' + String(Number(m[2]))];
      keys.forEach(function (k) { if (!ix.byShort[k]) ix.byShort[k] = v; });
    });
    return ix;
  }

  function resolve(input, data) {
    var raw = String(input == null ? '' : input).trim();
    if (!raw) return null;
    var ix = index(data);
    var upper = raw.toUpperCase();
    var v = ix.byId[upper];
    if (v) return { video: v, id: v.video_id, form: 'exact' };
    v = ix.byCode[raw];
    if (v) return { video: v, id: v.video_id, form: 'chapter_code' };
    v = ix.byShort[upper];
    if (v) return { video: v, id: v.video_id, form: 'short' };
    return null;
  }

  window.ECBizVideoIdResolver = { index: index, resolve: resolve };
})();
