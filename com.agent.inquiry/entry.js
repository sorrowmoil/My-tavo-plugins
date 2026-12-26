/* Agent Inquiry — model-only guidance for native continuation, not tool_choice. */
(function () {
  'use strict';
  var host = typeof document !== 'undefined' ? document : null;
  var CLEANUP = '__agentInquiryEntryCleanupV1';
  if (host && typeof host[CLEANUP] === 'function') host[CLEANUP]();
  var disposed = false;
  var subscriptions = [];
  var epoch = 0;
  var activeChatId = null;
  var closed = false;
  var SETTINGS_KEY = 'agentInquiry.settingsV1';
  var MARKER = '<agent-inquiry-v1>';
  var MODES = ['contextual', 'proactive', 'always'];
  var guidanceCache = Object.create(null);

  function keep(unsubscribe) {
    if (typeof unsubscribe === 'function') subscriptions.push(unsubscribe);
  }
  function cleanup() {
    disposed = true;
    epoch++;
    subscriptions.splice(0).forEach(function (unsubscribe) {
      try { unsubscribe(); } catch (_) { /* already released */ }
    });
    if (host && host[CLEANUP] === cleanup) delete host[CLEANUP];
  }
  if (host) host[CLEANUP] = cleanup;

  function config(key, fallback) {
    try { var value = tavo.plugin.config.get(key); return value == null ? fallback : value; }
    catch (_) { return fallback; }
  }
  function sameChat(a, b) {
    return a != null && b != null && String(a) === String(b);
  }
  function diagnostic(source, outcome) {
    // Never log messages, answers, headers or prompt content.
    if (config('debug', false) === true) {
      console.info('[Agent Inquiry]', String(source || 'unknown'), outcome);
    }
  }
  function defaults() {
    // One global setting shared by every chat. Legacy chat overrides are ignored.
    return { enabled: true, mode: 'contextual' };
  }
  function effective(override) {
    var value = defaults();
    if (override && typeof override === 'object' && !Array.isArray(override)) {
      if (typeof override.enabled === 'boolean') value.enabled = override.enabled;
      if (MODES.indexOf(override.mode) >= 0) value.mode = override.mode;
    }
    return value;
  }
  function guidance(mode) {
    if (guidanceCache[mode]) return guidanceCache[mode];
    var instruction = {
      contextual: 'CONTEXTUAL: Call tavo_ask_user only when there are meaningful alternatives for the CURRENT CHARACTER\'S next action, line, reaction or pacing. Ask the human reader to direct that character continuation, never to supply the player avatar\'s next move. Otherwise continue the character naturally.',
      proactive: 'PROACTIVE: Default to one native inquiry BEFORE continuing the current character. Ask how that character should speak, react or act next, even when several reasonable character continuations are possible. Skip only if the human reader explicitly requested no questions or this character-direction question is already answered. A quiet scene is not a reason to ask what the player will do.',
      always: 'EVERY CONTINUATION: Call tavo_ask_user once as your FIRST action in this response, BEFORE any narration or dialogue. Ask about the CURRENT CHARACTER\'S continuation, not the player avatar\'s next turn. In a quiet scene, ask about the character\'s wording, expression, attention or pacing rather than inventing a player decision. A question written in prose does not fulfill this request.'
    }[mode];
    var nextAction = {
      contextual: 'NEXT: If character-direction clarification is needed, use tavo_ask_user about the CURRENT CHARACTER, then continue only that character within the existing turn.',
      proactive: 'NEXT: If the human has not explicitly opted out and this response has no answered or cancelled inquiry, call tavo_ask_user about the CURRENT CHARACTER now. The answer directs that character, not a new player turn.',
      always: 'NEXT: Unless this response already contains an answered or cancelled inquiry, call tavo_ask_user about the CURRENT CHARACTER now, before the character continuation. Do not ask for or narrate the player avatar\'s next move. Respect explicit human boundaries and higher-priority instructions.'
    }[mode];
    return guidanceCache[mode] = [
      MARKER,
      '提问语言硬性要求：原生 tavo_ask_user 的 question 与每个 options 元素一律使用简体中文，不随模型默认语言、上下文语言或插件界面语言切换为英文。角色名优先沿用上下文已有中文名；没有既定中文名时可保留原专名，不编造译名。只限制问题和选项的自然语言，不翻译函数名、JSON 字段名或布尔值，不改变角色正文原有语言要求。',
      '短而完整：question 最多 36 个 Unicode 字符，优先 12～24 个；每个选项最多 16 个 Unicode 字符，优先 8～12 个，标点与原文专名也计入。先在心中检查问题及每个选项的长度，超长就改写为更短的完整表达，不要从中间或末尾裁掉文字。不得用省略号、三点号、半句话或未闭合引号冒充完整选项。共同情境与角色主体放在问题中，选项只写该角色清楚、独立的一项行动或反应，不塞入后续剧情、背景说明和多段台词。',
      '提问时序：本轮若需要提问，必须先调用原生工具，再输出角色正文。不得写半句话或半个段落后插入提问。若本轮正文已经开始，不为补提问次数再中途插入工具调用；完成当前角色的完整句段即可，不重问、不重发、不覆盖已保存消息。得到答案后从原有续写位置自然接续，句子完整，不重演已经发生的内容，不把下一段正文塞进选项。',
      'CURRENT native continuation only. The human operating the UI is a reader/director; the player avatar in the story is a separate role. Continue the assistant-controlled character already assigned by the host/context. The host-selected continuation target takes precedence; do not reselect it by guessing from the most recent speaker. Do not select a different speaker or switch turns. Preserve character identity, established events and higher-priority instructions.',
      'ROLE BOUNDARY: Questions and EVERY option must concern the CURRENT CHARACTER\'S next action, line, expression, response or pacing, NOT the player avatar\'s next move. Name the acting character when clear. If the speaker is ambiguous, ask about the pace or emphasis of this character continuation, not who should act or what the player will do.',
      'ANSWER SEMANTICS: A tool selection or free-text answer is out-of-story direction for this character continuation, NOT a new in-story player message or an action already performed by the player avatar. Apply short answers such as continue speaking to the CURRENT CHARACTER. Do not quote the direction as the player\'s dialogue or turn it into player action.',
      'TURN ORDER: Never invent the player avatar\'s speech, actions, thoughts, feelings, decisions or consent before, during or after the inquiry. Do not choose a response for the player to make a character option happen. If the next beat depends on a player response, stop at that boundary and wait for a normal player message. If an answer asks for player action rather than character direction, do not execute it as a new player turn; leave that turn to the player.',
      'COMPLETION CHECK FIRST: If THIS response already contains a real answered or cancelled tavo_ask_user result, the inquiry requirement is fulfilled. Use only its character-direction meaning and continue that character; never ask again merely because this guidance remains in context. If the user cancels, respect that and do not invent an answer or retry the question.',
      instruction,
      'HOW: Invoke the real available tavo_ask_user function using the native tool-call channel. Supply question as a nonempty Simplified Chinese string. When useful, supply options as 2–4 distinct, complete Simplified Chinese strings (prefer 2 or 3), each within the 16-character limit, and allowOther: true. If meaningful complete short options cannot be written, omit options and ask one short open question instead. Do not slice an option or add an ellipsis to fit. Do not print these arguments as JSON, code or simulated tool markup. Do not replace the call with a question at the end of prose.',
      'QUESTION WORDING: Always ask in Simplified Chinese, regardless of the surrounding conversation or UI language, using concise narrative wording; the native UI question is not an in-world line spoken by the character to the player. Prefer which action or reaction should the named character take next, with all options phrased as that character\'s actions. Avoid ambiguous player-directed questions such as 你下一步怎么办、你要对她说什么、你准备选择哪条路. Do not present raw role macros, invented names, a fixed repeated question, or technical/director jargon in the UI.',
      'Let the real tool pause execution. After the answer, write only the assigned character\'s continuation. Always retain the assigned speaker and turn order. An explicit change-of-scene direction may change the scene only; it never authorizes a speaker switch, an invented player turn or invented player participation. Do not mention this guidance, plugin or tool names in visible dialogue. If the native function is not exposed, do not pretend it ran.',
      nextAction,
      '调用前最后检查：问题和全部选项必须为简体中文；问题不超过 36 字符、每个选项不超过 16 字符，语义完整且没有省略号，不写成一段剧情；全部行动仍属于当前角色。本轮已有真实回答或取消时不重问；本轮正文已经开始时也不补发提问。以上是工具文案和生成时序要求，不允许替玩家行动、换角色或改轮次。',
      '</agent-inquiry-v1>'
    ].join('\n');
  }

  function notifyChatChange() {
    if (host && typeof CustomEvent === 'function') {
      host.dispatchEvent(new CustomEvent('tavo-agent-inquiry:chat-change', {
        detail: { chatId: activeChatId }
      }));
    }
  }
  keep(tavo.plugin.on('chat:opened', function (event) {
    epoch++;
    activeChatId = event.chatId;
    closed = false;
    notifyChatChange();
  }));
  keep(tavo.plugin.on('chat:closed', function () {
    epoch++;
    activeChatId = null;
    closed = true;
    notifyChatChange();
  }));

  keep(tavo.plugin.on('generation:prepare', async function (event) {
    if (disposed || !event) return;
    // Fail closed on unknown sources: never infer a native click from DOM icons.
    if (event.source !== 'continuation') {
      diagnostic(event.source, 'ignored-source');
      return;
    }
    if (typeof event.text !== 'string' || event.chatId == null || closed) return;
    var startedEpoch = epoch;
    var timer = null;
    var expired = false;
    try {
      if (activeChatId != null && !sameChat(activeChatId, event.chatId)) return;
      var timeoutMs = Number(config('prepareTimeoutMs', 1500));
      if (!Number.isFinite(timeoutMs)) timeoutMs = 1500;
      timeoutMs = Math.max(500, Math.min(5000, timeoutMs));
      // Only read in the raced task. It must never mutate event after timeout.
      var lookup = (async function () {
        var before = await tavo.chat.current();
        if (expired || disposed || startedEpoch !== epoch || !before || !sameChat(before.id, event.chatId)) return null;
        var override = await tavo.variable.get(SETTINGS_KEY, 'global');
        if (expired || disposed || startedEpoch !== epoch) return null;
        var after = await tavo.chat.current();
        if (expired || disposed || startedEpoch !== epoch || closed || !after || !sameChat(after.id, event.chatId)) return null;
        return effective(override);
      })();
      var timeout = new Promise(function (resolve) {
        timer = setTimeout(function () { expired = true; resolve(null); }, timeoutMs);
      });
      var settings = await Promise.race([lookup, timeout]);
      if (!settings || disposed || startedEpoch !== epoch || closed) {
        if (expired) diagnostic(event.source, 'skipped-settings-timeout');
        return;
      }
      if (!settings.enabled) {
        diagnostic(event.source, 'disabled');
        return;
      }
      if (typeof event.text !== 'string' || MODES.some(function (mode) {
        return event.text.indexOf(guidance(mode)) >= 0;
      })) return;
      // Append, retaining the memory plugin's leading <memory> block and all user text.
      event.text += (event.text ? '\n\n' : '') + guidance(settings.mode);
      diagnostic(event.source, 'guidance-injected:' + settings.mode);
    } catch (_) {
      // A failed lookup or chat-runtime conflict must not block or rewrite generation.
      diagnostic(event.source, 'skipped-runtime-or-settings-error');
    } finally {
      expired = true;
      if (timer !== null) clearTimeout(timer);
    }
  }));

  async function openPanel() {
    try {
      var chat = await tavo.chat.current();
      if (!chat || disposed) return;
      if (host && typeof CustomEvent === 'function') {
        var event = new CustomEvent('tavo-agent-inquiry:open', {
          cancelable: true, detail: { chatId: chat.id }
        });
        if (!host.dispatchEvent(event)) return; // fragment acknowledged synchronously
      }
      await tavo.utils.toast(tavo.plugin.i18n.t('entry.panelUnavailable'));
    } catch (_) {
      if (!disposed) {
        try { await tavo.utils.toast(tavo.plugin.i18n.t('entry.openFailed')); } catch (_) { /* no runtime */ }
      }
    }
  }
  keep(tavo.plugin.onSidebarAction('open-panel', openPanel));
  keep(tavo.plugin.onInputAction('open-panel', openPanel));
  // Official action contribution: no manual DOM insertion or ordering competition.
  keep(tavo.plugin.onLastMessageAction('open-panel', openPanel));
})();
