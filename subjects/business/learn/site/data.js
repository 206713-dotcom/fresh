/* Shared data access for native learn-site tool modules.
   Static site, no build step. Uses the same gz pipeline as the old workspace:
   try data/gz/<name>.json.gz with DecompressionStream, fall back to data/<name>.json. */
(function () {
  'use strict';
  var cache = Object.create(null);
  function decompress(buf) {
    if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('no DecompressionStream'));
    var ds = new DecompressionStream('gzip');
    return new Response(new Blob([buf]).stream().pipeThrough(ds)).text();
  }
  function load(name) {
    if (cache[name]) return cache[name];
    cache[name] = fetch('../data/gz/' + name + '.json.gz')
      .then(function (r) { if (!r.ok) throw new Error('gz ' + r.status); return r.arrayBuffer(); })
      .then(decompress)
      .then(function (txt) { return JSON.parse(txt); })
      .catch(function () { return fetch('../data/' + name + '.json').then(function (r) { if (!r.ok) throw new Error('json ' + r.status); return r.json(); }); });
    return cache[name];
  }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('ecbiz_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('ecbiz_' + k, JSON.stringify(v)); } catch (e) {} },
    remove: function (k) { try { localStorage.removeItem('ecbiz_' + k); } catch (e) {} }
  };
  var raw = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  window.LearnData = { load: load, store: store, raw: raw };
})();
