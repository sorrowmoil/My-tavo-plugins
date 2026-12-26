(function () {
  var host = typeof document !== 'undefined' ? document : null;
  if (host && typeof host.__storyArchiveEntryCleanup === 'function') try { host.__storyArchiveEntryCleanup(); } catch (e) {}
  var unsubscribers = [];
  function keep(value) { if (typeof value === 'function') unsubscribers.push(value); }
  if (host) host.__storyArchiveEntryCleanup = function () { for (var i = unsubscribers.length - 1; i >= 0; i--) try { unsubscribers[i](); } catch (e) {} unsubscribers = []; };
  var dirtyKey = 'storyArchiveDirtyAt';
  var rebuildKey = 'storyArchiveRebuildAt';
  var STORE_KEY = 'storyArchiveV1';

  keep(tavo.plugin.on('message:added', function () {
    tavo.set(dirtyKey, Date.now());
  }));

  keep(tavo.plugin.on('message:updated', function () {
    tavo.set(rebuildKey, Date.now());
  }));

  keep(tavo.plugin.on('message:deleted', function () {
    tavo.set(rebuildKey, Date.now());
  }));

  // [PATCH] 长期记忆：生成前自动注入档案摘要 - 2026-09-02
  function config(key, fallback) {
    try { if (tavo.plugin && tavo.plugin.config && typeof tavo.plugin.config.get === 'function') { var v = tavo.plugin.config.get(key); return (v == null || v === '') ? fallback : v; } } catch (e) {}
    return fallback;
  }
  function t(key) { try { return tavo.plugin.i18n.t(key); } catch (e) { return key; } }

  function categoryLabel(key) {
    var map = {
      events: 'events', promises: 'promises', secrets: 'secrets', goals: 'goals',
      locations: 'locations', items: 'items', abilities: 'abilities'
    };
    return t('category.' + map[key]);
  }

  function buildMemory() {
    try {
      if (!config('memoryEnabled', true)) return null;
      var store = null; try { store = tavo.get(STORE_KEY); } catch (e) {}
      if (!store || !store.archive) return null;
      var maxChars = Number(config('memoryMaxChars', 800)) || 800;
      var archive = store.archive;
      var lines = [];
      var priorities = ['events', 'goals', 'items', 'abilities', 'promises', 'secrets', 'locations'];
      for (var pi = 0; pi < priorities.length; pi++) {
        var key = priorities[pi];
        var entries = archive[key];
        if (!entries || !entries.length) continue;
        var label = categoryLabel(key);
        for (var ei = 0; ei < entries.length; ei++) {
          var entry = entries[ei];
          if (!entry || !entry.title) continue;
          var text = entry.title + (entry.detail ? '：' + entry.detail : '');
          // [PATCH] 分类专属状态：终态/消耗类标记为已完成，避免当作待办 - 2026-09-03
          var terminal = { resolved: 1, consumed: 1, lost: 1, restricted: 1, used: 1, mastered: 1, awakened: 1 };
          if (terminal[entry.status]) text = '[done] ' + text;
          // [/PATCH]
          lines.push(label + ' | ' + text);
        }
      }
      if (!lines.length) return null;
      var body = lines.join('\n');
      if (body.length > maxChars) body = body.slice(0, maxChars) + '…';
      return body;
    } catch (e) { return null; }
  }

  keep(tavo.plugin.on('generation:prepare', function (event) {
    try {
      var memory = buildMemory();
      if (!memory) return;
      if (event && typeof event.text === 'string') {
        var block = '<memory>\n' + memory + '\n</memory>\n\n';
        if (event.text.indexOf('<memory>') !== 0) event.text = block + event.text;
      }
    } catch (e) {}
  }));
  // [/PATCH]
})();
