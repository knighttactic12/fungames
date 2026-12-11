/* 冷門王 Lang Mun Wong — engine + UI. Vanilla JS, no build step, works from file:// and GitHub Pages.
 *
 * Sections
 *   1. Text normalisation + matching (pure)
 *   2. ANSWER BANK — the ONLY code that reads the t1..t4 answer strings.
 *        getCategories(), getQuestions(), checkAnswer(), getAnswerList()   (async where it matters,
 *        so answer checking can later move to a server or to hashed data)
 *   3. Seeded RNG + daily selection + journeys
 *   4. Party + Blitz reducers (pure, JSON-serialisable state; ready for a remote host later)
 *   5. UI (only when running in a browser)
 */
(function (root) {
  'use strict';

  /* ===================================================================== */
  /* 0. Constants                                                          */
  /* ===================================================================== */
  var TIER_ORDER = ['t1', 't2', 't3', 't4', 'gem'];
  var TIER_INFO = {
    t1:  { pts: 10,  zh: '大路',   en: 'Mainstream',  azh: '麻雀',       aen: 'Sparrow',               emo: '🐦', sq: '🟫' },
    t2:  { pts: 30,  zh: '識少少', en: 'Know-a-bit',  azh: '獼猴',       aen: 'Macaque',               emo: '🐒', sq: '🟨' },
    t3:  { pts: 60,  zh: '冷門',   en: 'Niche',       azh: '野豬',       aen: 'Wild boar',             emo: '🐗', sq: '🟧' },
    t4:  { pts: 85,  zh: '超冷門', en: 'Ultra-niche', azh: '穿山甲',     aen: 'Pangolin',              emo: '',   sq: '🟥' },
    gem: { pts: 100, zh: '神級',   en: 'Legendary',   azh: '中華白海豚', aen: 'Chinese white dolphin', emo: '🐬', sq: '🟪' }
  };
  var MISS_SQ = '⬛';
  var OPENCC_URL = 'https://cdn.jsdelivr.net/npm/opencc-js@1.4.2/dist/umd/t2cn.js';

  /* ===================================================================== */
  /* 1. Text normalisation + matching                                      */
  /* ===================================================================== */
  // Traditional-character variants folded to one form on BOTH sides (input and answers),
  // so either spelling matches. Pairs are "variant canonical".
  var VARIANT_PAIRS = ('裏裡 着著 綫線 峯峰 衞衛 麪麵 麺麵 滙匯 臺台 啓啟 爲為 羣群 衆眾 鷄雞 鶏雞 説說 温溫 ' +
    '録錄 兑兌 鈎鉤 綉繡 牀床 够夠 恒恆 粧妝 癡痴 汙污 鋪舖 歎嘆 葱蔥 烟煙 銹鏽 嵗歲 内內 吕呂 絶絕 别別 ' +
    '黄黃 户戶 産產 沈沉 嘴咀 湧涌 邨村 栢柏 燄焰 艶艷 豔艷 厠廁 麽麼 踪蹤 迹跡 鍾鐘 什甚 緑綠 黒黑 鉄鐵 ' +
    '竜龍 鹹咸 証證 扎紮 𤒹烱 炯烱 擡抬 線線').split(/\s+/);
  var VARIANT_MAP = {};
  VARIANT_PAIRS.forEach(function (p) {
    var ch = Array.from(p);
    if (ch.length === 2 && ch[0] !== ch[1]) VARIANT_MAP[ch[0]] = ch[1];
  });

  var RE_MARKS = /[̀-ͯ]/g;
  var RE_NONWORD = /[^\p{L}\p{N}]+/gu;
  var RE_CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;

  function hasCJK(s) { return RE_CJK.test(s); }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function foldVariants(s) {
    var out = '';
    var chars = Array.from(s);
    for (var i = 0; i < chars.length; i++) out += VARIANT_MAP[chars[i]] || chars[i];
    return out;
  }

  // NFKC -> lowercase -> strip diacritics -> & to "and" -> variant folding
  function basic(s) {
    s = String(s == null ? '' : s).normalize('NFKC').toLowerCase();
    s = s.normalize('NFD').replace(RE_MARKS, '').normalize('NFC');
    s = s.replace(/&/g, ' and ');
    return foldVariants(s);
  }

  function prepStrip(strip) {
    if (strip && strip.__prepared) return strip;
    var latin = [], cjk = [], compact = [];
    (strip || []).forEach(function (w) {
      var b = basic(w).trim();
      if (!b) return;
      if (hasCJK(b)) cjk.push(b.replace(RE_NONWORD, ''));
      else {
        latin.push(new RegExp('(^|[^\\p{L}\\p{N}])' + escapeRe(b) + '(?=$|[^\\p{L}\\p{N}])', 'gu'));
        compact.push(b.replace(RE_NONWORD, ''));
      }
    });
    var byLen = function (a, b) { return b.length - a.length; };
    cjk.sort(byLen); compact.sort(byLen);
    return { __prepared: true, latin: latin, cjk: cjk, compact: compact };
  }

  // Full normalisation used for every alias and every input.
  function normalize(raw, strip) {
    var sp = prepStrip(strip);
    var s = basic(raw).trim().replace(/^the\s+/, '');
    var unstripped = s.replace(RE_NONWORD, '');
    for (var i = 0; i < sp.latin.length; i++) s = s.replace(sp.latin[i], '$1 ');
    for (var j = 0; j < sp.cjk.length; j++) s = s.split(sp.cjk[j]).join(' ');
    s = s.replace(RE_NONWORD, '');
    for (var k = 0; k < sp.compact.length; k++) {
      var w = sp.compact[k];
      if (s.length > w.length && s.slice(-w.length) === w) s = s.slice(0, -w.length);
    }
    return s || unstripped;
  }

  // Optimal-string-alignment Damerau-Levenshtein, early exit above `max`.
  function osaDistance(a, b, max) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    var prev2 = null, prev = [], cur, i, j;
    for (j = 0; j <= lb; j++) prev[j] = j;
    for (i = 1; i <= la; i++) {
      cur = [i];
      var rowMin = i;
      for (j = 1; j <= lb; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        var v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) {
          v = Math.min(v, prev2[j - 2] + 1);
        }
        cur[j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      prev2 = prev; prev = cur;
    }
    return prev[lb];
  }

  // Typos forgiven (English only), by length typed: ≤4 → 0, 5–7 → 1, 8–11 → 2, 12+ → 3.
  function allowedEdits(len) { return len <= 4 ? 0 : (len <= 7 ? 1 : (len <= 11 ? 2 : 3)); }
  // "Sound-alike" key: ph→f, ae/oe→e, y→i, ck→k, doubled letters merged (Tsim Sha Tsui ≈ Tsimshatsui, Kowloon ≈ Kowlon).
  function soundKey(k) {
    return String(k).replace(/^(ps|pt|pn|kn)/, function (m) { return m.charAt(1); })
      .replace(/ph/g, 'f').replace(/ae/g, 'e').replace(/oe/g, 'e').replace(/y/g, 'i').replace(/ck/g, 'k')
      .replace(/(.)\1+/g, '$1');
  }

  function splitAnswers(str) {
    return String(str || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean).map(function (a) {
      return a.split('|').map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    }).filter(function (al) { return al.length; });
  }

  function displayParts(aliases) {
    var zh = null, en = null;
    aliases.forEach(function (a) {
      if (hasCJK(a)) { if (zh == null) zh = a; } else if (en == null) en = a;
    });
    if (zh && en && zh.toLowerCase().indexOf(en.toLowerCase()) >= 0) en = null;
    return { zh: zh, en: en, display: zh && en ? zh + ' ' + en : (zh || en || aliases[0]) };
  }

  // Build the lookup index for one question (raw data object).
  function buildIndex(q, conv) {
    // strip words also in simplified form once OpenCC is loaded ("郊野公园" as well as "郊野公園")
    var stripWords = (q.strip || []).slice();
    if (conv) (q.strip || []).forEach(function (w) {
      try { var c = conv(w); if (c && stripWords.indexOf(c) < 0) stripWords.push(c); } catch (e) { /* ignore */ }
    });
    var sp = prepStrip(stripWords);
    var answers = [], map = new Map(), latin = [], simpOnly = new Set();
    var gemKey = q.gem ? normalize(q.gem, sp) : null;
    ['t1', 't2', 't3', 't4'].forEach(function (t) {
      splitAnswers(q[t]).forEach(function (aliases) {
        var id = answers.length;
        var dp = displayParts(aliases);
        var a = { id: id, tier: t, aliases: aliases, zh: dp.zh, en: dp.en, display: dp.display, keys: [], gem: false };
        aliases.forEach(function (al) {
          var k = normalize(al, sp);
          if (k && a.keys.indexOf(k) < 0) a.keys.push(k);
        });
        a.keys.forEach(function (k) {
          if (map.has(k) && map.get(k) !== id) map.set(k, -1); else map.set(k, id);
          if (!hasCJK(k)) latin.push({ k: k, id: id, s: soundKey(k) });
        });
        if (gemKey && a.keys.indexOf(gemKey) >= 0) a.gem = true;
        answers.push(a);
      });
    });
    if (conv) {
      answers.forEach(function (a) {
        a.aliases.forEach(function (al) {
          if (!hasCJK(al)) return;
          var sk;
          try { sk = normalize(conv(al), sp); } catch (e) { return; }
          if (!sk) return;
          if (!map.has(sk)) { map.set(sk, a.id); simpOnly.add(sk); }
          else if (map.get(sk) !== a.id && simpOnly.has(sk)) map.set(sk, -1);
        });
      });
    }
    var allKeys = [];
    map.forEach(function (id, k) { if (id >= 0) allKeys.push({ k: k, id: id }); });
    return { q: q, sp: sp, answers: answers, map: map, latin: latin, allKeys: allKeys };
  }

  function lookup(ix, key) { return ix.map.has(key) ? ix.map.get(key) : null; }

  // Core matcher: returns {ok, id, via} or {ok:false, reason}
  function matchIndex(ix, raw, conv) {
    var key = normalize(raw, ix.sp);
    if (!key) return { ok: false, reason: 'empty' };
    var id = lookup(ix, key);
    if (id != null) return id >= 0 ? { ok: true, id: id, via: 'exact' } : { ok: false, reason: 'ambiguous' };

    var cjk = hasCJK(key);
    if (cjk && conv) {
      var k2 = null;
      try { k2 = normalize(conv(String(raw)), ix.sp); } catch (e) { k2 = null; }
      if (k2 && k2 !== key) {
        id = lookup(ix, k2);
        if (id != null) return id >= 0 ? { ok: true, id: id, via: 'simplified' } : { ok: false, reason: 'ambiguous' };
      }
    }

    if (!cjk) {
      // plural fallback (English only)
      var tries = [];
      if (key.length > 4 && key.slice(-3) === 'ies') tries.push(key.slice(0, -3) + 'y');   // butterflies -> butterfly
      if (key.length > 3 && key.slice(-2) === 'es') tries.push(key.slice(0, -2));
      if (key.length > 2 && key.slice(-1) === 's') tries.push(key.slice(0, -1));
      for (var t = 0; t < tries.length; t++) {
        id = lookup(ix, tries[t]);
        if (id != null && id >= 0) return { ok: true, id: id, via: 'plural' };
      }
      // fuzzy: Latin keys only, same first letter (or sound), unique best answer; compared as typed and as it sounds
      var allowed = allowedEdits(key.length), sk = soundKey(key);
      if (allowed > 0 || sk.length >= 4) {
        var best = allowed + 1, bestIds = [];
        for (var i = 0; i < ix.latin.length; i++) {
          var e = ix.latin[i];
          if (e.k.charAt(0) !== key.charAt(0) && e.s.charAt(0) !== sk.charAt(0)) continue;
          if (Math.abs(e.k.length - key.length) > 3 && Math.abs(e.s.length - sk.length) > 3) continue;
          var lim = Math.min(best, allowed);
          var d = osaDistance(key, e.k, lim);
          if (d > 0) { var d2 = osaDistance(sk, e.s, lim); if (d2 < d) d = d2; }
          if (d > allowed) continue;
          if (d < best) { best = d; bestIds = [e.id]; }
          else if (d === best && bestIds.indexOf(e.id) < 0) bestIds.push(e.id);
        }
        if (best <= allowed) {
          if (bestIds.length === 1) return { ok: true, id: bestIds[0], via: 'fuzzy', distance: best };
          return { ok: false, reason: 'ambiguous' };
        }
      }
    }

    // Vague input that starts two or more different answers -> "be more specific" (never accepted).
    if (key.length >= (cjk ? 2 : 3)) {
      var hits = [];
      for (var h = 0; h < ix.allKeys.length && hits.length < 2; h++) {
        var ak = ix.allKeys[h];
        if (ak.k.length > key.length && ak.k.indexOf(key) === 0 && hits.indexOf(ak.id) < 0) hits.push(ak.id);
      }
      if (hits.length >= 2) return { ok: false, reason: 'ambiguous' };
    }
    return { ok: false, reason: 'invalid' };
  }

  /* ===================================================================== */
  /* 2. ANSWER BANK — the only code that touches t1..t4                     */
  /* ===================================================================== */
  var Bank = (function () {
    var converter = null;
    var cache = new Map();
    var qById = null;

    function data() { return root.GAME_DATA || { categories: [], questions: [] }; }
    function byId() {
      if (!qById) {
        qById = new Map();
        (data().questions || []).forEach(function (q) { qById.set(q.id, q); });
      }
      return qById;
    }
    function index(qid) {
      if (cache.has(qid)) return cache.get(qid);
      var q = byId().get(qid);
      if (!q) return null;
      var ix = buildIndex(q, converter);
      cache.set(qid, ix);
      return ix;
    }
    function countAnswers(q) {
      var n = 0;
      ['t1', 't2', 't3', 't4'].forEach(function (t) { n += splitAnswers(q[t]).length; });
      return n;
    }
    function publicQuestion(q) {
      return { id: q.id, cat: q.cat, q: q.q, zh: q.zh || '', hint: q.hint || '', n: countAnswers(q) };
    }
    var questionsCache = null;

    return {
      getCategories: function () {
        return (data().categories || []).map(function (c) {
          return { id: c.id, zh: c.zh || c.name, en: c.en || '', icon: c.icon || '', name: c.name || '' };
        });
      },
      getQuestions: function () {
        if (!questionsCache) questionsCache = (data().questions || []).map(publicQuestion);
        return questionsCache.slice();
      },
      getQuestion: function (qid) {
        var q = byId().get(qid);
        return q ? publicQuestion(q) : null;
      },
      checkAnswer: function (questionId, rawInput, alreadySaidIds, opts) {
        var ix = index(questionId);
        if (!ix) return Promise.resolve({ ok: false, reason: 'unknown-question', answerId: null, display: null, tier: null, points: 0, fuzzy: false });
        var m = matchIndex(ix, rawInput, converter);
        if (!m.ok) return Promise.resolve({ ok: false, reason: m.reason, answerId: null, display: null, tier: null, points: 0, fuzzy: false });
        var a = ix.answers[m.id];
        var tier = a.gem ? 'gem' : a.tier;
        var res = { ok: true, reason: m.via, answerId: a.id, display: a.display, zh: a.zh, en: a.en,
          tier: tier, points: TIER_INFO[tier].pts, fuzzy: m.via === 'fuzzy' };
        if (alreadySaidIds && alreadySaidIds.indexOf(a.id) >= 0) { res.ok = false; res.reason = 'already'; res.points = 0; return Promise.resolve(res); }
        // Solo/Blitz: ask "Did you mean …?" for bigger typos or rare answers instead of accepting silently.
        if (res.fuzzy && opts && opts.confirm && (m.distance >= 2 || tier === 't3' || tier === 't4' || tier === 'gem')) {
          res.ok = false; res.reason = 'suggest'; res.suggest = a.en || a.zh || a.aliases[0];
        }
        return Promise.resolve(res);
      },
      getAnswerList: function (questionId) {
        var ix = index(questionId);
        if (!ix) return Promise.resolve({ questionId: questionId, groups: [] });
        var groups = TIER_ORDER.map(function (t) { return { tier: t, points: TIER_INFO[t].pts, answers: [] }; });
        ix.answers.forEach(function (a) {
          var g = groups[a.gem ? 4 : TIER_ORDER.indexOf(a.tier)];
          g.answers.push({ id: a.id, display: a.display, zh: a.zh, en: a.en });
        });
        return Promise.resolve({ questionId: questionId, groups: groups.filter(function (g) { return g.answers.length; }) });
      },
      setConverter: function (fn) { converter = typeof fn === 'function' ? fn : null; cache.clear(); },
      hasConverter: function () { return !!converter; },
      reset: function () { cache.clear(); qById = null; questionsCache = null; }
    };
  })();

  function loadOpenCC() {
    if (typeof document === 'undefined') return;
    try {
      var s = document.createElement('script');
      s.src = OPENCC_URL;
      s.async = true;
      s.onload = function () {
        try {
          if (root.OpenCC && root.OpenCC.Converter) Bank.setConverter(root.OpenCC.Converter({ from: 'hk', to: 'cn' }));
        } catch (e) { /* stay traditional-only */ }
      };
      s.onerror = function () { /* offline or blocked: traditional + variants still work */ };
      document.head.appendChild(s);
    } catch (e) { /* ignore */ }
  }

  /* ===================================================================== */
  /* 3. RNG, dates, daily selection, journeys                              */
  /* ===================================================================== */
  function hashStr(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // mulberry32 step: pure, returns [float 0..1, nextState]
  function rngStep(state) {
    var a = (state + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return [((t ^ (t >>> 14)) >>> 0) / 4294967296, a >>> 0];
  }
  function makeRng(seed) {
    var s = seed >>> 0;
    return function () { var r = rngStep(s); s = r[1]; return r[0]; };
  }
  function shuffle(arr, rand) {
    rand = rand || Math.random;
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function localDateStr(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function dayIndex(dateStr) {
    var p = dateStr.split('-');
    return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  }
  function addDays(dateStr, n) {
    var d = new Date((dayIndex(dateStr) + n) * 86400000);
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  }

  // Each group cycles through all its prompts before repeating; no prompt twice on consecutive days.
  function cyclePerm(pool, catId, cycle) {
    var perm = shuffle(pool.slice(), makeRng(hashStr('lmw|' + catId + '|' + cycle)));
    if (pool.length > 2) {
      var prev = shuffle(pool.slice(), makeRng(hashStr('lmw|' + catId + '|' + (cycle - 1))));
      if (perm[0] === prev[prev.length - 1]) { var t = perm[0]; perm[0] = perm[1]; perm[1] = t; }
    }
    return perm;
  }
  function dailyPicks(dateStr) {
    var day = dayIndex(dateStr);
    var qs = Bank.getQuestions();
    return Bank.getCategories().map(function (c) {
      var pool = qs.filter(function (q) { return q.cat === c.id; }).map(function (q) { return q.id; }).sort();
      var n = pool.length;
      if (!n) return null;
      var cycle = Math.floor(day / n), pos = ((day % n) + n) % n;
      return cyclePerm(pool, c.id, cycle)[pos];
    }).filter(Boolean);
  }
  function randomPicks(catIds, count) {
    var pool = Bank.getQuestions().filter(function (q) { return !catIds || !catIds.length || catIds.indexOf(q.cat) >= 0; });
    return shuffle(pool.map(function (q) { return q.id; })).slice(0, count);
  }

  // Journeys: route lines with named stops (in the correct real-world order).
  // at = position along the route (0..1). km journeys show distance; others count stops.
  var JOURNEYS = [
    { id: 'tram', icon: '🚋', zh: '叮叮之旅', en: 'Tram ride', unit: 'stops', color: '#3ecf8e',
      path: 'M30 110 C 200 70, 300 150, 500 110 S 800 70, 970 110', deco: [['🏙️', 12, 18], ['🏢', 48, 12], ['🏬', 84, 16]],
      stops: [['堅尼地城', 'Kennedy Town'], ['西營盤', 'Sai Ying Pun'], ['上環', 'Sheung Wan'], ['中環', 'Central'], ['金鐘', 'Admiralty'],
        ['灣仔', 'Wan Chai'], ['銅鑼灣', 'Causeway Bay'], ['北角', 'North Point'], ['筲箕灣', 'Shau Kei Wan']] },
    { id: 'maclehose', icon: '🥾', zh: '麥理浩徑', en: 'MacLehose Trail', unit: 'km', length: 100, color: '#ff9f43',
      path: 'M30 160 C 110 40, 190 190, 290 90 S 440 20, 520 120 S 690 190, 770 70 S 900 50, 970 150', deco: [['⛰️', 30, 14], ['🌲', 60, 70], ['⛰️', 78, 10]],
      stops: [['北潭涌', 'Pak Tam Chung', 0], ['浪茄', 'Long Ke', 0.11], ['西灣', 'Sai Wan', 0.17], ['嶂上', 'Cheung Sheung', 0.29],
        ['水浪窩', 'Shui Long Wo', 0.37], ['大老山', "Tate's Cairn", 0.47], ['獅子山', 'Lion Rock', 0.53], ['大帽山', 'Tai Mo Shan', 0.73],
        ['大欖', 'Tai Lam', 0.82], ['屯門', 'Tuen Mun', 1]] },
    { id: 'peak', icon: '⛴️', zh: '天星小輪＋山頂纜車', en: 'Star Ferry + Peak Tram', unit: 'stops', color: '#4dd2ff',
      path: 'M30 170 C 150 172, 260 165, 360 160 C 430 156, 470 150, 510 140 C 650 110, 820 60, 970 25', deco: [['🌊', 10, 80], ['🌊', 28, 84], ['🏙️', 55, 40]],
      icons: ['⛴️', '🚶', '🚡', '🚡', '🚡', '🚡', '🚡'],
      stops: [['尖沙咀', 'Tsim Sha Tsui'], ['中環碼頭', 'Central Pier'], ['花園道', 'Garden Road'], ['堅尼地道', 'Kennedy Road'],
        ['麥當勞道', 'MacDonnell Road'], ['梅道', 'May Road'], ['白加道', 'Barker Road'], ['凌霄閣', 'Peak Tower']] },
    { id: 'hktrail', icon: '🥾', zh: '港島徑', en: 'Hong Kong Trail', unit: 'km', length: 50, color: '#a78bfa',
      path: 'M30 50 C 150 150, 250 30, 400 110 S 600 170, 700 80 S 880 30, 970 120', deco: [['🌳', 22, 70], ['⛰️', 55, 12], ['🌊', 92, 80]],
      stops: [['山頂', 'The Peak', 0], ['薄扶林水塘', 'Pok Fu Lam Reservoir', 0.14], ['香港仔水塘', 'Aberdeen Reservoir', 0.28],
        ['灣仔峽', 'Wan Chai Gap', 0.36], ['黃泥涌峽', 'Wong Nai Chung Gap', 0.51], ['大潭水塘', 'Tai Tam Reservoir', 0.63],
        ['土地灣', 'To Tei Wan', 0.83], ['龍脊', "Dragon's Back", 0.91], ['大浪灣', 'Big Wave Bay', 1]] },
    { id: 'lantau', icon: '🥾', zh: '鳳凰徑', en: 'Lantau Trail', unit: 'km', length: 70, color: '#ff6fae',
      path: 'M80 150 C 160 30, 380 25, 520 70 S 900 50, 940 120 C 960 175, 700 185, 480 175 S 140 185, 80 150', deco: [['⛰️', 38, 10], ['🛕', 50, 46], ['🌊', 10, 84]],
      stops: [['梅窩', 'Mui Wo', 0], ['大東山', 'Sunset Peak', 0.12], ['鳳凰山', 'Lantau Peak', 0.22], ['昂坪', 'Ngong Ping', 0.27],
        ['大澳', 'Tai O', 0.45], ['分流', 'Fan Lau', 0.6], ['石壁', 'Shek Pik', 0.7], ['貝澳', 'Pui O', 0.85], ['梅窩', 'Mui Wo', 1]] },
    { id: 'eastrail', icon: '🚆', zh: '東鐵綫', en: 'East Rail Line', unit: 'stops', color: '#5eb7e8',
      path: 'M30 170 C 300 170, 400 150, 520 120 S 800 50, 970 30', deco: [['🏙️', 8, 30], ['🌄', 88, 70]],
      stops: [['金鐘', 'Admiralty'], ['會展', 'Exhibition Centre'], ['紅磡', 'Hung Hom'], ['旺角東', 'Mong Kok East'], ['九龍塘', 'Kowloon Tong'],
        ['大圍', 'Tai Wai'], ['沙田', 'Sha Tin'], ['火炭', 'Fo Tan'], ['大學', 'University'], ['大埔墟', 'Tai Po Market'],
        ['太和', 'Tai Wo'], ['粉嶺', 'Fanling'], ['上水', 'Sheung Shui'], ['羅湖', 'Lo Wu']] },
    { id: 'tuenma', icon: '🚇', zh: '屯馬綫', en: 'Tuen Ma Line', unit: 'stops', color: '#c56b3c',
      path: 'M30 50 C 250 50, 300 170, 500 150 S 750 40, 970 70', deco: [['🏘️', 10, 75], ['🏙️', 52, 15], ['⛰️', 90, 18]],
      stops: [['屯門', 'Tuen Mun'], ['兆康', 'Siu Hong'], ['天水圍', 'Tin Shui Wai'], ['朗屏', 'Long Ping'], ['元朗', 'Yuen Long'],
        ['錦上路', 'Kam Sheung Road'], ['荃灣西', 'Tsuen Wan West'], ['美孚', 'Mei Foo'], ['南昌', 'Nam Cheong'], ['柯士甸', 'Austin'],
        ['尖東', 'East Tsim Sha Tsui'], ['紅磡', 'Hung Hom'], ['何文田', 'Ho Man Tin'], ['土瓜灣', 'To Kwa Wan'], ['宋皇臺', 'Sung Wong Toi'],
        ['啟德', 'Kai Tak'], ['鑽石山', 'Diamond Hill'], ['顯徑', 'Hin Keng'], ['大圍', 'Tai Wai'], ['車公廟', 'Che Kung Temple'],
        ['沙田圍', 'Sha Tin Wai'], ['第一城', 'City One'], ['石門', 'Shek Mun'], ['大水坑', 'Tai Shui Hang'], ['恆安', 'Heng On'],
        ['馬鞍山', 'Ma On Shan'], ['烏溪沙', 'Wu Kai Sha']] },
    { id: 'islands', icon: '⛴️', zh: '離島跳島遊', en: 'Island hop', unit: 'stops', color: '#2de2c8',
      path: 'M40 100 C 150 180, 250 20, 380 100 S 560 180, 650 100 S 850 20, 960 110', deco: [['🌊', 20, 82], ['🏝️', 45, 15], ['🌊', 75, 82]],
      stops: [['中環碼頭', 'Central Pier'], ['坪洲', 'Peng Chau'], ['梅窩', 'Mui Wo'], ['長洲', 'Cheung Chau'], ['南丫島', 'Lamma Island'],
        ['香港仔', 'Aberdeen'], ['蒲台島', 'Po Toi']] }
  ];
  JOURNEYS.forEach(function (j) {
    var n = j.stops.length;
    j.stops = j.stops.map(function (s, i) { return { zh: s[0], en: s[1], at: s[2] != null ? s[2] : i / (n - 1) }; });
  });
  var JOURNEY_ORDER = shuffle(JOURNEYS.map(function (j, i) { return i; }), makeRng(hashStr('lmw-journeys')));
  function dailyJourney(dateStr) {
    var d = dayIndex(dateStr);
    return JOURNEYS[JOURNEY_ORDER[((d % JOURNEYS.length) + JOURNEYS.length) % JOURNEYS.length]];
  }
  function journeyById(id) { for (var i = 0; i < JOURNEYS.length; i++) if (JOURNEYS[i].id === id) return JOURNEYS[i]; return JOURNEYS[0]; }

  /* ===================================================================== */
  /* 4. Reducers (pure; state is plain JSON)                               */
  /* ===================================================================== */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var PLAYER_COLORS = ['#ff4f8b', '#39e0f0', '#ffd447', '#7cf29a', '#b78cff', '#ff9f43', '#4d9bff', '#ff6b6b', '#e2f04f', '#f0a6ff'];
  var RARE = { t3: 1, t4: 1, gem: 1 };
  var FUSE_MIN = 10000, FUSE_MAX = 30000, FUSE_FLOOR = 8000, LOG_MAX = 30;

  function partyCreate(opts) {
    var lives = Math.max(1, Math.min(9, opts.lives || 3));
    return {
      v: 1, phase: 'lobby',
      players: (opts.names || []).map(function (n, i) {
        return { id: i, name: n, color: PLAYER_COLORS[i % PLAYER_COLORS.length], lives: lives, points: 0, rare: 0, meter: 0, hands: 0, out: false, answers: [] };
      }),
      startLives: lives, maxLives: lives + 2,
      pool: (opts.pool || []).slice(), usedPrompts: [],
      promptId: null, used: [], handUsed: [], turn: 0,
      fuseStart: 0, fuseDeadline: 0, pulseSeed: 0,
      lastReject: null, popped: null, winner: null, round: 0, now: opts.now || 0,
      rng: (opts.seed >>> 0) || 1,
      log: []
    };
  }
  function pLog(s, ev) { s.log.push(ev); if (s.log.length > LOG_MAX) s.log.splice(0, s.log.length - LOG_MAX); }
  function rnd(s) { var r = rngStep(s.rng); s.rng = r[1]; return r[0]; }
  function alivePlayers(s) { return s.players.filter(function (p) { return !p.out; }); }
  function nextAlive(s, fromId) {
    var n = s.players.length;
    for (var k = 1; k <= n; k++) {
      var p = s.players[(fromId + k) % n];
      if (!p.out) return p.id;
    }
    return fromId;
  }
  function startPrompt(s, now, starterId) {
    var avail = s.pool.filter(function (id) { return s.usedPrompts.indexOf(id) < 0; });
    if (!avail.length) { s.usedPrompts = []; avail = s.pool.slice(); }
    var pid = avail[Math.floor(rnd(s) * avail.length)];
    s.usedPrompts.push(pid);
    s.promptId = pid; s.used = []; s.handUsed = [];
    s.fuseStart = now;
    s.fuseDeadline = now + FUSE_MIN + Math.floor(rnd(s) * (FUSE_MAX - FUSE_MIN + 1));
    s.pulseSeed = Math.floor(rnd(s) * 4294967295) >>> 0;
    s.turn = starterId; s.lastReject = null; s.popped = null; s.round += 1; s.phase = 'play';
    pLog(s, { t: now, type: 'prompt', promptId: pid, playerId: starterId });
  }
  function passTurn(s, now) {
    s.lastReject = null;
    s.turn = nextAlive(s, s.turn);
    if (s.fuseDeadline - now < FUSE_FLOOR) s.fuseDeadline = now + FUSE_FLOOR;
  }
  function award(s, p, entry) {
    p.points += entry.points;
    p.answers.push(entry);
    if (RARE[entry.tier]) {
      p.rare += 1; p.meter += 1;
      if (p.meter >= 3) {
        p.meter -= 3;
        if (p.lives < s.maxLives) { p.lives += 1; pLog(s, { t: s.now, type: 'bonusLife', playerId: p.id }); }
      }
    }
  }

  function partyReduce(state, action) {
    if (!state || !action) return state;
    var now = action.now != null ? action.now : state.now;
    var s, p;
    switch (action.type) {
      case 'start':
        if (state.phase !== 'lobby' || state.players.length < 2 || !state.pool.length) return state;
        s = clone(state); s.now = now;
        startPrompt(s, now, 0);
        return s;

      case 'answer': {
        if (state.phase !== 'play' || action.playerId !== state.turn) return state;
        var r = action.result;
        if (!r || r.reason === 'empty') return state;
        s = clone(state); s.now = now; p = s.players[s.turn];
        if (r.ok && s.used.indexOf(r.answerId) < 0) {
          s.used.push(r.answerId);
          award(s, p, { promptId: s.promptId, answerId: r.answerId, display: r.display, tier: r.tier, points: r.points, hand: false });
          pLog(s, { t: now, type: 'answer', playerId: p.id, display: r.display, tier: r.tier, points: r.points, fuzzy: !!r.fuzzy });
          passTurn(s, now);
        } else {
          s.lastReject = { playerId: p.id, raw: String(action.raw || ''), reason: r.ok ? 'already' : r.reason };
          pLog(s, { t: now, type: 'reject', playerId: p.id, raw: String(action.raw || ''), reason: s.lastReject.reason });
        }
        return s;
      }

      case 'acceptAnyway': {
        if (state.phase !== 'play' || !state.lastReject || state.lastReject.playerId !== state.turn) return state;
        if (action.playerId != null && action.playerId !== state.turn) return state;
        if (state.lastReject.reason === 'already') return state;
        var key = normalize(state.lastReject.raw);
        if (!key || state.handUsed.indexOf(key) >= 0) return state;
        s = clone(state); s.now = now; p = s.players[s.turn];
        s.handUsed.push(key);
        p.hands += 1;
        award(s, p, { promptId: s.promptId, answerId: null, display: s.lastReject.raw.trim(), tier: 't2', points: TIER_INFO.t2.pts, hand: true });
        pLog(s, { t: now, type: 'hand', playerId: p.id, display: s.lastReject.raw.trim(), tier: 't2', points: TIER_INFO.t2.pts });
        passTurn(s, now);
        return s;
      }

      case 'tick':
        if (state.phase !== 'play') return state.now === now ? state : Object.assign({}, state, { now: now });
        if (now < state.fuseDeadline) return Object.assign({}, state, { now: now });
        s = clone(state); s.now = now; p = s.players[s.turn];
        p.lives = Math.max(0, p.lives - 1);
        if (p.lives === 0) p.out = true;
        s.popped = { playerId: p.id, at: now, out: p.out, promptId: s.promptId };
        s.lastReject = null;
        pLog(s, { t: now, type: 'pop', playerId: p.id, out: p.out });
        var alive = alivePlayers(s);
        if (alive.length <= 1) { s.phase = 'over'; s.winner = alive.length ? alive[0].id : null; pLog(s, { t: now, type: 'over', playerId: s.winner }); }
        else s.phase = 'popped';
        return s;

      case 'nextPrompt':
        if (state.phase !== 'popped') return state;
        s = clone(state); s.now = now;
        startPrompt(s, now, nextAlive(s, s.popped ? s.popped.playerId : s.turn));
        return s;

      case 'restart':
        s = partyCreate({ names: state.players.map(function (x) { return x.name; }), lives: state.startLives,
          pool: state.pool, seed: rngStep(state.rng)[1], now: now });
        return s;
    }
    return state;
  }

  function blitzCreate(opts) {
    return { v: 1, phase: 'play', promptId: opts.promptId, journeyId: opts.journeyId || null, start: opts.now || 0,
      deadline: opts.durationMs ? (opts.now || 0) + opts.durationMs : 0, timed: !!opts.durationMs,
      found: [], rejected: [], points: 0, now: opts.now || 0 };
  }
  function blitzReduce(state, action) {
    if (!state || state.phase !== 'play') return state;
    var s;
    switch (action.type) {
      case 'answer': {
        var r = action.result;
        if (!r || r.reason === 'empty') return state;
        s = clone(state); s.now = action.now != null ? action.now : s.now;
        if (r.ok && !s.found.some(function (f) { return f.answerId === r.answerId; })) {
          s.found.push({ answerId: r.answerId, display: r.display, tier: r.tier, points: r.points, fuzzy: !!r.fuzzy });
          s.points += r.points;
        } else if (!r.ok && r.reason !== 'already') {
          var raw = String(action.raw || '').trim();
          if (raw && s.rejected.indexOf(raw) < 0) s.rejected.push(raw);
        }
        return s;
      }
      case 'tick':
        if (state.deadline && action.now >= state.deadline) { s = clone(state); s.now = action.now; s.phase = 'over'; return s; }
        return state;
      case 'finish':
        s = clone(state); s.phase = 'over'; return s;
    }
    return state;
  }

  /* ===================================================================== */
  /* Public API (also used by node tests)                                  */
  /* ===================================================================== */
  var API = {
    checkAnswer: Bank.checkAnswer,
    getAnswerList: Bank.getAnswerList,
    getQuestions: Bank.getQuestions,
    getCategories: Bank.getCategories,
    getQuestion: Bank.getQuestion,
    partyCreate: partyCreate, partyReduce: partyReduce,
    blitzCreate: blitzCreate, blitzReduce: blitzReduce,
    JOURNEYS: JOURNEYS, TIER_INFO: TIER_INFO,
    _normalize: normalize, _osa: osaDistance, _hasCJK: hasCJK, _splitAnswers: splitAnswers,
    _setConverter: Bank.setConverter, _resetData: Bank.reset,
    _dailyPicks: dailyPicks, _dailyJourney: dailyJourney, _addDays: addDays, _rngStep: rngStep
  };
  root.LMW = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (typeof document === 'undefined') return;

  /* ===================================================================== */
  /* 5. UI                                                                 */
  /* ===================================================================== */
  var store = {
    get: function (k, d) {
      try { var v = root.localStorage.getItem('lmw.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) { try { root.localStorage.setItem('lmw.' + k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };
  var settings = Object.assign({ timer: 35, sound: false }, store.get('settings', {}));
  // Typing Chinese takes longer: timer options are 20 / 35 / 50 s (or off). Map older saved choices.
  if ([0, 20, 35, 50].indexOf(+settings.timer) < 0) settings.timer = (+settings.timer <= 15 ? 20 : (+settings.timer <= 25 ? 35 : 50));
  function saveSettings() { store.set('settings', settings); }

  var reduceMotion = false;
  try { reduceMotion = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* ignore */ }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var catMap = {};
  Bank.getCategories().forEach(function (c) { catMap[c.id] = c; });
  function catChip(catId) {
    var c = catMap[catId] || { icon: '', zh: catId, en: '' };
    return '<span class="cat-chip">' + c.icon + ' ' + esc(c.zh) + ' <span class="en">' + esc(c.en) + '</span></span>';
  }

  var PANGOLIN_SVG = '<svg class="pangolin" viewBox="0 0 64 40" aria-hidden="true">' +
    '<path d="M17 27 C9 28 4 23 5 15 C8 20 12 23 19 23 Z" fill="#9c6b3c"/>' +
    '<path d="M14 31 C13 17 26 8 40 11 C50 13 55 21 54 31 Z" fill="#c08a52"/>' +
    '<path d="M50 23 C56 21 61 25 63 30 C59 31 54 31 50 31 Z" fill="#d8a874"/>' +
    '<g fill="none" stroke="#6e4522" stroke-width="1.7" stroke-linecap="round">' +
    '<path d="M19 26 q4 -5 8 0"/><path d="M27 25 q4 -5 8 0"/><path d="M35 25 q4 -5 8 0"/><path d="M43 26 q3 -4 6 0"/>' +
    '<path d="M23 19 q4 -5 8 0"/><path d="M31 17 q4 -5 8 0"/><path d="M39 18 q4 -5 7 1"/></g>' +
    '<circle cx="57" cy="26" r="1.4" fill="#2b1a0c"/>' +
    '<path d="M20 31 v4 M28 31 v4 M42 31 v4 M49 31 v4" stroke="#6e4522" stroke-width="2.6" stroke-linecap="round"/></svg>';

  function animalHTML(tier) {
    if (tier === 't4') return '<span class="animal">' + PANGOLIN_SVG + '</span>';
    return '<span class="animal"><span class="emo">' + TIER_INFO[tier].emo + '</span></span>';
  }
  function badgeHTML(tier, points, extraClass) {
    var t = TIER_INFO[tier];
    return '<span class="badge tier-' + tier + (extraClass ? ' ' + extraClass : '') + '">' + animalHTML(tier) +
      '<span class="tname"><b>' + t.zh + '</b> ' + t.en + '</span>' +
      (points != null ? '<span class="pts">+' + points + '</span>' : '') + '</span>';
  }
  function answerHTML(display) {
    // "中文 English" -> Chinese bold, English lighter
    var dp = String(display || '');
    var m = dp.match(/^(.*?[\p{Script=Han}][^ ]*)\s+([^\p{Script=Han}]+)$/u);
    if (m) return '<span class="a-zh">' + esc(m[1]) + '</span> <span class="a-en">' + esc(m[2]) + '</span>';
    return '<span class="a-zh">' + esc(dp) + '</span>';
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function copyText(text, okMsg) {
    var done = function () { toast(okMsg || '已複製 Copied!'); };
    var fallback = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) return done();
      } catch (e) { /* ignore */ }
      root.prompt('複製呢段 Copy this:', text);
    };
    try {
      if (navigator.clipboard && root.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }

  /* ---------- sound (off by default) ---------- */
  var audioCtx = null;
  function beep(freq, dur, type, vol, when) {
    if (!settings.sound) return;
    try {
      audioCtx = audioCtx || new (root.AudioContext || root.webkitAudioContext)();
      var t0 = audioCtx.currentTime + (when || 0);
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(vol || 0.07, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  var sfx = {
    good: function (tier) {
      var n = { t1: 1, t2: 2, t3: 3, t4: 4, gem: 5 }[tier] || 1;
      var notes = [523, 659, 784, 988, 1175];
      for (var i = 0; i < n; i++) beep(notes[i], 0.16, 'triangle', 0.07, i * 0.07);
    },
    bad: function () { beep(160, 0.18, 'square', 0.04); },
    tick: function () { beep(1400, 0.03, 'square', 0.025); },
    pop: function () { beep(90, 0.5, 'sawtooth', 0.12); beep(60, 0.6, 'square', 0.08, 0.05); },
    stop: function () { beep(880, 0.08, 'sine', 0.05); }
  };

  /* ---------- screens ---------- */
  var current = 'home';
  function showScreen(name) {
    current = name;
    Array.prototype.forEach.call(document.querySelectorAll('.screen'), function (s) {
      s.classList.toggle('active', s.id === 'screen-' + name);
    });
    try { root.scrollTo(0, 0); } catch (e) { /* ignore */ }
  }

  /* ---------- journey widget ---------- */
  function JourneyView(container) { this.c = container; this.frac = 0; this.anim = null; }
  JourneyView.prototype.setup = function (j) {
    this.j = j; this.frac = 0;
    var deco = (j.deco || []).map(function (d) {
      return '<span class="jr-deco" style="left:' + d[1] + '%;top:' + d[2] + '%">' + d[0] + '</span>';
    }).join('');
    this.c.innerHTML =
      '<div class="jr-head"><span class="jr-name">' + j.icon + ' <b>' + esc(j.zh) + '</b> <span class="en">' + esc(j.en) + '</span></span>' +
      '<span class="jr-dist" aria-live="off"></span></div>' +
      '<div class="jr-map" style="--jc:' + j.color + '">' + deco +
      '<svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="jr-base" d="' + j.path + '"/><path class="jr-prog" d="' + j.path + '"/><g class="jr-stops"></g></svg>' +
      '<span class="jr-traveler" aria-hidden="true">' + j.icon + '</span></div>' +
      '<div class="jr-status"></div>';
    this.path = this.c.querySelector('.jr-prog');
    this.trav = this.c.querySelector('.jr-traveler');
    this.map = this.c.querySelector('.jr-map');
    this.distEl = this.c.querySelector('.jr-dist');
    this.statusEl = this.c.querySelector('.jr-status');
    try { this.len = this.path.getTotalLength(); } catch (e) { this.len = 0; }
    var g = this.c.querySelector('.jr-stops');
    var self = this, svgNS = 'http://www.w3.org/2000/svg';
    this.stopEls = j.stops.map(function (s) {
      var pt = self.point(s.at);
      var c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.setAttribute('r', 11);
      c.setAttribute('class', 'jr-stop');
      g.appendChild(c);
      return c;
    });
    if (this.len) { this.path.style.strokeDasharray = this.len; }
    this.lit = -1;
    this.place(0, false);
  };
  JourneyView.prototype.point = function (f) {
    if (this.len) { var p = this.path.getPointAtLength(Math.max(0, Math.min(1, f)) * this.len); return { x: p.x, y: p.y }; }
    return { x: 30 + 940 * f, y: 100 };
  };
  JourneyView.prototype.place = function (f, celebrate) {
    var pt = this.point(f);
    this.trav.style.left = (pt.x / 10) + '%';
    this.trav.style.top = (pt.y / 2) + '%';
    if (this.len) this.path.style.strokeDashoffset = this.len * (1 - f);
    var j = this.j, lit = -1;
    for (var i = 0; i < j.stops.length; i++) if (j.stops[i].at <= f + 1e-6) lit = i;
    if (lit !== this.lit) {
      for (var k = 0; k < this.stopEls.length; k++) this.stopEls[k].classList.toggle('lit', k <= lit);
      if (celebrate && lit > this.lit) this.burst(j.stops[lit].at, '✨');
      this.lit = lit;
    }
    if (j.icons) this.trav.textContent = j.icons[Math.min(j.icons.length - 1, Math.max(0, lit))];
    this.status(f, lit);
  };
  JourneyView.prototype.status = function (f, lit) {
    var j = this.j, cur = j.stops[Math.max(0, lit)], next = j.stops[lit + 1];
    if (j.unit === 'km') this.distEl.textContent = (f * j.length).toFixed(1) + ' / ' + j.length + ' km';
    else this.distEl.textContent = (lit + 1) + ' / ' + j.stops.length + ' 站 stops';
    var html = '📍 <b>' + esc(cur.zh) + '</b> <span class="en">' + esc(cur.en) + '</span>';
    if (next) html += ' <span class="jr-next">→ 下一站 Next: ' + esc(next.zh) + ' <span class="en">' + esc(next.en) + '</span></span>';
    else html = '🏁 <b>到達終點！</b> <span class="en">Arrived at ' + esc(cur.en) + '!</span>';
    this.statusEl.innerHTML = html;
  };
  JourneyView.prototype.set = function (f, animate) {
    f = Math.max(0, Math.min(1, f));
    var self = this, from = this.frac;
    this.frac = f;
    if (this.anim) cancelAnimationFrame(this.anim);
    if (!animate || reduceMotion || Math.abs(f - from) < 1e-6) { this.place(f, animate); return; }
    var t0 = performance.now(), dur = 1100;
    var step = function (now) {
      var t = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - t, 3);
      self.place(from + (f - from) * e, true);
      if (t < 1) self.anim = requestAnimationFrame(step); else self.anim = null;
    };
    this.anim = requestAnimationFrame(step);
  };
  JourneyView.prototype.burst = function (at, emo, count) {
    if (reduceMotion) return;
    var pt = this.point(at), map = this.map;
    count = count || 1;
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      s.className = 'jr-burst';
      s.textContent = Array.isArray(emo) ? emo[i % emo.length] : emo;
      s.style.left = (pt.x / 10) + '%';
      s.style.top = (pt.y / 2) + '%';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      s.style.setProperty('--dy', (-30 - Math.random() * 40).toFixed(0) + 'px');
      map.appendChild(s);
      setTimeout(function (n) { return function () { if (n.parentNode) n.parentNode.removeChild(n); }; }(s), 1100);
    }
  };
  JourneyView.prototype.celebrate = function (tier) {
    if (!RARE[tier]) return;
    var self = this;
    setTimeout(function () {
      self.burst(self.frac, tier === 'gem' ? ['🐬', '✨', '💗', '⭐'] : ['✨', '🎉', '⭐'], tier === 'gem' ? 8 : 5);
    }, 650);
  };
  JourneyView.prototype.summary = function () {
    var j = this.j, cur = j.stops[Math.max(0, this.lit)];
    var dist = j.unit === 'km' ? (this.frac * j.length).toFixed(1) + ' / ' + j.length + ' km'
      : (this.lit + 1) + ' / ' + j.stops.length + ' 站 stops';
    return { text: j.icon + ' ' + j.zh + ' ' + j.en + ' · ' + dist, stop: cur, dist: dist, done: this.frac >= 0.999 };
  };

  /* ---------- timer ---------- */
  var Timer = {
    raf: null, end: 0, total: 0, onEnd: null, active: false,
    start: function (ms, onEnd) {
      this.stop();
      var bar = $('timer');
      if (!ms) { bar.classList.add('off'); $('timer-text').textContent = '∞ 無計時 No timer'; $('timer-fill').style.width = '100%'; return; }
      bar.classList.remove('off', 'low');
      this.total = ms; this.end = performance.now() + ms; this.onEnd = onEnd; this.active = true;
      var self = this;
      var loop = function () {
        if (!self.active) return;
        var left = Math.max(0, self.end - performance.now());
        $('timer-fill').style.width = (100 * left / self.total) + '%';
        $('timer-text').textContent = Math.ceil(left / 1000) + 's';
        bar.classList.toggle('low', left <= 5000);
        if (left <= 0) { self.active = false; if (self.onEnd) self.onEnd(); return; }
        self.raf = requestAnimationFrame(loop);
      };
      loop();
    },
    left: function () { return this.active ? Math.max(0, this.end - performance.now()) : 0; },
    stop: function () { this.active = false; if (this.raf) cancelAnimationFrame(this.raf); this.raf = null; }
  };

  /* ---------- shared play screen bits ---------- */
  var journeyView = null;
  var mode = null;        // 'solo' | 'blitz'
  var solo = null;
  var blitz = null, blitzTick = null;
  var autoNext = null;

  function renderPrompt(q, progressText) {
    $('play-cat').innerHTML = catChip(q.cat);
    $('play-qzh').textContent = q.zh;
    $('play-qen').textContent = q.q;
    $('play-hint').textContent = q.hint || '';
    $('play-hint').hidden = !q.hint;
    $('play-progress').textContent = progressText || '';
    var inp = $('answer');
    inp.value = ''; inp.disabled = false; inp.readOnly = false; inp.classList.remove('shake');
    $('feedback').innerHTML = ''; $('feedback').className = 'feedback';
    $('result-pop').hidden = true; $('result-pop').innerHTML = '';
    focusInput();
  }
  function focusInput(id) {
    var inp = $(id || 'answer');
    try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
  }
  function shake(id) {
    var inp = $(id || 'answer');
    inp.classList.remove('shake');
    void inp.offsetWidth;
    inp.classList.add('shake');
  }
  function feedback(id, html, cls) {
    var f = $(id);
    f.innerHTML = html;
    f.className = 'feedback ' + (cls || '');
  }
  // "Did you mean X?" — one tap submits the real name, which then matches exactly.
  function offerSuggest(res, raw, submitFn) {
    feedback('feedback', '🤔 「' + esc(String(raw).trim()) + '」<span class="en">did you mean</span> ' +
      '<button type="button" class="suggest-btn" id="suggest-btn">' + esc(res.display) + ' ✓</button>', 'bad');
    var b = $('suggest-btn');
    if (b) b.addEventListener('click', function () { $('answer').value = res.suggest; submitFn(res.suggest); focusInput('answer'); });
  }
  function rejectMsg(reason) {
    if (reason === 'already') return '🔁 講咗喇 <span class="en">Already said</span>';
    if (reason === 'ambiguous') return '🤔 講清楚啲 <span class="en">Be more specific</span>';
    return '❌ 唔喺名單 <span class="en">Not on the list — try again</span>';
  }
  function updateScore(points) { $('play-score').innerHTML = points + ' <span class="en">分 pts</span>'; }

  /* ---------- SOLO ---------- */
  function startSolo(kind, catIds) {
    var date = localDateStr();
    var qids, journey;
    if (kind === 'today') { qids = dailyPicks(date); journey = dailyJourney(date); }
    else {
      qids = randomPicks(catIds, 7);
      journey = JOURNEYS[Math.floor(Math.random() * JOURNEYS.length)];
    }
    if (!qids.length) { toast('冇題目 No prompts found'); return; }
    mode = 'solo';
    solo = { kind: kind, date: date, journeyId: journey.id, qids: qids, idx: -1,
      results: qids.map(function (id) { return { qid: id, answer: null, rejected: [], status: 'pending' }; }),
      points: 0, timed: settings.timer > 0, timerSec: settings.timer, max: qids.length * 100, locked: false };
    document.body.classList.remove('mode-blitz');
    $('btn-pass').hidden = false; $('btn-finish').hidden = true; $('found-list').innerHTML = '';
    showScreen('play');
    journeyView.setup(journey);
    updateScore(0);
    soloNext();
  }
  function soloNext() {
    clearTimeout(autoNext);
    if (!solo) return;
    solo.idx += 1;
    if (solo.idx >= solo.qids.length) return finishSolo();
    solo.locked = false;
    $('btn-next').hidden = true; $('btn-pass').hidden = false;
    $('btn-next').classList.remove('pulse-next');
    var q = Bank.getQuestion(solo.qids[solo.idx]);
    renderPrompt(q, '第 ' + (solo.idx + 1) + ' / ' + solo.qids.length + ' 題');
    Timer.start(solo.timed ? solo.timerSec * 1000 : 0, soloTimeUp);
  }
  function soloLock(status) {
    solo.locked = true;
    solo.lockedAt = Date.now();
    Timer.stop();
    $('btn-pass').hidden = true;
    $('btn-next').hidden = false;
    $('btn-next').innerHTML = solo.idx + 1 >= solo.qids.length ? '睇結果 <span class="en">Results</span> ▶' : '下一題 <span class="en">Next</span> ▶';
    solo.results[solo.idx].status = status;
  }
  function soloTimeUp() {
    if (!solo || solo.locked) return;
    soloLock('timeout');
    $('answer').readOnly = true;
    feedback('feedback', '⏰ 時間到 <span class="en">Time\'s up!</span>', 'bad');
    sfx.bad();
    readyForNext();
  }
  // After an answer or time-up, wait for the player: tap Next ▶ or press Enter.
  function readyForNext() {
    var b = $('btn-next');
    if (b) b.classList.add('pulse-next');
    $('answer').placeholder = solo && solo.idx + 1 >= solo.qids.length ? '撳 Enter 睇結果 Press Enter for results' : '準備好就撳 Enter 或者「下一題」 Ready? Press Enter or Next';
  }
  function soloPass() {
    if (!solo || solo.locked) return;
    soloLock('pass');
    soloNext();
  }
  function soloSubmit(raw) {
    if (!solo || solo.locked) return;
    var r = solo.results[solo.idx];
    Bank.checkAnswer(r.qid, raw, [], { confirm: true }).then(function (res) {
      if (!solo || solo.locked || solo.results[solo.idx] !== r) return;
      if (res.reason === 'suggest') { offerSuggest(res, raw, soloSubmit); sfx.bad(); return; }
      if (res.ok) {
        r.answer = res;
        solo.points += res.points;
        soloLock('ok');
        $('answer').readOnly = true;
        $('answer').classList.remove('shake');
        showResultPop(res);
        updateScore(solo.points);
        journeyView.set(solo.points / solo.max, true);
        journeyView.celebrate(res.tier);
        sfx.good(res.tier);
        readyForNext();
      } else if (res.reason !== 'empty') {
        var t = String(raw).trim();
        if (res.reason !== 'already' && t && r.rejected.indexOf(t) < 0) r.rejected.push(t);
        feedback('feedback', rejectMsg(res.reason), 'bad');
        shake(); sfx.bad();
      }
    });
  }
  function showResultPop(res) {
    var t = TIER_INFO[res.tier];
    var box = $('result-pop');
    box.className = 'result-pop tier-' + res.tier + (RARE[res.tier] ? ' rare' : '');
    box.innerHTML = '<div class="rp-spot">發現 <span class="en">Spotted</span> ' + animalHTML(res.tier) +
      ' <b>' + t.azh + '</b> <span class="en">' + t.aen + '</span></div>' +
      '<div class="rp-answer">' + answerHTML(res.display) + '</div>' +
      '<div class="rp-badge">' + badgeHTML(res.tier, res.points) + '</div>' +
      (res.fuzzy ? '<div class="rp-fuzzy">當你講 <span class="en">counted as</span> <b>' + esc(res.display) + '</b></div>' : '');
    box.hidden = false;
    feedback('feedback', '', '');
  }
  function finishSolo() {
    Timer.stop();
    clearTimeout(autoNext);
    var s = solo;
    if (!s) return;
    var tiles = s.results.map(function (r) { return r.answer ? TIER_INFO[r.answer.tier].sq : MISS_SQ; }).join('');
    var sum = journeyView.summary();
    var best = store.get('best', {});
    var key = s.kind === 'today' ? 'today' : 'random';
    var newBest = s.points > (best[key] || 0);
    if (newBest) { best[key] = s.points; store.set('best', best); }
    if (s.kind === 'today') {
      store.set('daily', { date: s.date, points: s.points, tiles: tiles, journey: sum.text, timed: s.timed });
      var st = store.get('streak', { last: null, count: 0 });
      if (st.last !== s.date) {
        st.count = st.last === addDays(s.date, -1) ? st.count + 1 : 1;
        st.last = s.date;
        store.set('streak', st);
      }
    }
    renderSoloResults(s, tiles, sum, newBest);
    solo = null;
  }

  /* ---------- BLITZ ---------- */
  function startBlitz(catId) {
    var pool = Bank.getQuestions().filter(function (q) { return (!catId || q.cat === catId) && q.n >= 15; });
    if (!pool.length) return;
    var q = pool[Math.floor(Math.random() * pool.length)];
    mode = 'blitz';
    var ms = settings.timer > 0 ? 60000 : 0;
    blitz = blitzCreate({ promptId: q.id, now: Date.now(), durationMs: ms,
      journeyId: JOURNEYS[Math.floor(Math.random() * JOURNEYS.length)].id });
    document.body.classList.add('mode-blitz');
    showScreen('play');
    journeyView.setup(journeyById(blitz.journeyId));
    updateScore(0);
    $('btn-next').hidden = true; $('btn-pass').hidden = true; $('btn-finish').hidden = false;
    renderPrompt(Bank.getQuestion(q.id), '⚡ 快打 Blitz');
    renderBlitzFound();
    Timer.start(ms, function () { dispatchBlitz({ type: 'tick', now: blitz.deadline + 1 }); });
    clearInterval(blitzTick);
    blitzTick = setInterval(function () { if (blitz) dispatchBlitz({ type: 'tick', now: Date.now() }); }, 250);
  }
  function dispatchBlitz(action) {
    var before = blitz;
    blitz = blitzReduce(blitz, action);
    if (blitz.phase === 'over' && before.phase !== 'over') endBlitz();
  }
  function blitzSubmit(raw) {
    if (!blitz || blitz.phase !== 'play') return;
    var ids = blitz.found.map(function (f) { return f.answerId; });
    var pid = blitz.promptId;
    Bank.checkAnswer(pid, raw, ids, { confirm: true }).then(function (res) {
      if (!blitz || blitz.phase !== 'play' || blitz.promptId !== pid) return;
      if (res.reason === 'suggest') { offerSuggest(res, raw, blitzSubmit); return; }
      var nBefore = blitz.found.length;
      dispatchBlitz({ type: 'answer', raw: raw, result: res, now: Date.now() });
      if (res.ok && blitz.found.length > nBefore) {
        $('answer').value = '';
        $('answer').classList.remove('shake');
        feedback('feedback', '✅ ' + answerHTML(res.display) + ' ' + badgeHTML(res.tier, res.points, 'small') +
          (res.fuzzy ? ' <span class="rp-fuzzy">當你講 <span class="en">counted as</span> ' + esc(res.display) + '</span>' : ''), 'good');
        updateScore(blitz.points);
        journeyView.set(Math.min(1, blitz.points / 700), true);
        journeyView.celebrate(res.tier);
        sfx.good(res.tier);
        renderBlitzFound();
      } else if (res.reason !== 'empty') {
        feedback('feedback', rejectMsg(res.reason), 'bad');
        shake(); sfx.bad();
      }
    });
  }
  function renderBlitzFound() {
    $('found-list').innerHTML = blitz.found.slice().reverse().map(function (f) {
      return '<li class="chip tier-' + f.tier + '">' + animalHTML(f.tier) + ' ' + esc(f.display) + ' <b>+' + f.points + '</b></li>';
    }).join('');
  }
  function endBlitz() {
    Timer.stop();
    clearInterval(blitzTick);
    var b = blitz;
    var best = store.get('best', {});
    var newBest = b.timed && b.points > (best.blitz || 0);
    if (newBest) { best.blitz = b.points; store.set('best', best); }
    renderBlitzResults(b, journeyView.summary(), newBest);
  }

  /* ---------- results ---------- */
  var lastShare = '';
  function shareURL() {
    try { if (/^https?:/.test(location.protocol)) return '\n' + location.href.split('#')[0].split('?')[0]; } catch (e) { /* ignore */ }
    return '';
  }
  function suggestions() { return store.get('suggestions', []); }
  function addSuggestion(qid, raw) {
    var list = suggestions();
    raw = String(raw || '').trim();
    if (!raw) return;
    if (!list.some(function (s) { return s.qid === qid && s.raw === raw; })) {
      list.push({ qid: qid, raw: raw, at: localDateStr() });
      store.set('suggestions', list);
    }
    refreshSuggestCount();
  }
  function suggestionsText() {
    var list = suggestions();
    if (!list.length) return '';
    return '👑 冷門王 Lang Mun Wong — 建議答案 Suggested answers\n' + list.map(function (s) {
      var q = Bank.getQuestion(s.qid);
      return '• [' + s.qid + '] ' + (q ? q.zh + ' / ' + q.q : '') + ' → 「' + s.raw + '」';
    }).join('\n');
  }
  function refreshSuggestCount() {
    var n = suggestions().length;
    Array.prototype.forEach.call(document.querySelectorAll('.sugg-count'), function (e) { e.textContent = n; });
    Array.prototype.forEach.call(document.querySelectorAll('.needs-sugg'), function (e) { e.hidden = !n; });
  }

  function promptCardHTML(qid, inner, foundIds) {
    var q = Bank.getQuestion(qid);
    return '<article class="rcard" data-qid="' + esc(qid) + '" data-found="' + esc((foundIds || []).join(',')) + '">' +
      '<div class="rq">' + catChip(q.cat) + '<div class="rq-zh">' + esc(q.zh) + '</div><div class="rq-en">' + esc(q.q) + '</div></div>' +
      inner +
      '<button class="btn-link toggle-ans" type="button" aria-expanded="false">📖 睇答案 <span class="en">Show every answer (' + q.n + ')</span></button>' +
      '<div class="anslist" hidden></div></article>';
  }
  function rejectsHTML(qid, rejected) {
    if (!rejected || !rejected.length) return '';
    var saved = suggestions();
    return '<div class="rrejects"><div class="rr-title">唔計嘅答案 <span class="en">Rejected guesses</span></div>' + rejected.map(function (raw) {
      var done = saved.some(function (s) { return s.qid === qid && s.raw === raw; });
      return '<div class="rr-item"><span class="rr-raw">「' + esc(raw) + '」</span>' +
        '<button class="btn-tiny sugg-btn" type="button" data-raw="' + esc(raw) + '"' + (done ? ' disabled' : '') + '>' +
        (done ? '✓ 已記低 <span class="en">Saved</span>' : '✋ 應該計 <span class="en">That should count</span>') + '</button></div>';
    }).join('') + '</div>';
  }
  function resultsActionsHTML() {
    return '<div class="res-actions">' +
      '<button class="btn primary" id="res-share" type="button">📋 分享 <span class="en">Share</span></button>' +
      '<button class="btn needs-sugg" id="res-copy-sugg" type="button" hidden>✋ 複製建議 <span class="en">Copy suggestions</span> (<span class="sugg-count">0</span>)</button>' +
      '<button class="btn" id="res-again" type="button">🔁 再玩 <span class="en">Play again</span></button>' +
      '<button class="btn ghost" id="res-home" type="button">🏠 主頁 <span class="en">Home</span></button></div>';
  }
  var againFn = null;

  function renderSoloResults(s, tiles, sum, newBest) {
    var title = s.kind === 'today' ? '今日挑戰 <span class="en">Today\'s run</span> · ' + s.date : '隨機挑戰 <span class="en">Random run</span>';
    lastShare = '👑 冷門王 Lang Mun Wong · ' + (s.kind === 'today' ? s.date : 'Random run') + '\n' +
      s.points + '分 pts · ' + sum.text + (s.timed ? '' : ' · 無計時 no timer') + '\n' + tiles + shareURL();
    var html = '<header class="res-head">' +
      '<div class="res-title">' + title + '</div>' +
      '<div class="res-score">' + s.points + '<span class="unit">分 pts</span></div>' +
      (newBest ? '<div class="res-best">🏆 新紀錄！<span class="en">New best!</span></div>' : '') +
      '<div class="res-journey">' + esc(sum.text) + '<br>📍 ' + esc(sum.stop.zh) + ' <span class="en">' + esc(sum.stop.en) + '</span>' + (sum.done ? ' 🏁' : '') + '</div>' +
      '<div class="res-tiles" aria-label="tiles">' + tiles + '</div>' +
      (s.timed ? '' : '<div class="tag">∞ 無計時 <span class="en">no timer</span></div>') +
      '</header>' + resultsActionsHTML() + '<div class="res-cards">';
    s.results.forEach(function (r) {
      var inner;
      if (r.answer) {
        inner = '<div class="ranswer">你答 <span class="en">You said</span> <b>' + answerHTML(r.answer.display) + '</b> ' + badgeHTML(r.answer.tier, r.answer.points, 'small') + '</div>';
      } else {
        inner = '<div class="ranswer miss">' + MISS_SQ + ' 冇答 <span class="en">No answer' +
          (r.status === 'timeout' ? ' · time\'s up' : r.status === 'pass' ? ' · passed' : '') + '</span></div>';
      }
      html += promptCardHTML(r.qid, inner + rejectsHTML(r.qid, r.rejected), r.answer ? [r.answer.answerId] : []);
    });
    html += '</div>';
    $('results').innerHTML = html;
    againFn = s.kind === 'today' ? function () { startSolo('today'); } : function () { openSetup('random'); };
    refreshSuggestCount();
    showScreen('results');
  }
  function renderBlitzResults(b, sum, newBest) {
    var q = Bank.getQuestion(b.promptId);
    var counts = {};
    b.found.forEach(function (f) { counts[f.tier] = (counts[f.tier] || 0) + 1; });
    var tileLine = TIER_ORDER.filter(function (t) { return counts[t]; }).map(function (t) { return TIER_INFO[t].sq + '×' + counts[t]; }).join(' ');
    lastShare = '⚡ 冷門王 Blitz · ' + q.zh + ' / ' + q.q + '\n' + b.found.length + '個 answers · ' + b.points + '分 pts' +
      (b.timed ? '' : ' · 無計時 no timer') + '\n' + (tileLine || MISS_SQ) + shareURL();
    var html = '<header class="res-head"><div class="res-title">⚡ 快打 <span class="en">Blitz</span></div>' +
      '<div class="res-score">' + b.points + '<span class="unit">分 pts</span></div>' +
      '<div class="res-journey">' + b.found.length + ' 個答案 <span class="en">answers</span> · ' + esc(sum.text) + '</div>' +
      (newBest ? '<div class="res-best">🏆 新紀錄！<span class="en">New best!</span></div>' : '') +
      '<div class="res-tiles">' + (tileLine || MISS_SQ) + '</div>' +
      (b.timed ? '' : '<div class="tag">∞ 無計時 <span class="en">no timer</span></div>') + '</header>' +
      resultsActionsHTML() + '<div class="res-cards">';
    var inner = '<ul class="found-list static">' + (b.found.length ? b.found.map(function (f) {
      return '<li class="chip tier-' + f.tier + '">' + animalHTML(f.tier) + ' ' + esc(f.display) + ' <b>+' + f.points + '</b></li>';
    }).join('') : '<li class="ranswer miss">冇答 <span class="en">No answers</span></li>') + '</ul>';
    html += promptCardHTML(b.promptId, inner + rejectsHTML(b.promptId, b.rejected), b.found.map(function (f) { return f.answerId; }));
    html += '</div>';
    $('results').innerHTML = html;
    var catId = q.cat;
    againFn = function () { startBlitz(blitzLastCat); };
    blitzLastCat = blitzLastCat === undefined ? catId : blitzLastCat;
    refreshSuggestCount();
    showScreen('results');
  }
  var blitzLastCat;

  function renderAnswerList(box, list, foundIds) {
    box.innerHTML = list.groups.map(function (g) {
      return '<div class="ans-group tier-' + g.tier + (g.tier === 'gem' ? ' gem' : '') + '">' +
        '<div class="ag-head">' + badgeHTML(g.tier, g.points) + '</div><ul class="ag-list">' +
        g.answers.map(function (a) {
          return '<li class="' + (foundIds.indexOf(a.id) >= 0 ? 'got' : '') + '">' + answerHTML(a.display) + '</li>';
        }).join('') + '</ul></div>';
    }).join('');
  }

  function onResultsClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    var card = b.closest('.rcard');
    if (b.id === 'res-share') return copyText(lastShare, '已複製結果 Result copied!');
    if (b.id === 'res-copy-sugg') return copyText(suggestionsText(), '已複製建議 Suggestions copied!');
    if (b.id === 'res-again') return againFn && againFn();
    if (b.id === 'res-home') return goHome();
    if (b.classList.contains('sugg-btn') && card) {
      addSuggestion(card.getAttribute('data-qid'), b.getAttribute('data-raw'));
      b.disabled = true;
      b.innerHTML = '✓ 已記低 <span class="en">Saved</span>';
      toast('已記低，記得「複製建議」 Saved — use “Copy suggestions”');
      return;
    }
    if (b.classList.contains('toggle-ans') && card) {
      var box = card.querySelector('.anslist');
      var open = box.hidden;
      box.hidden = !open;
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.innerHTML = open ? '📕 收起 <span class="en">Hide answers</span>' : '📖 睇答案 <span class="en">Show every answer</span>';
      if (open && !box.getAttribute('data-loaded')) {
        var found = (card.getAttribute('data-found') || '').split(',').filter(Boolean).map(Number);
        Bank.getAnswerList(card.getAttribute('data-qid')).then(function (list) {
          renderAnswerList(box, list, found);
          box.setAttribute('data-loaded', '1');
        });
      }
    }
  }

  /* ---------- setup screens (random run / blitz) ---------- */
  var setupMode = 'random';
  var setupCats = {};
  function openSetup(m) {
    setupMode = m;
    var cats = Bank.getCategories();
    var counts = {};
    Bank.getQuestions().forEach(function (q) { counts[q.cat] = (counts[q.cat] || 0) + 1; });
    if (m === 'random') {
      $('setup-title').innerHTML = '🎲 隨機挑戰 <span class="en">Random run</span>';
      $('setup-desc').innerHTML = '揀類別，7 題，每題答一個。<span class="en">Pick categories — 7 prompts, one answer each.</span>';
      cats.forEach(function (c) { if (setupCats[c.id] === undefined) setupCats[c.id] = true; });
      $('setup-cats').innerHTML = cats.map(function (c) {
        return '<button class="chip-toggle' + (setupCats[c.id] ? ' on' : '') + '" type="button" data-cat="' + c.id + '" aria-pressed="' + !!setupCats[c.id] + '">' +
          c.icon + ' ' + esc(c.zh) + ' <span class="en">' + esc(c.en) + '</span> <small>' + counts[c.id] + '</small></button>';
      }).join('');
      $('setup-start').hidden = false;
    } else {
      $('setup-title').innerHTML = '⚡ 快打 <span class="en">Blitz</span>';
      $('setup-desc').innerHTML = (settings.timer > 0 ? '60 秒內講得幾多得幾多！' : '無計時：講到你想停為止。') +
        ' <span class="en">' + (settings.timer > 0 ? 'Name as many as you can in 60 s.' : 'No timer: stop when you like.') + ' Pick a category:</span>';
      $('setup-cats').innerHTML = '<button class="cat-big" type="button" data-blitz="">🎲 隨機 <span class="en">Any</span></button>' +
        cats.map(function (c) {
          return '<button class="cat-big" type="button" data-blitz="' + c.id + '">' + c.icon + ' ' + esc(c.zh) + ' <span class="en">' + esc(c.en) + '</span></button>';
        }).join('');
      $('setup-start').hidden = true;
    }
    showScreen('setup');
  }
  function onSetupClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-cat')) {
      var id = b.getAttribute('data-cat');
      setupCats[id] = !setupCats[id];
      b.classList.toggle('on', setupCats[id]);
      b.setAttribute('aria-pressed', String(setupCats[id]));
    } else if (b.hasAttribute('data-blitz')) {
      blitzLastCat = b.getAttribute('data-blitz') || '';
      startBlitz(blitzLastCat);
    } else if (b.id === 'setup-start') {
      var ids = Object.keys(setupCats).filter(function (k) { return setupCats[k]; });
      if (!ids.length) { toast('揀最少一類 Pick at least one category'); return; }
      startSolo('random', ids);
    } else if (b.id === 'setup-back') goHome();
  }

  /* ---------- PARTY ---------- */
  var party = null;
  var partyTimer = null;
  var popShownFor = null;
  var pulse = { phase: 0, last: 0, raf: null, lastCycle: 0 };
  var partyNames = store.get('partyNames', ['', '', '']);
  var partyLives = store.get('partyLives', 3);
  var partyCats = {};

  function openPartySetup() {
    renderPartySetup();
    showScreen('party-setup');
  }
  function renderPartySetup() {
    var cats = Bank.getCategories();
    cats.forEach(function (c) { if (partyCats[c.id] === undefined) partyCats[c.id] = true; });
    $('ps-names').innerHTML = partyNames.map(function (n, i) {
      return '<div class="ps-row"><span class="ps-dot" style="background:' + PLAYER_COLORS[i % PLAYER_COLORS.length] + '"></span>' +
        '<input class="ps-name" data-i="' + i + '" maxlength="14" autocomplete="off" value="' + esc(n) + '" placeholder="玩家 ' + (i + 1) + ' Player ' + (i + 1) + '" aria-label="Player ' + (i + 1) + ' name">' +
        (partyNames.length > 2 ? '<button class="icon-btn ps-del" type="button" data-i="' + i + '" aria-label="移除 Remove">✕</button>' : '') + '</div>';
    }).join('');
    $('ps-add').hidden = partyNames.length >= 10;
    $('ps-lives').textContent = partyLives;
    $('ps-cats').innerHTML = cats.map(function (c) {
      return '<button class="chip-toggle' + (partyCats[c.id] ? ' on' : '') + '" type="button" data-cat="' + c.id + '" aria-pressed="' + !!partyCats[c.id] + '">' +
        c.icon + ' ' + esc(c.zh) + ' <span class="en">' + esc(c.en) + '</span></button>';
    }).join('');
  }
  function onPartySetupInput(e) {
    if (e.target.classList.contains('ps-name')) partyNames[+e.target.getAttribute('data-i')] = e.target.value;
  }
  function onPartySetupClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'ps-add' && partyNames.length < 10) { partyNames.push(''); renderPartySetup(); var ins = document.querySelectorAll('.ps-name'); ins[ins.length - 1].focus(); }
    else if (b.classList.contains('ps-del')) { partyNames.splice(+b.getAttribute('data-i'), 1); renderPartySetup(); }
    else if (b.id === 'ps-minus') { partyLives = Math.max(1, partyLives - 1); $('ps-lives').textContent = partyLives; }
    else if (b.id === 'ps-plus') { partyLives = Math.min(5, partyLives + 1); $('ps-lives').textContent = partyLives; }
    else if (b.hasAttribute('data-cat')) {
      var id = b.getAttribute('data-cat');
      partyCats[id] = !partyCats[id];
      b.classList.toggle('on', partyCats[id]);
      b.setAttribute('aria-pressed', String(partyCats[id]));
    } else if (b.id === 'ps-start') startParty();
    else if (b.id === 'ps-host') openOnline('host');
    else if (b.id === 'ps-join') openOnline('join');
    else if (b.id === 'ps-back') goHome();
  }
  function partyPool() {
    var ids = Object.keys(partyCats).filter(function (k) { return partyCats[k]; });
    var qs = Bank.getQuestions().filter(function (q) { return !ids.length || ids.indexOf(q.cat) >= 0; });
    var broad = qs.filter(function (q) { return q.n >= 25; });
    return (broad.length >= 3 ? broad : qs).map(function (q) { return q.id; });
  }
  function startParty() {
    var names = partyNames.map(function (n, i) { return String(n || '').trim() || ('玩家' + (i + 1)); });
    if (names.length < 2) { toast('最少 2 個人 Need at least 2 players'); return; }
    store.set('partyNames', partyNames); store.set('partyLives', partyLives);
    var pool = partyPool();
    if (!pool.length) { toast('揀最少一類 Pick at least one category'); return; }
    var now = Date.now();
    party = partyCreate({ names: names, lives: partyLives, pool: pool, seed: (Math.random() * 4294967296) >>> 0, now: now });
    party = partyReduce(party, { type: 'start', now: now });
    popShownFor = null;
    showScreen('party');
    renderParty(party, myPartyId());
    clearInterval(partyTimer);
    partyTimer = setInterval(function () { dispatchParty({ type: 'tick', now: Date.now() }); }, 100);
    startPulse();
  }
  function myPartyId() { return online ? online.myId : (party ? party.turn : 0); }
  function dispatchParty(action) {
    if (!party) return;
    var before = party;
    party = partyReduce(party, action);
    if (party !== before && (action.type !== 'tick' || party.phase !== before.phase)) {
      // pass-and-play: "my" player is whoever holds the phone; online: this device's player
      renderParty(party, myPartyId());
      onlineBroadcast();
    }
  }
  function partySubmit(raw) {
    if (!party || party.phase !== 'play') return;
    if (online && online.role === 'guest') {
      if (party.turn !== online.myId || !String(raw || '').trim() || !online.room) return;
      online.room.send({ type: 'answer', raw: String(raw).slice(0, 60) });
      return;
    }
    var pid = party.turn;
    partyAnswerAs(pid, raw, function (res, accepted, name) { showPartyAnswerFeedback(res, accepted, name); });
  }
  // Check an answer for player `pid` and apply it (local play, or the host on behalf of a guest).
  function partyAnswerAs(pid, raw, onResult) {
    var st = party, prompt = st.promptId;
    Bank.checkAnswer(prompt, raw, st.used).then(function (res) {
      if (!party || party.promptId !== prompt || party.phase !== 'play' || party.turn !== pid) return;
      var before = party;
      dispatchParty({ type: 'answer', playerId: pid, raw: raw, result: res, now: Date.now() });
      if (party === before) return;
      var accepted = !!(res.ok && party.turn !== pid) || !!(res.ok && party.phase !== 'play');
      if (accepted || !res.ok || party.lastReject) onResult(res, accepted, before.players[pid].name);
    });
  }
  function showPartyAnswerFeedback(res, accepted, name) {
    if (accepted) {
      sfx.good(res.tier);
      $('party-answer').value = '';
      $('party-answer').classList.remove('shake');
      feedback('party-feedback', '✅ ' + esc(name) + '：' + answerHTML(res.display) + ' ' + badgeHTML(res.tier, res.points, 'small') +
        (res.fuzzy ? ' <span class="rp-fuzzy">當你講 <span class="en">counted as</span> ' + esc(res.display) + '</span>' : ''), 'good');
    } else {
      feedback('party-feedback', rejectMsg(res.ok ? 'already' : res.reason), 'bad');
      shake('party-answer'); sfx.bad();
    }
  }
  function partyAcceptAnyway() {
    if (!party || !party.lastReject) return;
    if (online && online.role === 'guest') { if (online.room) online.room.send({ type: 'accept' }); return; }
    if (online && online.myId === party.turn) return; // online: someone else has to let it count
    var raw = party.lastReject.raw, qid = party.promptId, pid = party.turn;
    var before = party;
    dispatchParty({ type: 'acceptAnyway', playerId: online ? undefined : pid, now: Date.now() });
    if (party !== before) {
      addSuggestion(qid, raw);
      $('party-answer').value = '';
      $('party-answer').classList.remove('shake');
      feedback('party-feedback', '✋ 大家話算！<span class="en">House rule: counted</span> 「' + esc(raw) + '」 ' + badgeHTML('t2', 30, 'small'), 'good');
      sfx.good('t2');
    }
  }
  function heartsHTML(n) { var s = ''; for (var i = 0; i < n; i++) s += '❤️'; return s || '💀'; }
  function meterHTML(m) { var s = ''; for (var i = 0; i < 3; i++) s += '<i class="' + (i < m ? 'on' : '') + '"></i>'; return s; }

  // Rendering only READS the state (works for any device / any player view).
  function renderParty(state, myPlayerId) {
    if (!state) return;
    var q = state.promptId ? Bank.getQuestion(state.promptId) : null;
    var holder = state.players[state.turn];
    $('party-round').textContent = '第 ' + state.round + ' 題 Round ' + state.round;
    $('party-players').innerHTML = state.players.map(function (p) {
      var off = online && online.off && online.off.indexOf(p.id) >= 0;
      return '<li class="pp' + (p.id === state.turn && state.phase === 'play' ? ' turn' : '') + (p.out ? ' out' : '') + (off ? ' offline' : '') +
        (online && p.id === myPlayerId ? ' me' : '') + '" style="--pc:' + safeColor(p.color) + '">' +
        '<span class="pp-name">' + esc(p.name) + (off ? ' 📴' : '') + '</span><span class="pp-lives">' + heartsHTML(p.lives) + '</span>' +
        '<span class="pp-meter" title="冷門計 Rare meter">' + meterHTML(p.meter) + '</span>' +
        '<span class="pp-pts">' + p.points + '</span></li>';
    }).join('');
    var tb = $('turn-banner');
    tb.style.setProperty('--pc', holder ? safeColor(holder.color) : '#fff');
    $('turn-name').textContent = holder ? holder.name : '';
    var mine = !online || myPlayerId === state.turn;
    tb.classList.toggle('not-mine', !mine);
    $('turn-label').innerHTML = mine ? (online ? '輪到你！<span class="en">Your turn!</span>' : '輪到 <span class="en">Your turn</span>')
      : '輪到 <span class="en">Now answering</span>';
    if (online && mine && state.phase === 'play' && online.lastBuzz !== state.log.length && state.turn !== online.lastTurn) {
      try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) { /* ignore */ }
    }
    if (online) { online.lastTurn = state.phase === 'play' ? state.turn : null; online.lastBuzz = state.log.length; }
    if (q) {
      $('party-cat').innerHTML = catChip(q.cat);
      $('party-qzh').textContent = q.zh;
      $('party-qen').textContent = q.q;
      $('party-hint').textContent = q.hint || '';
      $('party-hint').hidden = !q.hint;
    }
    var canAnswer = state.phase === 'play' && myPlayerId === state.turn;
    var inp = $('party-answer');
    inp.disabled = !canAnswer;
    $('party-go').disabled = !canAnswer;
    var lr = state.lastReject;
    var acceptable = state.phase === 'play' && lr && lr.playerId === state.turn && lr.reason !== 'already';
    $('btn-accept').hidden = !(online ? (acceptable && myPlayerId !== state.turn) : (canAnswer && acceptable));
    if (lr && !$('btn-accept').hidden) $('accept-raw').textContent = '「' + lr.raw + '」';
    // answers said in this prompt
    var said = [];
    state.players.forEach(function (p) {
      p.answers.forEach(function (a) { if (a.promptId === state.promptId) said.push({ a: a, p: p }); });
    });
    $('party-used').innerHTML = said.map(function (x) {
      return '<li class="chip tier-' + x.a.tier + '" style="--pc:' + x.p.color + '"><i class="dot"></i>' + animalHTML(x.a.tier) + ' ' + esc(x.a.display) + (x.a.hand ? ' ✋' : '') + '</li>';
    }).join('');
    // pop overlay
    var ov = $('pop-overlay');
    if ((state.phase === 'popped' || state.phase === 'over') && state.popped) {
      var key = state.popped.at + ':' + state.popped.playerId;
      var victim = state.players[state.popped.playerId];
      $('pop-name').textContent = victim.name;
      $('pop-name').style.color = victim.color;
      $('pop-detail').innerHTML = victim.out ? '💀 出局！<span class="en">Out!</span>' : '−1 ❤️ <span class="en">life</span> · 剩 ' + heartsHTML(victim.lives);
      var nextP = state.phase === 'popped' ? state.players[nextAlive(state, state.popped.playerId)] : null;
      $('pop-next').innerHTML = state.phase === 'over' ? '🏆 睇結果 <span class="en">See results</span>' :
        '下一題 <span class="en">Next prompt</span> ▶ <small>' + esc(nextP.name) + ' 開始 starts</small>';
      if (popShownFor !== key) {
        popShownFor = key;
        ov.hidden = false;
        ov.classList.remove('boom'); void ov.offsetWidth; ov.classList.add('boom');
        if (!reduceMotion) { document.body.classList.remove('shake-screen'); void document.body.offsetWidth; document.body.classList.add('shake-screen'); }
        sfx.pop();
        setTimeout(function () { try { $('pop-next').focus(); } catch (e) { /* ignore */ } }, 300);
      }
    } else {
      ov.hidden = true;
    }
    if (canAnswer && ov.hidden && document.activeElement !== inp) focusInput('party-answer');
  }
  // Hidden fuse cue: pulse speed rises with elapsed time plus seeded random jitter (can't be timed exactly).
  function pulsePeriod(state, now) {
    var el = Math.max(0, now - state.fuseStart);
    var base = Math.max(300, 950 - el / 28);
    var bucket = Math.floor(el / 1300);
    var jitter = (hashStr(state.pulseSeed + ':' + bucket) % 360) - 180;
    return Math.max(230, Math.min(1150, base + jitter));
  }
  function startPulse() {
    cancelAnimationFrame(pulse.raf);
    pulse.last = performance.now();
    var fuse = $('fuse');
    var loop = function (t) {
      if (!party || current !== 'party') { pulse.raf = null; return; }
      var dt = t - pulse.last; pulse.last = t;
      if (party.phase === 'play') {
        var period = pulsePeriod(party, partyNow());
        pulse.phase += dt / period;
        var cyc = Math.floor(pulse.phase);
        if (cyc !== pulse.lastCycle) { pulse.lastCycle = cyc; sfx.tick(); }
        var x = pulse.phase - cyc;
        var amp = reduceMotion ? 0.04 : 0.16;
        var sc = 1 + amp * Math.pow(Math.max(0, Math.sin(x * Math.PI)), 3);
        fuse.style.transform = 'scale(' + sc.toFixed(3) + ')';
        fuse.style.setProperty('--glow', (0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(x * Math.PI)), 3)).toFixed(2));
      } else {
        fuse.style.transform = 'scale(1)';
      }
      pulse.raf = requestAnimationFrame(loop);
    };
    pulse.raf = requestAnimationFrame(loop);
  }
  function onPopNext() {
    if (!party) return;
    if (party.phase === 'over') return showPartyOver();
    $('party-feedback').innerHTML = '';
    if (online && online.role === 'guest') { if (online.room) online.room.send({ type: 'next' }); return; }
    dispatchParty({ type: 'nextPrompt', now: Date.now() });
  }
  function showPartyOver() {
    clearInterval(partyTimer);
    var s = party;
    var sorted = s.players.slice().sort(function (a, b) {
      if (a.id === s.winner) return -1; if (b.id === s.winner) return 1;
      return (b.lives - a.lives) || (b.points - a.points);
    });
    var w = s.winner != null ? s.players[s.winner] : null;
    $('party-over').innerHTML =
      '<header class="res-head"><div class="res-title">🧨 派對完場 <span class="en">Party over</span></div>' +
      (w ? '<div class="winner" style="--pc:' + w.color + '">👑 <b>' + esc(w.name) + '</b><br>冷門王！<span class="en">is the Lang Mun Wong!</span></div>' : '') +
      '</header><table class="scoreboard"><thead><tr><th>玩家 <span class="en">Player</span></th><th>❤️</th><th>分 <span class="en">Pts</span></th><th>冷門 <span class="en">Rare</span></th><th>✋</th></tr></thead><tbody>' +
      sorted.map(function (p) {
        return '<tr style="--pc:' + p.color + '"><td><i class="dot"></i>' + esc(p.name) + (p.out ? ' 💀' : '') + '</td><td>' + p.lives + '</td><td>' + p.points + '</td><td>' + p.rare + '</td><td>' + p.hands + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<div class="po-answers">' + sorted.map(function (p) {
        return '<div class="po-player" style="--pc:' + p.color + '"><b>' + esc(p.name) + '</b> ' + (p.answers.length ? p.answers.map(function (a) {
          return '<span class="chip tier-' + a.tier + '">' + animalHTML(a.tier) + ' ' + esc(a.display) + (a.hand ? ' ✋' : '') + '</span>';
        }).join(' ') : '<span class="en">—</span>') + '</div>';
      }).join('') + '</div>' +
      '<div class="res-actions"><button class="btn primary" id="po-again" type="button">🔁 再玩 <span class="en">Play again</span></button>' +
      '<button class="btn needs-sugg" id="po-sugg" type="button" hidden>✋ 複製建議 <span class="en">Copy suggestions</span> (<span class="sugg-count">0</span>)</button>' +
      '<button class="btn ghost" id="po-home" type="button">🏠 主頁 <span class="en">Home</span></button></div>';
    refreshSuggestCount();
    if (online && online.role === 'guest') {
      var again = $('po-again');
      if (again) again.outerHTML = '<p class="setup-desc po-wait">等主持再開一局… <span class="en">Waiting for the host to start another round…</span></p>';
    }
    showScreen('party-over');
  }
  function onPartyOverClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'po-again') {
      var now = Date.now();
      party = partyReduce(party, { type: 'restart', now: now });
      party = partyReduce(party, { type: 'start', now: now });
      popShownFor = null;
      $('party-feedback').innerHTML = '';
      showScreen('party');
      renderParty(party, myPartyId());
      onlineBroadcast();
      clearInterval(partyTimer);
      partyTimer = setInterval(function () { dispatchParty({ type: 'tick', now: Date.now() }); }, 100);
      startPulse();
    } else if (b.id === 'po-sugg') copyText(suggestionsText(), '已複製建議 Suggestions copied!');
    else if (b.id === 'po-home') goHome();
  }

  /* ---------- online party (host's phone runs the game; see ../shared/online.js) ---------- */
  var online = null; // { role:'host'|'guest', room, name, phase:'lobby'|'game', lobby:[{cid,name}], ids:{cid→playerId}, off:[playerId], myId }
  var MAX_ONLINE = PLAYER_COLORS.length; // host + 9 guests
  var onlineAutoNext = null;
  function safeColor(c) { return /^#[0-9a-f]{3,8}$/i.test(String(c)) ? c : '#ffffff'; }
  function partyNow() { return online && online.role === 'guest' && online.room ? online.room.serverNow() : Date.now(); }
  function cleanName(n) { return String(n == null ? '' : n).replace(/\s+/g, ' ').trim().slice(0, 14); }

  function openOnline(role, code) {
    if (!root.OnlineRoom) { toast('網上模式載入唔到 Online mode failed to load'); return; }
    if (online) leaveOnline();
    $('screen-online').setAttribute('data-role', role);
    $('ol-form').hidden = false;
    $('ol-room').hidden = true;
    $('ol-status').textContent = '';
    $('ol-name').value = store.get('onlineName', '') || cleanName(partyNames[0] || '');
    $('ol-code-row').hidden = role !== 'join';
    $('ol-code-in').value = code || '';
    $('ol-go').innerHTML = role === 'host' ? '📡 開房 <span class="en">Create room</span>' : '🔑 入房 <span class="en">Join room</span>';
    $('ol-go').disabled = false;
    showScreen('online');
    setTimeout(function () { focusInput(role === 'join' && !code ? 'ol-code-in' : 'ol-name'); }, 60);
  }

  function onOnlineClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'ol-back') { if (online && online.phase === 'game') return; goHome(); }
    else if (b.id === 'ol-go') onlineGo();
    else if (b.id === 'ol-share') onlineShare();
    else if (b.id === 'ol-start') onlineStart();
  }

  function onlineStatus(msg, bad) {
    var el = $('ol-status');
    el.textContent = msg || '';
    el.classList.toggle('bad', !!bad);
  }

  function onlineGo() {
    if ($('ol-go').disabled) return;
    var role = $('screen-online').getAttribute('data-role');
    var name = cleanName($('ol-name').value);
    if (!name) { onlineStatus('請輸入你個名 Enter your name', true); focusInput('ol-name'); return; }
    store.set('onlineName', name);
    $('ol-go').disabled = true;
    if (role === 'host') {
      onlineStatus('開緊房… Creating room…');
      online = { role: 'host', room: null, name: name, phase: 'lobby', lobby: [], ids: {}, off: [], myId: 0 };
      var me = online;
      root.OnlineRoom.host({
        game: 'lengmun',
        onJoin: hostOnJoin, onLeave: hostOnLeave, onAction: hostOnAction,
        onError: function (err) { onlineStatus(err.message || String(err), true); }
      }).then(function (room) {
        if (online !== me) { room.close(); return; }
        online.room = room;
        showLobby();
      }).catch(function (err) {
        if (online === me) online = null;
        $('ol-go').disabled = false;
        onlineStatus((err && err.message) || '開唔到房 Could not create a room', true);
      });
    } else {
      var code = root.OnlineRoom.normaliseCode($('ol-code-in').value);
      if (code.length !== 4) { $('ol-go').disabled = false; onlineStatus('房號係 4 個英文字母 Room codes are 4 letters', true); focusInput('ol-code-in'); return; }
      onlineStatus('連接緊… Connecting…');
      online = { role: 'guest', room: null, name: name, phase: 'lobby', lobby: [], ids: {}, off: [], myId: null, code: code };
      var meG = online;
      root.OnlineRoom.join({
        game: 'lengmun', code: code, name: name,
        onState: function (payload) { if (online === meG) guestOnState(payload); },
        onMessage: function (msg) { if (online === meG) guestOnMessage(msg); },
        onReject: function (reason) {
          if (online !== meG) return;
          var r = online.room; online = null; if (r) r.close();
          openOnline('join', code);
          onlineStatus(reason || '入唔到 Could not join', true);
        },
        onClosed: function () {
          if (online !== meG) return;
          online = null;
          toast('主持已經閂咗房 The host closed the room');
          goHome();
        },
        onError: function (err) { if (online === meG) onlineStatus(err.message || String(err), true); }
      }).then(function (room) {
        if (online !== meG) { room.close(); return; }
        online.room = room;
        showLobby();
      }).catch(function (err) {
        if (online === meG) online = null;
        $('ol-go').disabled = false;
        onlineStatus((err && err.message) || '入唔到房 Could not join', true);
      });
    }
  }

  function showLobby() {
    $('ol-form').hidden = true;
    $('ol-room').hidden = false;
    $('ol-code').textContent = online.role === 'host' ? online.room.code : online.code;
    $('ol-start').hidden = online.role !== 'host';
    $('ol-wait').hidden = online.role === 'host';
    $('ol-share').hidden = false;
    onlineStatus(online.role === 'host' ? '叫朋友打房號或者開條連結 Friends join with the code or the link' : '已經入咗房 You\'re in!');
    renderLobby();
    if (online.role === 'host') onlineBroadcast();
  }

  function lobbyMembers() {
    if (!online) return [];
    if (online.role === 'host') return [{ name: online.name, host: true }].concat(online.lobby.map(function (m) { return { name: m.name }; }));
    return online.lobby || [];
  }

  function renderLobby() {
    if (!online) return;
    var members = lobbyMembers();
    $('ol-count').textContent = '(' + members.length + '/' + MAX_ONLINE + ')';
    $('ol-players').innerHTML = members.map(function (m, i) {
      return '<li style="--pc:' + PLAYER_COLORS[i % PLAYER_COLORS.length] + '"><i class="dot"></i>' + esc(m.name) +
        (m.host ? ' <span class="ol-host">👑 主持 <span class="en">host</span></span>' : '') +
        (online.role === 'guest' && m.name === online.name ? ' <span class="ol-you">(你 you)</span>' : '') + '</li>';
    }).join('');
    if (online.role === 'host') {
      $('ol-start').disabled = members.length < 2;
      $('ol-start').innerHTML = members.length < 2 ? '等緊朋友… <span class="en">Waiting for friends…</span>' : '🧨 開始 <span class="en">Start</span> (' + members.length + ')';
    }
  }

  function onlineShare() {
    if (!online || !online.room) return;
    var link = online.role === 'host' ? online.room.link : root.OnlineRoom.joinLink(online.code, root.OnlineRoom.defaultTransport());
    var text = '嚟玩冷門王！房號 Room code: ' + $('ol-code').textContent;
    if (navigator.share) {
      navigator.share({ title: '冷門王 Lang Mun Wong', text: text, url: link }).catch(function () { /* cancelled */ });
    } else {
      copyText(text + '\n' + link, '已複製連結 Link copied!');
    }
  }

  // ---- host side ----
  function hostOnJoin(cid, name, rejoin) {
    if (!online || online.role !== 'host') return { reject: '房已經閂咗 Room closed' };
    if (online.phase === 'game') {
      if (online.ids[cid] != null) {
        var pid = online.ids[cid];
        online.off = online.off.filter(function (x) { return x !== pid; });
        setTimeout(function () { if (party) renderParty(party, myPartyId()); onlineBroadcast(); }, 0);
        return { playerId: pid };
      }
      return { reject: '遊戲已經開始咗 The game has already started' };
    }
    name = cleanName(name) || '玩家';
    var existing = online.lobby.filter(function (m) { return m.cid === cid; })[0];
    if (existing) existing.name = uniqueLobbyName(name, cid);
    else {
      if (online.lobby.length + 1 >= MAX_ONLINE) return { reject: '房滿咗 The room is full' };
      online.lobby.push({ cid: cid, name: uniqueLobbyName(name, cid) });
    }
    setTimeout(function () { renderLobby(); onlineBroadcast(); }, 0);
    return { playerId: cid };
  }
  function uniqueLobbyName(name, cid) {
    var taken = [online.name].concat(online.lobby.filter(function (m) { return m.cid !== cid; }).map(function (m) { return m.name; }));
    var n = name, k = 2;
    while (taken.indexOf(n) >= 0) n = name.slice(0, 12) + ' ' + (k++);
    return n;
  }
  function hostOnLeave(cid) {
    if (!online || online.role !== 'host') return;
    if (online.phase === 'lobby') {
      online.lobby = online.lobby.filter(function (m) { return m.cid !== cid; });
      renderLobby(); onlineBroadcast();
    } else if (online.ids[cid] != null) {
      var pid = online.ids[cid];
      if (online.off.indexOf(pid) < 0) online.off.push(pid);
      if (party) renderParty(party, myPartyId());
      onlineBroadcast();
    }
  }
  function hostOnAction(cid, a) {
    if (!online || online.role !== 'host' || !party || !a || typeof a !== 'object') return;
    var pid = online.ids[cid];
    if (pid == null) return;
    if (a.type === 'answer') {
      if (party.phase !== 'play' || party.turn !== pid) return;
      partyAnswerAs(pid, String(a.raw || '').slice(0, 60), function (res, accepted) {
        if (online && online.room) online.room.sendTo(cid, { t: 'fb', res: res, accepted: accepted });
      });
    } else if (a.type === 'accept') {
      if (party.phase !== 'play' || !party.lastReject || pid === party.turn) return;
      var raw = party.lastReject.raw, qid = party.promptId, before = party;
      dispatchParty({ type: 'acceptAnyway', now: Date.now() });
      if (party !== before) addSuggestion(qid, raw);
    } else if (a.type === 'next') {
      if (party.phase === 'popped') { $('party-feedback').innerHTML = ''; dispatchParty({ type: 'nextPrompt', now: Date.now() }); }
    }
  }
  function scheduleAutoNext() {
    clearTimeout(onlineAutoNext);
    var key = party && party.popped ? party.popped.at : null;
    onlineAutoNext = setTimeout(function () {
      if (online && online.role === 'host' && party && party.phase === 'popped' && party.popped && party.popped.at === key) {
        $('party-feedback').innerHTML = '';
        dispatchParty({ type: 'nextPrompt', now: Date.now() });
      }
    }, 5000);
  }
  function onlineStart() {
    if (!online || online.role !== 'host') return;
    var members = [{ cid: '__host__', name: online.name }].concat(online.lobby);
    if (members.length < 2) { toast('最少 2 個人 Need at least 2 players'); return; }
    var pool = partyPool();
    if (!pool.length) { toast('揀最少一類 Pick at least one category'); return; }
    online.ids = {};
    members.forEach(function (m, i) { online.ids[m.cid] = i; });
    online.myId = 0; online.off = []; online.phase = 'game';
    var now = Date.now();
    party = partyCreate({ names: members.map(function (m) { return m.name; }), lives: partyLives, pool: pool, seed: (Math.random() * 4294967296) >>> 0, now: now });
    party = partyReduce(party, { type: 'start', now: now });
    popShownFor = null;
    $('party-feedback').innerHTML = '';
    showScreen('party');
    renderParty(party, 0);
    clearInterval(partyTimer);
    partyTimer = setInterval(function () { dispatchParty({ type: 'tick', now: Date.now() }); }, 100);
    startPulse();
    onlineBroadcast();
  }
  function onlineBroadcast() {
    if (!online || online.role !== 'host' || !online.room) return;
    if (online.phase === 'lobby') online.room.broadcast({ kind: 'lobby', players: lobbyMembers() });
    else if (party) online.room.broadcast({ kind: 'game', party: party, ids: online.ids, off: online.off });
  }

  // ---- guest side ----
  function guestOnState(payload) {
    if (!payload || typeof payload !== 'object') return;
    if (!online.room) { setTimeout(function () { if (online && online.role === 'guest') guestOnState(payload); }, 40); return; }
    if (payload.kind === 'lobby') {
      online.phase = 'lobby';
      online.lobby = Array.isArray(payload.players) ? payload.players.slice(0, MAX_ONLINE) : [];
      if (current !== 'online') { party = null; showScreen('online'); $('ol-form').hidden = true; $('ol-room').hidden = false; }
      renderLobby();
      return;
    }
    if (payload.kind !== 'game' || !payload.party || !Array.isArray(payload.party.players)) return;
    online.phase = 'game';
    online.ids = payload.ids || {};
    online.off = Array.isArray(payload.off) ? payload.off : [];
    var myId = online.ids[online.room.clientId];
    online.myId = typeof myId === 'number' ? myId : -1; // -1 = watching only
    var prev = party;
    party = payload.party;
    mode = 'party';
    if (current !== 'party' && !(current === 'party-over' && party.phase === 'over')) {
      popShownFor = null;
      $('party-feedback').innerHTML = '';
      showScreen('party');
      startPulse();
    }
    if (prev && prev.round !== party.round) $('party-feedback').innerHTML = '';
    renderParty(party, online.myId);
  }
  function guestOnMessage(msg) {
    if (msg && msg.t === 'fb' && msg.res && party) showPartyAnswerFeedback(msg.res, !!msg.accepted, (party.players[online.myId] || {}).name || '');
  }

  function leaveOnline() {
    var o = online;
    online = null;
    clearTimeout(onlineAutoNext);
    if (o && o.room) { try { o.room.close(); } catch (e) { /* ignore */ } }
    try {
      if (root.history && root.history.replaceState && /[?&]room=/.test(root.location.search)) {
        var u = new URL(root.location.href); u.searchParams.delete('room'); u.searchParams.delete('net');
        root.history.replaceState(null, '', u.toString());
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------- home / settings ---------- */
  function streakNow() {
    var st = store.get('streak', { last: null, count: 0 });
    var today = localDateStr();
    if (st.last === today || st.last === addDays(today, -1)) return st.count;
    return 0;
  }
  function renderHome() {
    var today = localDateStr();
    var best = store.get('best', {});
    $('stat-streak').innerHTML = '🔥 <b>' + streakNow() + '</b> 日連續 <span class="en">day streak</span>';
    $('stat-best').innerHTML = '🏆 最高 <span class="en">Best</span> <b>' + (best.today || 0) + '</b>' +
      (best.blitz ? ' · ⚡ <b>' + best.blitz + '</b>' : '');
    var j = dailyJourney(today);
    $('today-date').textContent = today;
    $('today-journey').innerHTML = j.icon + ' <b>' + esc(j.zh) + '</b> <span class="en">' + esc(j.en) + '</span> · ' +
      esc(j.stops[0].zh) + ' → ' + esc(j.stops[j.stops.length - 1].zh);
    $('today-cats').innerHTML = Bank.getCategories().map(function (c) { return '<span>' + c.icon + ' ' + esc(c.zh) + '</span>'; }).join('');
    var d = store.get('daily', null);
    var done = d && d.date === today;
    $('today-done').hidden = !done;
    if (done) $('today-done').innerHTML = '✅ 今日已完成 <span class="en">Done today</span>: <b>' + d.points + '</b> 分 · ' + esc(d.tiles) +
      ' <button class="btn-tiny" id="btn-today-share" type="button">📋 分享 <span class="en">Share</span></button>';
    $('btn-today').innerHTML = done ? '🔁 再玩今日 <span class="en">Replay today</span>' : '▶ 開始 <span class="en">Start</span>';
    var legend = TIER_ORDER.map(function (t) { return '<li>' + badgeHTML(t, TIER_INFO[t].pts) + ' <span class="lg-animal">' + TIER_INFO[t].azh + ' <span class="en">' + TIER_INFO[t].aen + '</span></span></li>'; }).join('');
    $('tier-legend').innerHTML = legend;
    refreshSuggestCount();
  }
  function goHome() {
    if (online) leaveOnline();
    Timer.stop();
    clearTimeout(autoNext);
    clearInterval(blitzTick);
    clearInterval(partyTimer);
    solo = null; blitz = null; party = null; mode = null;
    document.body.classList.remove('mode-blitz');
    renderHome();
    showScreen('home');
  }
  function openSettings() {
    Array.prototype.forEach.call(document.querySelectorAll('input[name="timer"]'), function (r) { r.checked = (+r.value === settings.timer); });
    $('set-sound').checked = !!settings.sound;
    refreshSuggestCount();
    $('settings').hidden = false;
    $('settings-close').focus();
  }
  function closeSettings() { $('settings').hidden = true; }

  function confirmQuit() {
    if (current === 'play' && mode === 'solo' && solo && solo.idx < solo.qids.length) {
      if (!root.confirm('放棄呢局？Quit this run?')) return;
    }
    if (current === 'play' && mode === 'blitz' && blitz && blitz.phase === 'play') {
      dispatchBlitz({ type: 'finish' });
      return;
    }
    if (current === 'party' && party && party.phase !== 'over') {
      if (!root.confirm('結束派對？End the party?')) return;
    }
    goHome();
  }

  /* ---------- input handling (IME-safe Enter) ---------- */
  var composing = false, lastCompEnd = 0;
  function bindAnswerInput(inputId, goId, submit) {
    var inp = $(inputId);
    inp.addEventListener('compositionstart', function () { composing = true; });
    inp.addEventListener('compositionend', function () { composing = false; lastCompEnd = Date.now(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      if (e.isComposing || composing || e.keyCode === 229 || Date.now() - lastCompEnd < 60) return;
      e.preventDefault();
      submit(inp.value);
    });
    $(goId).addEventListener('click', function () { submit(inp.value); focusInput(inputId); });
    inp.addEventListener('focus', function () {
      setTimeout(function () { try { inp.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' }); } catch (e) { /* ignore */ } }, 250);
    });
  }

  function init() {
    journeyView = new JourneyView($('journey'));
    bindAnswerInput('answer', 'btn-go', function (v) {
      // Enter on a locked prompt = next (ignored for a moment so a double-Enter doesn't skip the result)
      if (mode === 'solo') { if (solo && solo.locked) { if (Date.now() - solo.lockedAt > 600) soloNext(); } else soloSubmit(v); }
      else if (mode === 'blitz') blitzSubmit(v);
    });
    bindAnswerInput('party-answer', 'party-go', partySubmit);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('settings').hidden) closeSettings();
      if (e.key === 'Enter' && current === 'play' && mode === 'solo' && solo && solo.locked && Date.now() - solo.lockedAt > 600 &&
          document.activeElement !== $('answer') &&
          !(document.activeElement && document.activeElement.tagName === 'BUTTON')) soloNext();
    });

    $('btn-today').addEventListener('click', function () { startSolo('today'); });
    $('today-done').addEventListener('click', function (e) {
      if (e.target.closest('#btn-today-share')) {
        var d = store.get('daily', null);
        if (d) copyText('👑 冷門王 Lang Mun Wong · ' + d.date + '\n' + d.points + '分 pts · ' + d.journey + (d.timed === false ? ' · 無計時 no timer' : '') + '\n' + d.tiles + shareURL(), '已複製結果 Result copied!');
      }
    });
    $('btn-random').addEventListener('click', function () { openSetup('random'); });
    $('btn-blitz').addEventListener('click', function () { openSetup('blitz'); });
    $('btn-party').addEventListener('click', openPartySetup);
    $('btn-settings').addEventListener('click', openSettings);
    $('btn-howto').addEventListener('click', function () { var d = $('howto'); d.open = true; d.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); });
    $('settings-close').addEventListener('click', closeSettings);
    $('settings').addEventListener('click', function (e) { if (e.target === $('settings')) closeSettings(); });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="timer"]'), function (r) {
      r.addEventListener('change', function () { settings.timer = +r.value; saveSettings(); });
    });
    $('set-sound').addEventListener('change', function () { settings.sound = $('set-sound').checked; saveSettings(); if (settings.sound) sfx.good('t2'); });
    $('set-copy-sugg').addEventListener('click', function () { copyText(suggestionsText(), '已複製建議 Suggestions copied!'); });
    $('set-clear-sugg').addEventListener('click', function () {
      if (root.confirm('清除所有建議？Clear all saved suggestions?')) { store.set('suggestions', []); refreshSuggestCount(); }
    });

    $('play-quit').addEventListener('click', confirmQuit);
    $('btn-pass').addEventListener('click', soloPass);
    $('btn-next').addEventListener('click', soloNext);
    $('btn-finish').addEventListener('click', function () { if (blitz && blitz.phase === 'play') dispatchBlitz({ type: 'finish' }); });
    $('results').addEventListener('click', onResultsClick);
    $('screen-setup').addEventListener('click', onSetupClick);
    $('screen-party-setup').addEventListener('click', onPartySetupClick);
    $('screen-party-setup').addEventListener('input', onPartySetupInput);
    $('party-quit').addEventListener('click', confirmQuit);
    $('btn-accept').addEventListener('click', partyAcceptAnyway);
    $('pop-next').addEventListener('click', onPopNext);
    $('party-over').addEventListener('click', onPartyOverClick);
    $('screen-online').addEventListener('click', onOnlineClick);
    $('ol-code-in').addEventListener('input', function (e) { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); });
    ['ol-name', 'ol-code-in'].forEach(function (id) {
      $(id).addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); onlineGo(); } });
    });

    renderHome();
    showScreen('home');
    setTimeout(loadOpenCC, 50);
    var invite = root.OnlineRoom && root.OnlineRoom.fromUrl();
    if (invite) openOnline('join', invite.code);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
