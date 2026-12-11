/* Zebra 🦓 — a rare-answer trivia game for medical students (Krillion / Boreen style).
 * Plain browser JavaScript: no build step, no dependencies, works from file:// and GitHub Pages.
 *
 * This file has four sections:
 *   1. ENGINE   normalisation, parsing, matching, seeded RNG, daily picks       (pure, node-testable)
 *   2. ANSWERS  createAnswerAPI(): the ONLY code that reads the t1–t4 answer strings.
 *               checkAnswer / getAnswerList are async so they can later move to a server or hashed data.
 *   3. PARTY    JSON-serialisable party state + partyReduce(state, action)    (pure, node-testable)
 *   4. UI       everything that touches the DOM (skipped under node)
 *
 * Under node, require('./game.js') returns the engine object (see the exports at the end of section 3).
 */
(function (root) {
  'use strict';

  /* ======================================================================
   * 1. ENGINE
   * ==================================================================== */

  var TIERS = {
    t1:  { id: 't1',  name: 'Horse',    icon: '🐴', pts: 10,  sq: '🟫' },
    t2:  { id: 't2',  name: 'Textbook', icon: '📖', pts: 30,  sq: '🟨' },
    t3:  { id: 't3',  name: 'Rare',     icon: '🦒', pts: 60,  sq: '🟩' },
    t4:  { id: 't4',  name: 'Zebra',    icon: '🦓', pts: 85,  sq: '🟪' },
    gem: { id: 'gem', name: 'Unicorn',  icon: '🦄', pts: 100, sq: '🟦' }
  };
  var TIER_IDS = ['t1', 't2', 't3', 't4'];
  var LIST_ORDER = ['t1', 't2', 't3', 't4', 'gem']; // commonest → rarest, gem last
  var MISS_SQ = '⬜';

  var GREEK = {
    'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'epsilon', 'ζ': 'zeta', 'η': 'eta',
    'θ': 'theta', 'ι': 'iota', 'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'ξ': 'xi', 'ο': 'o',
    'π': 'pi', 'ρ': 'rho', 'σ': 'sigma', 'ς': 'sigma', 'τ': 'tau', 'υ': 'upsilon', 'φ': 'phi',
    'χ': 'chi', 'ψ': 'psi', 'ω': 'omega'
  };
  var LIGATURES = { 'æ': 'ae', 'œ': 'oe', 'ß': 'ss', 'ø': 'o', 'đ': 'd', 'ð': 'd', 'þ': 'th', 'ł': 'l', 'ı': 'i' };
  var SPECIAL_RE = /[æœßøđðþłıα-ω]/g;
  var CJK_RE = /[぀-ヿ㐀-䶿一-鿿豈-﫿가-힯]/;
  var NON_ALNUM_RE = (function () {
    try { return new RegExp('[^\\p{L}\\p{N}]+', 'gu'); }
    catch (e) { return /[^0-9a-zÀ-ɏͰ-ϿЀ-ӿ぀-ヿ㐀-䶿一-鿿豈-﫿가-힯]+/g; }
  })();

  /* Lower-case, accent-free, words separated by single spaces (apostrophes kept for the possessive rule). */
  function clean(s) {
    s = String(s == null ? '' : s);
    if (s.normalize) s = s.normalize('NFKC');
    s = s.toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
    s = s.replace(SPECIAL_RE, function (c) { return LIGATURES[c] || GREEK[c] || c; });
    s = s.replace(/&/g, ' and ');
    s = s.replace(/[‘’ʼ`´]/g, "'");
    s = s.replace(/[\-‐-―_\/\\.,:;()\[\]{}+*"!?]/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  function stripPossessive(s) { return s.replace(/([a-z0-9])'s(?=\s|$)/g, '$1'); }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  var stripCache = Object.create(null);
  function prepStrip(strip) {
    var cacheKey = strip.join('\u0001');
    if (stripCache[cacheKey]) return stripCache[cacheKey];
    var terms = strip.map(function (t) { return stripPossessive(clean(t)); })
      .filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; }) // longest first: "cranial nerve" before "nerve"
      .map(function (t) {
        return CJK_RE.test(t)
          ? { cjk: true, text: t }
          : { cjk: false, re: new RegExp('(^|\\s)' + escapeRe(t) + '(?=\\s|$)', 'g') };
      });
    stripCache[cacheKey] = terms;
    return terms;
  }

  /* Spec step 1: NFKC → lowercase → strip diacritics → & → and → drop leading "the " → strip list
   * → keep only letters/digits/CJK. (Also: Greek letters spelt out, possessive 's dropped.) */
  function normalize(s, strip) {
    s = clean(s);
    s = s.replace(/^the /, '');
    s = stripPossessive(s);
    if (strip && strip.length) {
      var terms = prepStrip(strip);
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i];
        s = t.cjk ? s.split(t.text).join(' ') : s.replace(t.re, '$1');
      }
    }
    return s.replace(NON_ALNUM_RE, '');
  }

  function chars(s) { return Array.from ? Array.from(s) : s.split(''); }
  function digitsOf(s) { return s.replace(/[^0-9]/g, ''); }
  /* Typos forgiven, by length of what was typed: ≤4 → 0, 5–7 → 1, 8–11 → 2, 12+ → 3. */
  function allowedEdits(len) { return len <= 4 ? 0 : (len <= 7 ? 1 : (len <= 11 ? 2 : 3)); }
  /* "Sound-alike" key for spelling-by-ear: silent first letter of ps/pt/pn/mn/gn/kn, ph→f, ae/oe→e, y→i,
   * ck→k, then doubled letters merged. psoas→soas, oesophagus→esofagus, coccyx→cocix, illeum→ileum. */
  function soundKey(k) {
    return String(k)
      .replace(/^(ps|pt|pn|mn|gn|kn)/, function (m) { return m.charAt(1); })
      .replace(/ph/g, 'f').replace(/ae/g, 'e').replace(/oe/g, 'e').replace(/y/g, 'i').replace(/ck/g, 'k')
      .replace(/(.)\1+/g, '$1');
  }

  /* Damerau-Levenshtein (optimal string alignment) with an early exit above `max`. */
  function dlDistance(a, b, max) {
    if (typeof a === 'string') a = chars(a);
    if (typeof b === 'string') b = chars(b);
    if (max == null) max = Infinity;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    var prev2 = null, prev = new Array(lb + 1), cur, i, j;
    for (j = 0; j <= lb; j++) prev[j] = j;
    for (i = 1; i <= la; i++) {
      cur = new Array(lb + 1);
      cur[0] = i;
      var rowMin = i;
      for (j = 1; j <= lb; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        var v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
        cur[j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      prev2 = prev; prev = cur;
    }
    return prev[lb];
  }

  /* "a|b; c|d" → [["a","b"],["c","d"]] */
  function parseTier(str) {
    if (!str) return [];
    return String(str).split(';').map(function (ans) {
      return ans.split('|').map(function (x) { return x.trim(); }).filter(Boolean);
    }).filter(function (a) { return a.length > 0; });
  }

  /* Turns one data.js question into lookup tables. Records problems in `issues` (used by the validator). */
  function prepareQuestion(q) {
    var strip = q.strip || [];
    var answers = [];
    var issues = [];
    TIER_IDS.forEach(function (tid) {
      parseTier(q[tid]).forEach(function (aliases) {
        var a = { idx: answers.length, display: aliases[0], aliases: aliases, tier: tid, baseTier: tid, keys: [] };
        aliases.forEach(function (al) {
          var k = normalize(al, strip);
          if (!k) { issues.push({ type: 'empty-key', alias: al, answer: a.display }); return; }
          if (a.keys.indexOf(k) === -1) a.keys.push(k);
        });
        answers.push(a);
      });
    });
    var gem = null;
    if (q.gem) {
      var gk = normalize(q.gem, strip);
      for (var i = 0; i < answers.length; i++) {
        if (answers[i].keys.indexOf(gk) !== -1) { gem = answers[i]; break; }
      }
      if (gem) gem.tier = 'gem';
      else issues.push({ type: 'gem-missing', gem: q.gem });
    }
    var keyMap = Object.create(null), keyList = [];
    answers.forEach(function (a) {
      a.keys.forEach(function (k) {
        if (k in keyMap) {
          if (keyMap[k] !== a.idx) issues.push({ type: 'collision', key: k, a: answers[keyMap[k]].display, b: a.display });
          return;
        }
        keyMap[k] = a.idx;
        var cs = chars(k), sk = chars(soundKey(k));
        keyList.push({ k: k, idx: a.idx, chars: cs, len: cs.length, first: cs[0], digits: digitsOf(k), cjk: CJK_RE.test(k),
          sChars: sk, sLen: sk.length, sFirst: sk[0] });
      });
    });
    return { id: q.id, strip: strip, answers: answers, keyMap: keyMap, keyList: keyList, gem: gem, issues: issues };
  }

  function pluralCandidates(k) {
    var out = [];
    if (k.length > 1 && /s$/.test(k)) out.push(k.slice(0, -1));
    if (k.length > 2 && /es$/.test(k)) out.push(k.slice(0, -2));
    if (k.length > 3 && /ies$/.test(k)) out.push(k.slice(0, -3) + 'y');   // arteries → artery
    if (k.length > 3 && /ae$/.test(k)) out.push(k.slice(0, -1));          // vertebrae → vertebra
    if (k.length > 3 && /i$/.test(k)) out.push(k.slice(0, -1) + 'us');    // bronchi → bronchus
    return out;
  }

  function fuzzyMatch(k, prep) {
    var ka = chars(k), L = ka.length, allowed = allowedEdits(L);
    var ska = chars(soundKey(k)), sL = ska.length;
    // Too short for typos: only an exact sound-alike match (e.g. "soas" for psoas) can count.
    if (!allowed && sL < 4) return null;
    var first = ka[0], sFirst = ska[0], dg = digitsOf(k), best = allowed + 1, ids = [];
    for (var i = 0; i < prep.keyList.length; i++) {
      var e = prep.keyList[i];
      if (e.cjk || e.digits !== dg) continue;
      if (e.first !== first && e.sFirst !== sFirst) continue;                 // must start with the same letter or sound
      if (Math.abs(e.len - L) > 3 && Math.abs(e.sLen - sL) > 3) continue;
      var lim = Math.min(best, allowed);
      var d = dlDistance(ka, e.chars, lim);
      if (d > 0) { var d2 = dlDistance(ska, e.sChars, lim); if (d2 < d) d = d2; }  // as typed, or as it sounds
      if (d > allowed) continue;
      if (d < best) { best = d; ids = [e.idx]; }
      else if (d === best && ids.indexOf(e.idx) === -1) ids.push(e.idx);
    }
    if (best > allowed) return null;
    if (ids.length === 1) return { status: 'fuzzy', answer: prep.answers[ids[0]], distance: best };
    return { status: 'ambiguous', options: ids.map(function (x) { return prep.answers[x].display; }), distance: best };
  }

  /* status: exact | plural | fuzzy | ambiguous | none | empty */
  function match(input, prep) {
    var k = normalize(input, prep.strip);
    if (!k) return { status: 'empty', key: k };
    if (k in prep.keyMap) return { status: 'exact', answer: prep.answers[prep.keyMap[k]], key: k };
    if (!CJK_RE.test(k)) {
      var cands = pluralCandidates(k);
      for (var i = 0; i < cands.length; i++) {
        if (cands[i] in prep.keyMap) return { status: 'plural', answer: prep.answers[prep.keyMap[cands[i]]], key: k };
      }
      var f = fuzzyMatch(k, prep);
      if (f) { f.key = k; return f; }
    }
    return { status: 'none', key: k };
  }

  /* ---------- seeded randomness ---------- */
  function hashString(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ((h2 >>> 0) ^ (h1 >>> 0)) >>> 0;
  }
  function mulberry(a) {
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function makeRng(seed) {
    var a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; return mulberry(a); };
  }
  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- dates & daily picks ---------- */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dateKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseKey(key) { var p = String(key).split('-'); return [+p[0], +p[1] - 1, +p[2]]; }
  function dayNumber(key) { var p = parseKey(key); return Math.round(Date.UTC(p[0], p[1], p[2]) / 86400000); }
  function addDays(key, n) {
    var p = parseKey(key), d = new Date(Date.UTC(p[0], p[1], p[2] + n));
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  }

  /* Each category walks through its prompts in a seeded order; one full cycle per N days (N = prompts
   * in that category), so a prompt never repeats on consecutive days and everyone gets the same one. */
  function cycleOrder(ids, catId, cycle) {
    var base = ids.slice().sort();
    var order = shuffle(base, makeRng(hashString('zebra|' + catId + '|' + cycle)));
    if (order.length >= 3) {
      var prev = shuffle(base, makeRng(hashString('zebra|' + catId + '|' + (cycle - 1))));
      if (order[0] === prev[prev.length - 1]) { var t = order[0]; order[0] = order[1]; order[1] = t; }
    }
    return order;
  }
  /* Balanced daily run: one prompt from each category group, in the categories' order. */
  function dailyPicks(questions, categories, key) {
    var n = dayNumber(key);
    var out = [];
    categories.forEach(function (c) {
      var ids = questions.filter(function (q) { return q.cat === c.id; }).map(function (q) { return q.id; });
      if (!ids.length) return;
      var L = ids.length, cycle = Math.floor(n / L), pos = n - cycle * L;
      out.push(cycleOrder(ids, c.id, cycle)[pos]);
    });
    return out;
  }
  /* Random run: shuffled, spread across the chosen categories. */
  function pickRandom(questions, catIds, count, rnd) {
    var pool = questions.filter(function (q) { return !catIds || catIds.indexOf(q.cat) !== -1; });
    pool = shuffle(pool, rnd || Math.random);
    var nCats = catIds ? catIds.length : 7;
    var cap = Math.max(1, Math.ceil(count / Math.max(1, nCats)));
    var out = [], per = {};
    pool.forEach(function (q) {
      if (out.length < count && (per[q.cat] || 0) < cap) { out.push(q.id); per[q.cat] = (per[q.cat] || 0) + 1; }
    });
    pool.forEach(function (q) { if (out.length < count && out.indexOf(q.id) === -1) out.push(q.id); });
    return out;
  }

  function shareSquares(tiers) {
    return tiers.map(function (t) { return t && TIERS[t] ? TIERS[t].sq : MISS_SQ; }).join('');
  }

  /* ======================================================================
   * 2. ANSWERS — the only place that reads t1..t4 / gem / strip from data.js
   * ==================================================================== */

  function createAnswerAPI(data) {
    data = data || {};
    var qs = data.questions || [];
    var cats = data.categories || [];
    var byId = Object.create(null);
    qs.forEach(function (q) { byId[q.id] = q; });
    var cache = Object.create(null);
    function prep(id) {
      if (!byId[id]) return null;
      return cache[id] || (cache[id] = prepareQuestion(byId[id]));
    }
    function checkSync(id, raw, alreadySaidIds, opts) {
      var p = prep(id);
      if (!p) return { ok: false, reason: 'unknown' };
      var m = match(raw, p);
      if (m.status === 'empty') return { ok: false, reason: 'empty' };
      if (m.status === 'none') return { ok: false, reason: 'none' };
      if (m.status === 'ambiguous') return { ok: false, reason: 'ambiguous' };
      var a = m.answer;
      var res = {
        ok: true, reason: 'ok', answerId: a.idx, display: a.display,
        tier: a.tier, points: TIERS[a.tier].pts, fuzzy: m.status === 'fuzzy'
      };
      if (alreadySaidIds && alreadySaidIds.indexOf(a.idx) !== -1) { res.ok = false; res.reason = 'already'; return res; }
      // Solo/Blitz ask "Did you mean …?" for bigger typos or rare answers instead of accepting silently.
      if (res.fuzzy && opts && opts.confirm && (m.distance >= 2 || a.tier === 't3' || a.tier === 't4' || a.tier === 'gem')) {
        res.ok = false; res.reason = 'suggest'; res.suggest = a.aliases[0];
      }
      return res;
    }
    function listSync(id) {
      var p = prep(id);
      if (!p) return null;
      var groups = LIST_ORDER.map(function (t) {
        return { tier: t, name: TIERS[t].name, icon: TIERS[t].icon, points: TIERS[t].pts, answers: [] };
      });
      p.answers.forEach(function (a) {
        groups[LIST_ORDER.indexOf(a.tier)].answers.push({ answerId: a.idx, display: a.display, aliases: a.aliases.slice(1) });
      });
      return { questionId: id, prompt: byId[id].q, tiers: groups.filter(function (g) { return g.answers.length > 0; }) };
    }
    return {
      getCategories: function () {
        return cats.map(function (c) { return { id: c.id, name: c.name, icon: c.icon || '' }; });
      },
      getQuestions: function () {
        return qs.map(function (q) { return { id: q.id, cat: q.cat, q: q.q, answerCount: prep(q.id).answers.length }; });
      },
      /* resolves to { ok, reason, answerId, display, tier, points, fuzzy }
       * reason: ok | already | none | ambiguous | empty | unknown */
      checkAnswer: function (questionId, rawInput, alreadySaidIds, opts) {
        return new Promise(function (resolve) { resolve(checkSync(questionId, rawInput, alreadySaidIds, opts)); });
      },
      /* resolves to { questionId, prompt, tiers: [{ tier, name, icon, points, answers: [{answerId, display, aliases}] }] }
       * ordered commonest → rarest, gem (Unicorn) last */
      getAnswerList: function (questionId) {
        return new Promise(function (resolve) { resolve(listSync(questionId)); });
      }
    };
  }

  /* ======================================================================
   * 3. PARTY — serialisable state + reducer (host-authoritative friendly)
   *
   * Actions (all carry `now` = Date.now() from the dispatcher):
   *   {type:'start'}                       lobby → ready (first player shown)
   *   {type:'nextPrompt'}                  ready/popped → playing (new prompt + fuse) or → over
   *   {type:'answer', playerId, raw, verdict}   verdict = result of checkAnswer(), resolved by the host
   *   {type:'acceptAnyway', playerId}      house rule: the player's last rejected guess counts as t2 (✋)
   *   {type:'tick'}                        pops the fuse when now ≥ fuseDeadline
   * All randomness (prompt order, fuse length) comes from state.rng, so a host can replay it.
   * ==================================================================== */

  var PARTY_RULES = { fuseMin: 10000, fuseMax: 30000, fuseFloor: 8000, meterFull: 3, logMax: 40 };
  var METER_GAIN = { t3: 1, t4: 2, gem: 3 };

  function createPartyState(opts) {
    var lives = Math.max(1, Math.min(9, parseInt(opts.lives, 10) || 3));
    var seed = (opts.seed >>> 0) || 1;
    var counts = {};
    (opts.pool || []).forEach(function (q) { counts[q.id] = q.answerCount; });
    return {
      v: 1,
      phase: 'lobby',             // lobby | ready | playing | popped | over
      seed: seed,
      rng: seed,
      startLives: lives,
      maxLives: lives + 2,
      players: (opts.players || []).map(function (p, i) {
        return {
          id: p.id || ('p' + (i + 1)), name: String(p.name || ('Player ' + (i + 1))).slice(0, 18), color: p.color || '#888',
          lives: lives, meter: 0, points: 0, rare: 0, answers: 0, hands: 0, out: false, outRank: null
        };
      }),
      turn: 0,
      turnNo: 0,
      pool: (opts.pool || []).map(function (q) { return q.id; }),
      counts: counts,
      deck: [],
      promptNo: 0,
      prompt: null,
      used: [],
      usedCustom: [],
      said: [],
      fuseStart: null,
      fuseDeadline: null,
      lastReject: null,
      log: [],
      logN: 0,
      outCount: 0,
      gameOver: false,
      winner: null
    };
  }

  function rngNext(s) {
    var a = (s.rng + 0x6D2B79F5) | 0;
    s.rng = a >>> 0;
    return mulberry(a);
  }
  function logEvt(s, e) {
    s.logN += 1;
    e.n = s.logN;
    s.log.push(e);
    if (s.log.length > PARTY_RULES.logMax) s.log.shift();
  }
  function aliveFrom(s, from, includeSelf) {
    var n = s.players.length;
    for (var i = includeSelf ? 0 : 1; i <= n; i++) {
      var idx = (from + i) % n;
      if (!s.players[idx].out) return idx;
    }
    return from;
  }
  function drawPrompt(s, now) {
    if (!s.deck.length) {
      var d = shuffle(s.pool, function () { return rngNext(s); });
      if (d.length > 1 && d[0] === s.prompt) d.push(d.shift());
      s.deck = d;
    }
    s.prompt = s.deck.shift() || null;
    s.promptNo += 1;
    s.used = []; s.usedCustom = []; s.said = []; s.lastReject = null;
    var fuse = PARTY_RULES.fuseMin + Math.floor(rngNext(s) * (PARTY_RULES.fuseMax - PARTY_RULES.fuseMin + 1));
    s.fuseStart = now;
    s.fuseDeadline = now + fuse;
    s.turnNo += 1;
    logEvt(s, { type: 'prompt', prompt: s.prompt, playerId: s.players[s.turn].id });
  }
  function popFuse(s, now) {
    var p = s.players[s.turn];
    p.lives = Math.max(0, p.lives - 1);
    var out = p.lives === 0;
    if (out) { p.out = true; s.outCount += 1; p.outRank = s.outCount; }
    s.phase = 'popped';
    s.fuseDeadline = null;
    s.lastReject = null;
    logEvt(s, { type: 'pop', playerId: p.id, livesLeft: p.lives, out: out, prompt: s.prompt, at: now });
    var alive = s.players.filter(function (x) { return !x.out; });
    if (alive.length <= 1) { s.gameOver = true; s.winner = alive.length ? alive[0].id : null; }
    else s.turn = aliveFrom(s, s.turn, false);
  }
  function acceptInto(s, p, entry, now) {
    if (entry.answerId != null) s.used.push(entry.answerId);
    s.said.push({ playerId: p.id, display: entry.display, tier: entry.tier, points: entry.points, fuzzy: entry.fuzzy, hand: entry.hand });
    p.points += entry.points;
    p.answers += 1;
    var gain = METER_GAIN[entry.tier] || 0;
    var lifeGained = false;
    if (gain) {
      p.rare += 1;
      p.meter += gain;
      while (p.meter >= PARTY_RULES.meterFull) {
        if (p.lives < s.maxLives) { p.lives += 1; p.meter -= PARTY_RULES.meterFull; lifeGained = true; }
        else { p.meter = PARTY_RULES.meterFull; break; }
      }
    }
    logEvt(s, { type: entry.hand ? 'hand' : 'accept', playerId: p.id, display: entry.display, tier: entry.tier,
      points: entry.points, fuzzy: entry.fuzzy, raw: entry.raw || null, prompt: s.prompt });
    if (lifeGained) logEvt(s, { type: 'life', playerId: p.id });
    // pass to the next living player; time carries over but never below the floor
    s.turn = aliveFrom(s, s.turn, false);
    s.turnNo += 1;
    s.lastReject = null;
    if (s.fuseDeadline - now < PARTY_RULES.fuseFloor) s.fuseDeadline = now + PARTY_RULES.fuseFloor;
    if (s.counts[s.prompt] && s.used.length >= s.counts[s.prompt]) {
      logEvt(s, { type: 'exhausted', prompt: s.prompt });
      drawPrompt(s, now);
    }
  }

  function partyReduce(state, action) {
    if (!state || !action || !action.type) return state;
    var now = typeof action.now === 'number' ? action.now : 0;
    var s;
    switch (action.type) {
      case 'start':
        if (state.phase !== 'lobby' || state.players.length < 2) return state;
        s = clone(state);
        s.phase = 'ready';
        s.turn = aliveFrom(s, 0, true);
        logEvt(s, { type: 'start', playerId: s.players[s.turn].id });
        return s;

      case 'nextPrompt':
        if (state.phase !== 'ready' && state.phase !== 'popped') return state;
        s = clone(state);
        if (s.gameOver) { s.phase = 'over'; logEvt(s, { type: 'over', winner: s.winner }); return s; }
        drawPrompt(s, now);
        s.phase = 'playing';
        return s;

      case 'tick':
        if (state.phase !== 'playing' || state.fuseDeadline == null || now < state.fuseDeadline) return state;
        s = clone(state);
        popFuse(s, now);
        return s;

      case 'answer': {
        if (state.phase !== 'playing') return state;
        var cur = state.players[state.turn];
        if (!cur || cur.id !== action.playerId) return state;
        s = clone(state);
        if (now >= s.fuseDeadline) { popFuse(s, now); return s; }
        var p = s.players[s.turn];
        var raw = String(action.raw == null ? '' : action.raw).trim().slice(0, 80);
        var key = normalize(raw);
        var v = action.verdict || { ok: false, reason: 'none' };
        if (!key || v.reason === 'empty') return state;
        if (v.ok && s.used.indexOf(v.answerId) !== -1) v = { ok: false, reason: 'already', display: v.display };
        if (!v.ok && v.reason !== 'already' && s.usedCustom.indexOf(key) !== -1) v = { ok: false, reason: 'already', display: raw };
        if (!v.ok) {
          s.lastReject = { playerId: p.id, raw: raw, key: key, reason: v.reason, turnNo: s.turnNo };
          logEvt(s, { type: v.reason === 'already' ? 'already' : 'reject', playerId: p.id, raw: raw, reason: v.reason, display: v.display || null });
          return s;
        }
        acceptInto(s, p, { answerId: v.answerId, display: v.display, tier: v.tier, points: v.points, fuzzy: !!v.fuzzy, hand: false, raw: raw }, now);
        return s;
      }

      case 'acceptAnyway': {
        if (state.phase !== 'playing') return state;
        var c2 = state.players[state.turn];
        var r = state.lastReject;
        if (!c2 || c2.id !== action.playerId || !r || r.playerId !== c2.id || r.turnNo !== state.turnNo) return state;
        if (r.reason !== 'none' && r.reason !== 'ambiguous') return state;
        if (state.usedCustom.indexOf(r.key) !== -1) return state;
        s = clone(state);
        if (now >= s.fuseDeadline) { popFuse(s, now); return s; }
        s.usedCustom.push(r.key);
        var p2 = s.players[s.turn];
        p2.hands += 1;
        acceptInto(s, p2, { answerId: null, display: r.raw, tier: 't2', points: TIERS.t2.pts, fuzzy: false, hand: true, raw: r.raw }, now);
        return s;
      }

      default:
        return state;
    }
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  var Engine = {
    TIERS: TIERS, TIER_IDS: TIER_IDS, LIST_ORDER: LIST_ORDER, MISS_SQ: MISS_SQ,
    clean: clean, normalize: normalize, parseTier: parseTier, prepareQuestion: prepareQuestion,
    match: match, dlDistance: dlDistance, allowedEdits: allowedEdits, soundKey: soundKey, pluralCandidates: pluralCandidates,
    hashString: hashString, makeRng: makeRng, shuffle: shuffle,
    dateKey: dateKey, addDays: addDays, dayNumber: dayNumber, dailyPicks: dailyPicks, pickRandom: pickRandom,
    shareSquares: shareSquares, createAnswerAPI: createAnswerAPI,
    PARTY_RULES: PARTY_RULES, createPartyState: createPartyState, partyReduce: partyReduce
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Engine;
  root.ZebraEngine = Engine;

  if (typeof document === 'undefined') return;

  /* ======================================================================
   * 4. UI
   * ==================================================================== */
  /* ======================================================================
   * 4. UI  (browser only)
   *
   * - Screens are rebuilt with h() and swapped by show(); loops and timers register a cleanup with onLeave().
   * - Answer data is reached ONLY through `api` (section 2): getQuestions / getCategories / checkAnswer /
   *   getAnswerList. Nothing below reads t1–t4.
   * - Party: Party.state changes only through partyReduce() (called by partyHostApply), and the party screen
   *   is drawn by renderParty(state, myPlayerId), which only reads the state. Pass-and-play dispatches locally.
   *   Online seam: on the host, call partyHostApply(action) for actions from guests and broadcast with
   *   Party.onState; on a guest, set Party.send to forward actions, Party.isHost = false (no local ticking),
   *   Party.myPlayerId = own id, and call renderParty(state, myId) whenever a state arrives.
   * ==================================================================== */

  var doc = root.document;
  var api = createAnswerAPI(root.GAME_DATA || {});
  var QUESTIONS = api.getQuestions();
  var CATS = api.getCategories();
  var QMAP = Object.create(null), CMAP = Object.create(null);
  QUESTIONS.forEach(function (q) { QMAP[q.id] = q; });
  CATS.forEach(function (c) { CMAP[c.id] = c; });
  var TOTAL_ANSWERS = QUESTIONS.reduce(function (s, q) { return s + q.answerCount; }, 0);
  var SOLO_LEN = 7, BLITZ_SECS = 60, M_PER_PT = 10;
  var RARE_TIERS = { t3: true, t4: true, gem: true };
  var PLAYER_COLORS = ['#d62839', '#2f5fd0', '#1f8a3b', '#c2570a', '#8a2cb0', '#0b7f8a', '#c2187a', '#5f6f10', '#8a5a2b', '#3b3f8f'];
  var LEGEND_EG = { t1: 'femur', t2: 'scaphoid', t3: 'hamate', t4: 'pisiform', gem: 'one hand-picked gem per prompt' };
  function perfNow() { return (root.performance && root.performance.now) ? root.performance.now() : Date.now(); }

  /* ---------- storage (works even if localStorage throws) ---------- */
  var store = (function () {
    var mem = Object.create(null), P = 'zebra.v1.';
    return {
      get: function (k, def) {
        if (k in mem) return mem[k];
        try {
          var v = root.localStorage.getItem(P + k);
          if (v != null) { mem[k] = JSON.parse(v); return mem[k]; }
        } catch (e) { /* storage blocked or corrupt */ }
        return def;
      },
      set: function (k, v) {
        mem[k] = v;
        try { root.localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { /* ignore */ }
      }
    };
  })();

  var settings = (function () {
    var s = store.get('settings', null) || {};
    return { timer: [0, 15, 25, 40].indexOf(s.timer) !== -1 ? s.timer : 25, sound: !!s.sound };
  })();
  function saveSettings() { store.set('settings', { timer: settings.timer, sound: settings.sound }); }

  var motionMQ = root.matchMedia ? root.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(motionMQ && motionMQ.matches); }

  /* ---------- tiny DOM helpers ---------- */
  function h(tag, props) {
    var el = doc.createElement(tag);
    if (props) {
      for (var k in props) {
        var v = props[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'style') { for (var s in v) el.style.setProperty(s, v[s]); }
        else if (k.lastIndexOf('on', 0) === 0 && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, String(v));
      }
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return el;
    if (Array.isArray(c)) { for (var i = 0; i < c.length; i++) add(el, c[i]); return el; }
    el.appendChild(typeof c === 'object' ? c : doc.createTextNode(String(c)));
    return el;
  }
  function empty(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
  function restartAnim(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function shake(el) { if (!reduced()) restartAnim(el, 'shake'); }
  /* Stops a tap on a button from stealing focus from the answer box (keeps the phone keyboard up). */
  function keepFocus(btn) { btn.addEventListener('mousedown', function (e) { e.preventDefault(); }); }
  function fmtInt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function prettyDate(key) {
    var p = String(key).split('-');
    try { return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }); }
    catch (e) { return key; }
  }
  function hearts(n) { return n > 5 ? '♥×' + n : (n > 0 ? new Array(n + 1).join('♥') : '–'); }
  function catLabel(c) { return c ? (c.icon ? c.icon + ' ' : '') + c.name : ''; }

  function badge(tier, pts, big) {
    var t = TIERS[tier];
    return h('span', { class: 'badge tier-' + tier + (big ? ' big' : '') },
      h('span', { class: 'b-ic', 'aria-hidden': 'true' }, t.icon), t.name + (pts != null ? ' +' + pts : ''));
  }
  function squaresRow(tiers) {
    return h('div', { class: 'squares', role: 'img', 'aria-label': tiers.map(function (t) { return t ? TIERS[t].name : 'no answer'; }).join(', ') },
      tiers.map(function (t) { return h('span', { class: 'sq ' + (t ? 'tier-' + t : 'miss') }); }));
  }

  /* ---------- toast, modal, clipboard ---------- */
  var toastT = null;
  function toast(msg) {
    var t = doc.getElementById('toast');
    if (!t) { t = h('div', { id: 'toast', class: 'toast', role: 'status', 'aria-live': 'polite' }); doc.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('show'); }, 2300);
  }
  function modal(title, body, buttons) {
    var prev = doc.activeElement;
    var ov, box;
    function close() {
      if (!ov.parentNode) return;
      ov.parentNode.removeChild(ov);
      doc.removeEventListener('keydown', onKey, true);
      if (prev && prev.focus && doc.body.contains(prev)) { try { prev.focus(); } catch (e) { /* ignore */ } }
    }
    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }
    box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
      h('h2', null, title), body || null,
      h('div', { class: 'modal-btns' }, buttons.map(function (b) {
        return h('button', { type: 'button', class: 'btn ' + (b.cls || ''), onclick: function () { close(); if (b.onClick) b.onClick(); } }, b.label);
      })));
    ov = h('div', { class: 'modal-ov', onclick: function (e) { if (e.target === ov) close(); } }, box);
    doc.addEventListener('keydown', onKey, true);
    doc.body.appendChild(ov);
    var first = box.querySelector('.btn.primary') || box.querySelector('button');
    if (first) first.focus();
    return close;
  }
  function confirmQuit(msg, onYes) {
    modal(msg, h('p', { class: 'muted' }, 'This game won\'t be saved.'),
      [{ label: 'Keep playing', cls: 'primary' }, { label: 'Quit', cls: 'danger', onClick: onYes }]);
  }
  function copyText(text, okMsg) {
    function fallback() {
      var ta = h('textarea', { class: 'offscreen', readonly: true });
      ta.value = text;
      doc.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
      doc.body.removeChild(ta);
      return ok;
    }
    function done(ok) {
      if (ok) { toast(okMsg || 'Copied!'); return; }
      var ta = h('textarea', { class: 'copy-box', readonly: true, rows: '5' });
      ta.value = text;
      modal('Copy this', ta, [{ label: 'Done', cls: 'primary' }]);
      setTimeout(function () { ta.focus(); ta.select(); }, 50);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback()); });
        return;
      }
    } catch (e) { /* fall through */ }
    done(fallback());
  }

  /* ---------- sound (Web Audio, off by default, created on first use after a tap) ---------- */
  var Sound = (function () {
    var ctx = null;
    function ac() {
      if (!settings.sound) return null;
      try {
        if (!ctx) { var C = root.AudioContext || root.webkitAudioContext; if (!C) return null; ctx = new C(); }
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
      } catch (e) { return null; }
    }
    function tone(freq, dur, type, vol, when, slideTo) {
      var c = ac(); if (!c) return;
      try {
        var t = c.currentTime + (when || 0), o = c.createOscillator(), g = c.createGain();
        o.type = type || 'sine';
        o.frequency.setValueAtTime(freq, t);
        if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(c.destination);
        o.start(t); o.stop(t + dur + 0.03);
      } catch (e) { /* ignore */ }
    }
    function noise(dur, vol) {
      var c = ac(); if (!c) return;
      try {
        var len = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
        var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        src.buffer = b; f.type = 'lowpass';
        f.frequency.setValueAtTime(4000, c.currentTime);
        f.frequency.exponentialRampToValueAtTime(150, c.currentTime + dur);
        g.gain.value = vol || 0.5;
        src.connect(f); f.connect(g); g.connect(c.destination);
        src.start();
      } catch (e) { /* ignore */ }
    }
    var BASE = { t1: 392, t2: 466, t3: 523, t4: 659, gem: 784 };
    return {
      good: function (tier) {
        var b = BASE[tier] || 440;
        tone(b, 0.12, 'triangle', 0.16);
        tone(b * 1.5, 0.18, 'triangle', 0.14, 0.08);
        if (RARE_TIERS[tier]) tone(b * 2, 0.24, 'triangle', 0.12, 0.17);
        if (tier === 'gem') { tone(b * 2.5, 0.3, 'sine', 0.1, 0.27); tone(b * 3, 0.4, 'sine', 0.08, 0.37); }
      },
      bad: function () { tone(160, 0.16, 'square', 0.05, 0, 110); },
      tick: function () { tone(1500, 0.025, 'square', 0.03); },
      countdown: function () { tone(880, 0.07, 'sine', 0.07); },
      timeup: function () { tone(440, 0.4, 'sawtooth', 0.06, 0, 160); },
      pop: function () { noise(0.7, 0.8); tone(110, 0.45, 'sine', 0.3, 0, 35); },
      life: function () { tone(660, 0.1, 'sine', 0.12); tone(990, 0.2, 'sine', 0.12, 0.1); }
    };
  })();

  /* ---------- streak, best, suggestions ---------- */
  function streakInfo() {
    var s = store.get('streak', null) || { last: null, count: 0, best: 0 };
    var today = dateKey(), yest = addDays(today, -1);
    return { current: (s.last === today || s.last === yest) ? s.count : 0, best: s.best || 0, doneToday: s.last === today };
  }
  function recordDaily(run) {
    var s = store.get('streak', null) || { last: null, count: 0, best: 0 };
    if (s.last !== run.date) {
      s.count = s.last === addDays(run.date, -1) ? (s.count || 0) + 1 : 1;
      s.last = run.date;
      s.best = Math.max(s.best || 0, s.count);
      store.set('streak', s);
    }
    var d = store.get('daily', null) || {};
    if (!d[run.date]) d[run.date] = { score: run.total, squares: run.squares, timer: run.timer };
    var keys = Object.keys(d).sort();
    while (keys.length > 60) delete d[keys.shift()];
    store.set('daily', d);
  }
  function getBest() { return store.get('best', null) || {}; }
  function setBest(kind, val) { var b = getBest(); b[kind] = val; store.set('best', b); }

  function getSuggestions() { var s = store.get('suggest', null); return Array.isArray(s) ? s : []; }
  function suggKey(qid, raw) { return qid + '|' + normalize(raw); }
  function hasSuggestion(qid, raw) {
    var k = suggKey(qid, raw);
    return getSuggestions().some(function (s) { return suggKey(s.q, s.a) === k; });
  }
  function toggleSuggestion(qid, raw) {
    var list = getSuggestions().slice(), k = suggKey(qid, raw), found = -1;
    list.forEach(function (s, i) { if (suggKey(s.q, s.a) === k) found = i; });
    if (found >= 0) list.splice(found, 1);
    else list.push({ q: qid, a: String(raw).slice(0, 80), d: dateKey() });
    store.set('suggest', list.slice(-200));
  }
  function suggestionsText() {
    var list = getSuggestions();
    return '🦓 Zebra — answers that should count (' + list.length + ')\n' + list.map(function (s) {
      return '• [' + s.q + '] ' + (QMAP[s.q] ? QMAP[s.q].q : '') + ' → ' + s.a;
    }).join('\n');
  }
  /* A box with Copy / Clear; every box on screen refreshes when a suggestion is toggled. */
  function suggestBox() {
    var box = h('div', { class: 'card sugg-box' });
    box._paint = function () {
      var n = getSuggestions().length;
      empty(box);
      box.hidden = n === 0;
      if (!n) return;
      add(box, [
        h('div', { class: 'sugg-h' }, '📮 ', h('b', null, n + ' suggested answer' + (n === 1 ? '' : 's')),
          h('span', { class: 'muted' }, ' — send them to whoever runs the game so they can add them.')),
        h('div', { class: 'btn-row' },
          h('button', { type: 'button', class: 'btn primary', onclick: function () { copyText(suggestionsText(), 'Suggestions copied — paste them in a message'); } }, 'Copy suggestions'),
          h('button', { type: 'button', class: 'btn ghost', onclick: function () {
            modal('Clear all ' + n + ' suggestions?', null, [{ label: 'Cancel', cls: 'primary' }, { label: 'Clear', cls: 'danger', onClick: function () { store.set('suggest', []); paintSuggestBoxes(); } }]);
          } }, 'Clear'))
      ]);
    };
    box._paint();
    return box;
  }
  function paintSuggestBoxes() {
    Array.prototype.forEach.call(doc.querySelectorAll('.sugg-box'), function (b) { if (b._paint) b._paint(); });
  }
  function noteReject(list, raw, reason) {
    if (reason !== 'none' && reason !== 'ambiguous') return;
    var k = normalize(raw);
    if (!k || list.length >= 12) return;
    for (var i = 0; i < list.length; i++) if (normalize(list[i].raw) === k) return;
    list.push({ raw: raw.slice(0, 80), reason: reason });
  }

  /* ---------- screens ---------- */
  var app = null, curScreen = null, leaveFns = [];
  function onLeave(fn) { leaveFns.push(fn); }
  function show(name, node) {
    var fns = leaveFns.splice(0);
    fns.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
    Array.prototype.forEach.call(doc.querySelectorAll('.modal-ov'), function (m) { m.parentNode.removeChild(m); });
    app.className = 'screen-' + name;
    empty(app).appendChild(node);
    curScreen = name;
    if (name !== 'home') pushNav();
    try { root.scrollTo(0, 0); } catch (e) { /* ignore */ }
  }
  function pushNav() {
    try { if (!root.history.state || !root.history.state.zebra) root.history.pushState({ zebra: 1 }, ''); } catch (e) { /* ignore */ }
  }
  function topbar(title, onBack, right, backLabel) {
    return h('div', { class: 'topbar' },
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': backLabel || 'Back', onclick: onBack }, backLabel === 'Quit' ? '✕' : '←'),
      h('div', { class: 'tb-title' }, title),
      right || null);
  }
  function focusInput(inp) {
    if (!inp || inp.disabled) return;
    try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
    keepVisible(inp);
  }
  /* Keeps the answer box above the on-screen keyboard. */
  function keepVisible(inp) {
    var vv = root.visualViewport;
    setTimeout(function () {
      if (!inp.isConnected || doc.activeElement !== inp) return;
      var r = inp.getBoundingClientRect();
      var top = vv ? vv.offsetTop : 0, hgt = vv ? vv.height : root.innerHeight;
      if (r.bottom > top + hgt - 8 || r.top < top) {
        try { inp.scrollIntoView({ block: 'center', behavior: 'auto' }); } catch (e) { inp.scrollIntoView(); }
      }
    }, 120);
  }
  function watchViewport() {
    var vv = root.visualViewport;
    function upd() {
      var a = doc.activeElement;
      var typing = !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA');
      var kb = typing && !!vv && vv.height < root.innerHeight * 0.8;
      doc.body.classList.toggle('kb-open', kb);
      if (typing && a.classList.contains('answer-input')) keepVisible(a);
    }
    if (vv) vv.addEventListener('resize', upd);
    doc.addEventListener('focusin', function () { setTimeout(upd, 250); });
    doc.addEventListener('focusout', function () { setTimeout(upd, 250); });
  }

  /* ---------- savanna running track ---------- */
  var zbN = 0;
  function zebraSVG() {
    var n = ++zbN, clip = 'zbc' + n, grad = 'zbg' + n;
    function leg(cls, x, fill) {
      return '<g class="zb-leg ' + cls + '"><rect x="' + x + '" y="29" width="5.5" height="19" rx="2.4" fill="' + fill + '" stroke="#1b1b1b" stroke-width="1.3"/>' +
        '<path d="M' + x + ' 35.5h5.5M' + x + ' 41h5.5" stroke="#1b1b1b" stroke-width="1.8"/>' +
        '<rect x="' + (x - 0.4) + '" y="45.5" width="6.3" height="4" rx="1.2" fill="#1b1b1b"/></g>';
    }
    return '<svg class="zebra" viewBox="0 -12 88 64" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="' + clip + '"><ellipse cx="38" cy="27" rx="21" ry="11.5"/></clipPath>' +
      '<linearGradient id="' + grad + '" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffd76a"/><stop offset=".55" stop-color="#ff8fd2"/><stop offset="1" stop-color="#8fd3ff"/></linearGradient></defs>' +
      leg('zb-b2', 21, '#dedede') + leg('zb-f2', 52, '#dedede') +
      '<g class="zb-tail"><path d="M18 22 C11 24 9 30 10 37" stroke="#1b1b1b" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="10" cy="38.5" rx="2.4" ry="4" fill="#1b1b1b"/></g>' +
      leg('zb-b1', 25, '#fff') + leg('zb-f1', 46.5, '#fff') +
      '<ellipse cx="38" cy="27" rx="21" ry="11.5" fill="#fff" stroke="#1b1b1b" stroke-width="1.6"/>' +
      '<g clip-path="url(#' + clip + ')" stroke="#1b1b1b" stroke-width="2.6" fill="none" stroke-linecap="round">' +
      '<path d="M17 21c5 3 5 9 2 14"/><path d="M24 15c-3 8-2 16 1 24"/><path d="M30 14c-3 9-2 17 1 26"/><path d="M36 14c-2 9-2 17 1 26"/><path d="M42 14c-2 9-1 17 1 26"/><path d="M48 15c-1 8 0 15 2 23"/></g>' +
      '<path d="M50 23 L56 7 L66 4 L63 26 Z" fill="#fff" stroke="#1b1b1b" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M52.5 18.5l10 1.5M54.5 13h9.5M51.5 23l10.5 1" stroke="#1b1b1b" stroke-width="2.2"/>' +
      '<path d="M57 4.5 L49 22" stroke="#1b1b1b" stroke-width="4" stroke-dasharray="2.2 1.3"/>' +
      '<path class="zb-horn" d="M64.5 0 L72 -11 L68.5 2 Z" fill="url(#' + grad + ')" stroke="#b8860b" stroke-width=".8" stroke-linejoin="round"/>' +
      '<path d="M59 3 C65 -2 75 4 82 11.5 C84.5 14.5 82 18.5 78 17.5 C71 16 64 13 59.5 9 Z" fill="#fff" stroke="#1b1b1b" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M76.5 10.5 C80.5 11.5 84 13.5 82.5 16.5 C81 18.5 77.5 18 75 16 Z" fill="#1b1b1b"/>' +
      '<path d="M63.5 1.5l2 6.5M67.5 3l1.5 6M71.5 5.5l1 5" stroke="#1b1b1b" stroke-width="1.6"/>' +
      '<path d="M60 3 L60.5 -4.5 L64.5 2 Z" fill="#fff" stroke="#1b1b1b" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<circle cx="67" cy="7" r="1.4" fill="#1b1b1b"/>' +
      '</svg>';
  }

  var liveSavannas = [];
  root.addEventListener && root.addEventListener('resize', function () {
    liveSavannas = liveSavannas.filter(function (s) { return s.el.isConnected; });
    liveSavannas.forEach(function (s) { s.relayout(); });
  });

  /* opts.goal (metres) = fixed-length track with a finish flag; no goal = endless track with a following camera.
   * Distance is points × 10 m. opts.idle = decorative home-screen gallop (CSS only). */
  function Savanna(opts) {
    opts = opts || {};
    var el = h('div', { class: 'savanna' + (opts.idle ? ' idle running' : '') + (opts.cls ? ' ' + opts.cls : ''), 'aria-hidden': 'true' });
    el.innerHTML = '<div class="sv-sun"></div><div class="sv-layer sv-hills"></div><div class="sv-layer sv-trees"></div>' +
      '<div class="sv-layer sv-ground"></div><div class="sv-posts"></div><div class="sv-fx"></div>' +
      '<div class="sv-runner"><div class="sv-hop">' + zebraSVG() + '</div></div><div class="sv-layer sv-grass"></div>' +
      (opts.idle ? '' : '<div class="sv-dist">0 m</div>') +
      (opts.goal ? '<div class="sv-goal">finish ' + fmtInt(opts.goal) + ' m</div>' : '');
    function q(s) { return el.querySelector(s); }
    var L = { hills: q('.sv-hills'), trees: q('.sv-trees'), ground: q('.sv-ground'), grass: q('.sv-grass'),
      posts: q('.sv-posts'), fx: q('.sv-fx'), runner: q('.sv-runner'), dist: q('.sv-dist') };
    var PAD = 34, W = 0, shown = 0, raf = 0, postsKm = -1, lastX = 0, uniT = null;
    function scale() { return Math.max(40, W - PAD * 2) / (opts.goal || 7000); }
    function buildPosts(km) {
      empty(L.posts);
      var s = scale();
      for (var k = 1; k <= km; k++) {
        var fin = !!opts.goal && k * 1000 >= opts.goal;
        var p = doc.createElement('div');
        p.className = 'sv-post' + (fin ? ' finish' : '');
        p.style.left = (PAD + k * 1000 * s) + 'px';
        if (!fin) p.setAttribute('data-km', k + ' km');
        L.posts.appendChild(p);
        if (fin) break;
      }
      postsKm = km;
    }
    function layout(m) {
      var w = el.clientWidth || 340;
      if (w !== W) { W = w; postsKm = -1; }
      if (opts.idle) { L.runner.style.transform = 'translateX(' + Math.round(W * 0.42) + 'px)'; return; }
      var s = scale(), world = PAD + m * s;
      var cam = opts.goal ? 0 : Math.max(0, world - W * 0.6);
      var needKm = opts.goal ? Math.ceil(opts.goal / 1000) : Math.ceil((cam + W) / (1000 * s)) + 1;
      if (needKm > postsKm) buildPosts(needKm);
      lastX = world - cam;
      L.posts.style.transform = 'translateX(' + (-cam).toFixed(1) + 'px)';
      L.runner.style.transform = 'translateX(' + lastX.toFixed(1) + 'px)';
      L.hills.style.backgroundPosition = (-(cam * 0.2 + m * 0.03)).toFixed(1) + 'px 100%';
      L.trees.style.backgroundPosition = (-(cam * 0.5 + m * 0.09)).toFixed(1) + 'px 100%';
      L.ground.style.backgroundPosition = (-(cam + m * 0.22)).toFixed(1) + 'px 8px';
      L.grass.style.backgroundPosition = (-(cam * 1.1 + m * 0.26)).toFixed(1) + 'px 100%';
      if (L.dist) L.dist.textContent = fmtInt(m) + ' m';
      shown = m;
    }
    function fx(tier) {
      var d = doc.createElement('span');
      if (tier === 'gem' || tier === 't4') {
        d.className = 'sv-spark';
        d.textContent = '✦';
        d.style.setProperty('--h', tier === 'gem' ? String(Math.floor(Math.random() * 360)) : String(265 + Math.floor(Math.random() * 40)));
        d.style.bottom = (14 + Math.random() * 30) + 'px';
      } else {
        d.className = 'sv-puff';
        d.style.bottom = (4 + Math.random() * 6) + 'px';
      }
      d.style.left = (lastX - 30 + Math.random() * 8) + 'px';
      L.fx.appendChild(d);
      setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 950);
    }
    function runTo(m, tier) {
      cancelAnimationFrame(raf); raf = 0;
      if (reduced() || !el.isConnected) { layout(m); return; }
      var from = shown, dist = m - from;
      if (dist <= 0) { layout(m); return; }
      var dur = Math.min(2600, 700 + dist * 1.2);
      var leap = tier === 't4' || tier === 'gem';
      el.classList.add('running');
      el.classList.toggle('leaping', leap);
      if (tier === 'gem') {
        el.classList.add('unicorn');
        clearTimeout(uniT);
        uniT = setTimeout(function () { el.classList.remove('unicorn'); }, dur + 1600);
      }
      var t0 = perfNow(), lastFx = 0;
      function frame() {
        var t = perfNow(), p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        layout(from + dist * e);
        if (t - lastFx > (leap ? 70 : 95) && p < 0.9) { lastFx = t; fx(tier); }
        if (p < 1) raf = requestAnimationFrame(frame);
        else { raf = 0; el.classList.remove('running', 'leaping'); }
      }
      raf = requestAnimationFrame(frame);
    }
    var api_ = {
      el: el,
      set: function (m) { cancelAnimationFrame(raf); raf = 0; layout(m); },
      runTo: runTo,
      relayout: function () { W = 0; layout(shown); }
    };
    liveSavannas.push(api_);
    return api_;
  }

  /* little confetti burst inside a card (rare answers, winners) */
  function burst(container, tier, count) {
    if (reduced()) return;
    var b = h('div', { class: 'burst' });
    var cols = tier === 'gem' ? ['#ff5fb8', '#8a6bff', '#2fb8ff', '#3ad69a', '#ffc94a'] :
      tier === 't4' ? ['#6f42c1', '#b28cff', '#1b1b1b', '#ffffff'] : ['#23894a', '#7fd39b', '#f2c230'];
    for (var i = 0; i < (count || 16); i++) {
      var a = Math.random() * Math.PI * 2, r = 50 + Math.random() * 90;
      b.appendChild(h('i', { style: { '--dx': (Math.cos(a) * r).toFixed(0) + 'px', '--dy': (Math.sin(a) * r * 0.7).toFixed(0) + 'px', '--c': cols[i % cols.length] } }));
    }
    container.appendChild(b);
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 1000);
  }

  /* ---------- home ---------- */
  function home() {
    if (Online.active) leaveOnline();
    var st = streakInfo(), best = getBest(), today = dateKey();
    var daily = (store.get('daily', null) || {})[today];
    var hero = Savanna({ idle: true, cls: 'hero-sv' });
    function stat(icon, val, label) {
      return h('div', { class: 'stat' }, h('b', null, h('span', { 'aria-hidden': 'true' }, icon + ' '), String(val)), h('small', null, label));
    }
    function modeBtn(cls, icon, title, sub, fn) {
      return h('button', { type: 'button', class: 'mode ' + cls, onclick: fn },
        h('span', { class: 'm-ic', 'aria-hidden': 'true' }, icon),
        h('span', { class: 'm-txt' }, h('span', { class: 'm-t' }, title), h('span', { class: 'm-s' }, sub)),
        h('span', { class: 'm-go', 'aria-hidden': 'true' }, '›'));
    }
    var el = h('div', { class: 'home' },
      h('header', { class: 'hero' }, hero.el,
        h('h1', { class: 'title' }, 'Zebra'),
        h('p', { class: 'tagline' }, 'When you hear hoofbeats, think… ', h('b', null, 'zebras'),
          '. Name a right answer — the rarer it is, the further your zebra gallops.')),
      h('div', { class: 'stats' },
        stat('🔥', st.current, 'day streak'),
        stat('🏆', best.run || 0, 'best run'),
        stat('⚡', best.blitz || 0, 'best blitz')),
      h('div', { class: 'modes' },
        modeBtn('daily', '🗓️', "Today's run", daily
          ? '✓ Done today · ' + daily.score + ' pts — replay for practice'
          : prettyDate(today) + ' · 7 prompts, one per topic', function () { startSolo('daily', dailyPicks(QUESTIONS, CATS, today)); }),
        modeBtn('random', '🎲', 'Random run', '7 random prompts · choose your topics', randomSetup),
        modeBtn('blitz', '⚡', 'Blitz', '60 seconds · name as many as you can', blitzSetup),
        modeBtn('party', '🎉', 'Party', 'Pass-and-play hot potato · 2–10 players', partySetup)),
      howTo(),
      settingsPanel(),
      suggestBox(),
      h('footer', { class: 'foot' }, QUESTIONS.length + ' prompts · ' + fmtInt(TOTAL_ANSWERS) + ' answers · for medical students. ',
        'Missing an answer? Tap “That should count” on the results screen.'));
    show('home', el);
    hero.relayout();
  }
  function howTo() {
    return h('details', { class: 'card how' },
      h('summary', null, 'How to play'),
      h('ol', null,
        h('li', null, 'Each prompt asks you to ', h('b', null, 'name a …'), ' — a bone, a hormone, a cranial nerve.'),
        h('li', null, 'Any right answer counts, but ', h('b', null, 'rarer answers score more'), '. In a run your first right answer locks in.'),
        h('li', null, 'Wrong guesses only cost time. Small typos are forgiven — you\'ll see what it counted as.'),
        h('li', null, h('b', null, 'Today\'s run'), ' is the same 7 prompts for everyone today, one from each topic. Share your squares with friends (no spoilers).'),
        h('li', null, 'Your zebra gallops 10 m per point. Zebra and Unicorn answers make it leap.')),
      tierLegend());
  }
  function tierLegend() {
    return h('div', { class: 'legend' }, LIST_ORDER.map(function (t) {
      return h('div', { class: 'lg-row' }, badge(t), h('span', { class: 'lg-pts' }, TIERS[t].pts + ' pts'), h('span', { class: 'lg-eg' }, LEGEND_EG[t]));
    }));
  }
  function seg(label, options, value, onChange) {
    var wrap = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': label });
    function paint() {
      Array.prototype.forEach.call(wrap.children, function (b, i) {
        var on = options[i].value === value;
        b.classList.toggle('on', on);
        b.setAttribute('aria-checked', String(on));
      });
    }
    options.forEach(function (o) {
      wrap.appendChild(h('button', { type: 'button', role: 'radio', onclick: function () { value = o.value; paint(); onChange(value); } }, o.label));
    });
    paint();
    return wrap;
  }
  function soundSwitch(cls) {
    var b = h('button', { type: 'button', role: 'switch', class: cls || 'switch', 'aria-label': 'Sound' });
    function paint() {
      b.setAttribute('aria-checked', String(settings.sound));
      if (cls) b.textContent = settings.sound ? '🔊' : '🔇';
    }
    b.addEventListener('click', function () { settings.sound = !settings.sound; saveSettings(); paint(); if (settings.sound) Sound.good('t2'); });
    paint();
    return b;
  }
  function settingsPanel() {
    return h('section', { class: 'card settings', 'aria-label': 'Settings' },
      h('h2', null, 'Settings'),
      h('div', { class: 'set-row' }, h('span', null, 'Timer per prompt'),
        seg('Timer per prompt', [{ label: '15s', value: 15 }, { label: '25s', value: 25 }, { label: '40s', value: 40 }, { label: 'Off', value: 0 }],
          settings.timer, function (v) { settings.timer = v; saveSettings(); })),
      h('div', { class: 'set-row' }, h('span', null, 'Sound'), soundSwitch()),
      h('p', { class: 'hint' }, 'Timer off = relaxed study mode: runs are marked “no timer” and don\'t set a best score (your streak still counts). Blitz is always 60 s.'));
  }

  /* category chips: multi = checkboxes (≥1 stays on); single = radio with an "Any" chip */
  function catChips(selected, multi, onChange) {
    var wrap = h('div', { class: 'chips', role: multi ? 'group' : 'radiogroup', 'aria-label': 'Topics' });
    var items = (multi ? [] : [{ id: 'any', name: 'Any topic', icon: '🎲' }]).concat(CATS);
    function isOn(id) { return multi ? selected.indexOf(id) !== -1 : selected === id; }
    function paint() {
      Array.prototype.forEach.call(wrap.children, function (b, i) {
        b.setAttribute(multi ? 'aria-pressed' : 'aria-checked', String(isOn(items[i].id)));
      });
    }
    items.forEach(function (c) {
      var n = c.id === 'any' ? QUESTIONS.length : QUESTIONS.filter(function (q) { return q.cat === c.id; }).length;
      wrap.appendChild(h('button', { type: 'button', class: 'chip', role: multi ? null : 'radio', onclick: function () {
        if (multi) {
          var i = selected.indexOf(c.id);
          if (i === -1) selected.push(c.id);
          else if (selected.length > 1) selected.splice(i, 1);
          else { toast('Keep at least one topic'); return; }
        } else selected = c.id;
        paint(); onChange(selected);
      } }, (c.icon ? c.icon + ' ' : '') + c.name, h('small', null, ' ' + n)));
    });
    paint();
    wrap.setAll = function (ids) { selected = ids.slice(); paint(); onChange(selected); };
    return wrap;
  }

  /* ---------- Random run & Blitz setup ---------- */
  function randomSetup() {
    var sel = (store.get('randomCats', null) || []).filter(function (id) { return CMAP[id]; });
    if (!sel.length) sel = CATS.map(function (c) { return c.id; });
    var chips = catChips(sel, true, function (s) { sel = s; });
    var el = h('div', { class: 'setup' },
      topbar('🎲 Random run', home),
      h('p', { class: 'lead' }, SOLO_LEN + ' random prompts from the topics you choose. Practice only — doesn\'t touch your streak.'),
      h('div', { class: 'card' }, h('h2', null, 'Topics'), chips,
        h('div', { class: 'chip-actions' },
          h('button', { type: 'button', class: 'link-btn', onclick: function () { chips.setAll(CATS.map(function (c) { return c.id; })); } }, 'All topics'))),
      timerNote(),
      h('button', { type: 'button', class: 'btn primary big wide', onclick: function () {
        store.set('randomCats', sel);
        startSolo('random', pickRandom(QUESTIONS, sel.slice(), SOLO_LEN, Math.random));
      } }, 'Start run ▶'));
    show('setup', el);
  }
  function timerNote() {
    return h('p', { class: 'hint center' }, settings.timer ? 'Timer: ' + settings.timer + ' s per prompt (change it on the home screen).' : 'Timer is off (relaxed mode).');
  }
  function blitzSetup() {
    var cat = store.get('blitzCat', 'any');
    if (cat !== 'any' && !CMAP[cat]) cat = 'any';
    var select = h('select', { class: 'select', 'aria-label': 'Prompt' });
    function fill() {
      empty(select);
      select.appendChild(h('option', { value: 'random' }, '🎲 Surprise me'));
      QUESTIONS.filter(function (q) { return cat === 'any' || q.cat === cat; }).forEach(function (q) {
        select.appendChild(h('option', { value: q.id }, q.q + ' (' + q.answerCount + ')'));
      });
    }
    fill();
    var best = getBest();
    var el = h('div', { class: 'setup' },
      topbar('⚡ Blitz', home),
      h('p', { class: 'lead' }, 'One prompt, ' + BLITZ_SECS + ' seconds: name as many answers as you can. Every answer scores by rarity.'),
      h('div', { class: 'card' }, h('h2', null, 'Topic'),
        catChips(cat, false, function (c) { cat = c; fill(); }),
        h('h2', { class: 'mt' }, 'Prompt'), select),
      best.blitz ? h('p', { class: 'hint center' }, 'Your best blitz: ' + best.blitz + ' pts') : null,
      h('button', { type: 'button', class: 'btn primary big wide', onclick: function () {
        store.set('blitzCat', cat);
        var qid = select.value;
        if (qid === 'random' || !QMAP[qid]) {
          var pool = QUESTIONS.filter(function (q) { return cat === 'any' || q.cat === cat; });
          qid = pool[Math.floor(Math.random() * pool.length)].id;
        }
        startBlitz(qid, cat);
      } }, 'Start blitz ▶'));
    show('setup', el);
  }

  /* ---------- shared play layout (Solo + Blitz) ---------- */
  function answerInput(placeholder) {
    return h('input', { class: 'answer-input', type: 'text', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none',
      spellcheck: 'false', enterkeyhint: 'go', maxlength: '80', 'aria-label': 'Your answer', placeholder: placeholder || 'Type an answer…' });
  }
  function playShell(o) {
    var P = {};
    P.score = h('div', { class: 'tb-score', 'aria-live': 'polite' }, '0 pts');
    P.label = h('div', { class: 'tb-title' });
    P.top = h('div', { class: 'topbar' },
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Quit', onclick: o.onQuit }, '✕'), P.label, P.score);
    P.sv = o.savanna;
    P.cat = h('div', { class: 'q-cat' });
    P.prompt = h('h2', { class: 'q-text' });
    P.result = h('div', { class: 'q-result', 'aria-live': 'polite' });
    P.card = h('div', { class: 'q-card' }, P.cat, P.prompt, P.result);
    P.fill = h('div', { class: 'timer-fill' });
    P.num = h('div', { class: 'timer-num' });
    P.timerRow = h('div', { class: 'timer-row' }, h('div', { class: 'timer' }, P.fill), P.num);
    P.feedback = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
    P.input = answerInput();
    P.go = h('button', { type: 'submit', class: 'btn primary go-btn' }, 'Go');
    keepFocus(P.go);
    P.form = h('form', { class: 'answer-form', autocomplete: 'off', onsubmit: function (e) { e.preventDefault(); o.onSubmit(P.input.value); } }, P.input, P.go);
    P.actions = h('div', { class: 'play-actions' });
    P.extra = h('div', { class: 'play-extra' });
    P.root = h('div', { class: 'play ' + (o.cls || '') }, P.top, P.sv.el, P.card, P.timerRow, P.feedback, P.form, P.actions, P.extra);
    P.say = function (msg, kind) { P.feedback.textContent = msg || ''; P.feedback.className = 'feedback' + (kind ? ' ' + kind : ''); };
    return P;
  }
  function startTimer(secs, P, onEnd) {
    var total = secs * 1000, end = perfNow() + total, raf = 0, stopped = false, lastWhole = -1;
    P.timerRow.classList.remove('off', 'warn');
    function frame() {
      if (stopped) return;
      var left = Math.max(0, end - perfNow());
      P.fill.style.transform = 'scaleX(' + (left / total).toFixed(4) + ')';
      var whole = Math.ceil(left / 1000);
      if (whole !== lastWhole) {
        lastWhole = whole;
        P.num.textContent = whole + 's';
        var warn = left <= 5000;
        P.timerRow.classList.toggle('warn', warn);
        if (warn && whole > 0) Sound.countdown();
      }
      if (left <= 0) { stopped = true; onEnd(); return; }
      raf = requestAnimationFrame(frame);
    }
    frame();
    var t = { stop: function () { stopped = true; cancelAnimationFrame(raf); } };
    onLeave(t.stop);
    return t;
  }
  function countdown(P, done) {
    var n = 3;
    P.card.classList.add('count');
    function step() {
      if (!P.root.isConnected) return;
      if (n === 0) { P.card.classList.remove('count'); empty(P.result); done(); return; }
      empty(P.result).appendChild(h('div', { class: 'count-n' }, String(n)));
      Sound.countdown();
      n -= 1;
      setTimeout(step, 520);
    }
    step();
  }
  /* "Did you mean X?" — one tap submits the real name, which then matches exactly. */
  function offerSuggest(P, v, raw, submitFn) {
    P.say('', 'warn');
    add(P.feedback, [
      h('span', null, '🤔 “' + raw + '” — did you mean '),
      h('button', { type: 'button', class: 'suggest-btn', onclick: function () { P.input.value = v.suggest; submitFn(v.suggest); focusInput(P.input); } },
        v.display + ' ✓')
    ]);
  }
  function rejectMsg(v, raw) {
    if (v.reason === 'ambiguous') return '🤔 “' + raw + '” could be more than one answer — be more specific';
    if (v.reason === 'already') return '↺ Already got ' + (v.display || '“' + raw + '”');
    return '✗ “' + raw + '” isn\'t on the list';
  }

  /* ---------- Solo run ---------- */
  function startSolo(kind, qids) {
    var run = {
      kind: kind, date: dateKey(), timer: settings.timer,
      replay: kind === 'daily' && streakInfo().doneToday,
      rounds: qids.map(function (id) { return { qid: id, result: null, rejects: [], skipped: false }; }),
      total: 0
    };
    var idx = -1, phase = 'countdown', busy = false, timer = null, autoNext = null;
    var sv = Savanna({ goal: run.rounds.length * 1000 });
    var skipBtn = h('button', { type: 'button', class: 'btn ghost' }, run.timer ? 'Skip' : 'Give up');
    keepFocus(skipBtn);
    var P = playShell({ savanna: sv, cls: 'solo', onSubmit: submit, onQuit: function () { confirmQuit('Quit this run?', home); } });
    var hint = h('div', { class: 'hint' }, 'Enter ↵ to submit');
    skipBtn.addEventListener('click', skip);
    P.actions.appendChild(skipBtn);
    P.actions.appendChild(hint);
    P.label.textContent = kind === 'daily' ? "Today's run" : 'Random run';
    show('play', P.root);
    sv.set(0);
    onLeave(function () { clearTimeout(autoNext); if (timer) timer.stop(); });
    if (!run.timer) { P.timerRow.classList.add('off'); P.num.textContent = 'no timer'; }
    focusInput(P.input);
    countdown(P, nextRound);

    function stopTimer() { if (timer) { timer.stop(); timer = null; } }
    function nextRound() {
      clearTimeout(autoNext); autoNext = null;
      idx += 1;
      if (idx >= run.rounds.length) { finish(); return; }
      var r = run.rounds[idx], q = QMAP[r.qid];
      phase = 'asking';
      P.label.textContent = (kind === 'daily' ? "Today's run" : 'Random run') + ' · ' + (idx + 1) + '/' + run.rounds.length;
      P.cat.textContent = catLabel(CMAP[q.cat]);
      P.prompt.textContent = q.q;
      P.prompt.setAttribute('data-qid', q.id);
      P.card.className = 'q-card';
      empty(P.result);
      restartAnim(P.card, 'enter');
      P.say('');
      P.input.value = '';
      P.input.placeholder = 'Type an answer…';
      P.go.textContent = 'Go';
      skipBtn.textContent = run.timer ? 'Skip' : 'Give up';
      skipBtn.style.visibility = '';
      hint.textContent = 'Enter ↵ to submit';
      P.go.classList.remove('pulse-next');
      focusInput(P.input);
      if (run.timer) timer = startTimer(run.timer, P, timeUp);
    }
    function submit(raw) {
      if (phase === 'result') { if (Date.now() - resultAt > 600) nextRound(); return; }  // ignore a quick double-Enter
      raw = String(raw || '').trim();
      if (phase !== 'asking' || busy) return;
      if (!raw) { focusInput(P.input); return; }
      var r = run.rounds[idx];
      busy = true;
      api.checkAnswer(r.qid, raw, [], { confirm: true }).then(function (v) {
        busy = false;
        if (phase !== 'asking' || run.rounds[idx] !== r) return;
        if (v.ok) lockIn(r, v, raw);
        else if (v.reason === 'suggest') { offerSuggest(P, v, raw, submit); Sound.bad(); }
        else if (v.reason !== 'empty') {
          noteReject(r.rejects, raw, v.reason);
          P.say(rejectMsg(v, raw), 'bad');
          shake(P.input);
          Sound.bad();
          P.input.select();
        }
      });
    }
    function lockIn(r, v, raw) {
      stopTimer();
      phase = 'result';
      r.result = { answerId: v.answerId, display: v.display, tier: v.tier, points: v.points, fuzzy: !!v.fuzzy, raw: raw };
      run.total += v.points;
      P.score.textContent = fmtInt(run.total) + ' pts';
      P.card.classList.add('done', 'tier-' + v.tier);
      if (RARE_TIERS[v.tier]) P.card.classList.add('rare');
      empty(P.result);
      add(P.result, [
        h('div', { class: 'qr-name' }, v.display),
        badge(v.tier, v.points, true),
        v.fuzzy ? h('div', { class: 'qr-note' }, 'you typed “' + raw + '” — counted as ' + v.display) : null
      ]);
      if (RARE_TIERS[v.tier]) burst(P.card, v.tier);
      P.say('');
      Sound.good(v.tier);
      sv.runTo(run.total * M_PER_PT, v.tier);
      afterRound(RARE_TIERS[v.tier] ? 2300 : 1700);
    }
    function miss(title, note) {
      stopTimer();
      phase = 'result';
      P.card.classList.add('done', 'miss');
      empty(P.result);
      add(P.result, [h('div', { class: 'qr-name' }, title), h('div', { class: 'qr-note' }, note)]);
      P.say('');
    }
    function timeUp() {
      if (phase !== 'asking') return;
      timer = null;
      run.rounds[idx].timedOut = true;
      miss('⏰ Time\'s up!', '0 pts — all the answers are on the results screen');
      Sound.timeup();
      afterRound(1600);
    }
    function skip() {
      if (phase === 'result') { nextRound(); return; }
      if (phase !== 'asking') return;
      run.rounds[idx].skipped = true;
      miss(run.timer ? 'Skipped' : 'Gave up', '0 pts — all the answers are on the results screen');
      afterRound(1000);
    }
    // After an answer, time-up or skip, wait for the player: tap Next ▶ or press Enter when ready.
    var resultAt = 0;
    function afterRound() {
      var last = idx + 1 >= run.rounds.length;
      resultAt = Date.now();
      P.input.value = '';
      P.input.placeholder = 'Ready? Enter ↵ for ' + (last ? 'results' : 'the next prompt');
      P.go.textContent = last ? 'Results ▶' : 'Next ▶';
      P.go.classList.add('pulse-next');
      skipBtn.style.visibility = 'hidden';
      hint.textContent = last ? 'Tap Results ▶ when you\'re ready' : 'Take your time · tap Next ▶ when you\'re ready';
      focusInput(P.input);
    }
    function finish() {
      phase = 'done';
      run.squares = shareSquares(run.rounds.map(function (r) { return r.result ? r.result.tier : null; }));
      var best = getBest();
      run.prevBest = best.run || 0;
      run.newBest = !!run.timer && run.rounds.length === SOLO_LEN && run.total > (best.run || 0);
      if (run.newBest) setBest('run', run.total);
      if (run.kind === 'daily' && !run.replay) recordDaily(run);
      if (doc.activeElement && doc.activeElement.blur) doc.activeElement.blur();
      soloResults(run);
    }
  }

  function shareText(run) {
    var url = /^https?:$/.test(root.location.protocol) ? root.location.href.split('#')[0].split('?')[0] : '';
    var lines = [];
    if (run.kind === 'blitz') {
      lines.push('🦓 Zebra Blitz · ' + QMAP[run.qid].q + ' · ' + run.got.length + ' answer' + (run.got.length === 1 ? '' : 's') + ' · ' + run.total + ' pts');
      if (run.got.length) lines.push(shareSquares(run.got.slice(0, 40).map(function (g) { return g.tier; })) + (run.got.length > 40 ? '…' : ''));
    } else {
      var bits = [run.kind === 'daily' ? '🦓 Zebra Run ' + run.date : '🦓 Zebra Random run', run.total + ' pts', run.squares];
      if (!run.timer) bits.push('no timer');
      if (run.replay) bits.push('replay');
      lines.push(bits.join(' · '));
    }
    if (url) lines.push(url);
    return lines.join('\n');
  }

  /* ---------- results (shared bits) ---------- */
  function shownAliases(a) {
    var seen = [normalize(a.display)], out = [];
    a.aliases.forEach(function (al) {
      var k = normalize(al);
      if (out.length < 2 && k && seen.indexOf(k) === -1 && !/^\d+$/.test(k)) { seen.push(k); out.push(al); }
    });
    return out;
  }
  function renderAnswerList(box, list, mineIds) {
    empty(box);
    if (!list) { box.textContent = 'No answer list for this prompt.'; return; }
    var total = list.tiers.reduce(function (s, g) { return s + g.answers.length; }, 0);
    box.appendChild(h('div', { class: 'ans-count' }, total + ' answers that count, commonest → rarest'));
    list.tiers.forEach(function (g) {
      box.appendChild(h('div', { class: 'ans-group tier-' + g.tier },
        h('div', { class: 'ag-h' }, badge(g.tier), h('span', { class: 'ag-pts' }, g.points + ' pts · ' + g.answers.length)),
        h('div', { class: 'ag-list' }, g.answers.map(function (a) {
          var mine = mineIds.indexOf(a.answerId) !== -1, al = shownAliases(a);
          return h('span', { class: 'ans' + (mine ? ' mine' : '') + (g.tier === 'gem' ? ' gem' : '') },
            mine ? h('span', { class: 'sr' }, 'your answer: ') : null, a.display,
            al.length ? h('small', null, ' · ' + al.join(', ')) : null);
        }))));
    });
  }
  function answersToggle(qid, mineIds) {
    var box = h('div', { class: 'ans-box', hidden: true });
    var loaded = false;
    var btn = h('button', { type: 'button', class: 'link-btn', 'aria-expanded': 'false' }, 'Show answers ▾');
    btn.addEventListener('click', function () {
      var open = box.hidden;
      box.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Hide answers ▴' : 'Show answers ▾';
      if (open && !loaded) {
        loaded = true;
        box.textContent = 'Loading…';
        api.getAnswerList(qid).then(function (list) { renderAnswerList(box, list, mineIds); });
      }
    });
    return h('div', { class: 'ans-wrap' }, btn, box);
  }
  function rejectList(qid, rejects) {
    if (!rejects.length) return null;
    return h('div', { class: 'rejects' },
      h('div', { class: 'rj-h' }, 'Not accepted — think it should be?'),
      rejects.map(function (rj) {
        var btn = h('button', { type: 'button', class: 'mini-btn' });
        function paint() {
          var on = hasSuggestion(qid, rj.raw);
          btn.textContent = on ? '✓ Suggested' : '👍 That should count';
          btn.classList.toggle('on', on);
          btn.setAttribute('aria-pressed', String(on));
        }
        btn.addEventListener('click', function () { toggleSuggestion(qid, rj.raw); paint(); paintSuggestBoxes(); });
        paint();
        return h('div', { class: 'rj' }, h('span', { class: 'rj-raw' }, '“' + rj.raw + '”'), btn);
      }));
  }

  function soloResults(run) {
    var n = run.rounds.length;
    var sv = Savanna({ goal: n * 1000, cls: 'res-sv' });
    var tags = [];
    if (run.kind === 'daily') tags.push(prettyDate(run.date));
    if (!run.timer) tags.push('no timer');
    if (run.replay) tags.push('practice replay');
    var bestTier = null;
    run.rounds.forEach(function (r) {
      if (r.result && (!bestTier || LIST_ORDER.indexOf(r.result.tier) > LIST_ORDER.indexOf(bestTier))) bestTier = r.result.tier;
    });
    function again() {
      if (run.kind === 'daily') startSolo('daily', dailyPicks(QUESTIONS, CATS, dateKey()));
      else randomSetup();
    }
    var el = h('div', { class: 'results' },
      topbar(run.kind === 'daily' ? "Today's run" : 'Random run', home),
      h('div', { class: 'card res-head' },
        h('div', { class: 'res-score' }, h('span', { class: 'big' }, fmtInt(run.total)), h('span', { class: 'of' }, ' / ' + n * 100 + ' pts')),
        h('div', { class: 'res-sub' }, fmtInt(run.total * M_PER_PT) + ' m galloped' + (tags.length ? ' · ' + tags.join(' · ') : '')),
        run.newBest ? h('div', { class: 'new-best' }, '🏆 New best!') : null,
        squaresRow(run.rounds.map(function (r) { return r.result ? r.result.tier : null; })),
        h('div', { class: 'btn-row center' },
          h('button', { type: 'button', class: 'btn primary', onclick: function () { copyText(shareText(run), 'Copied — paste it to your friends'); } }, 'Share 📋'),
          h('button', { type: 'button', class: 'btn', onclick: again }, run.kind === 'daily' ? 'Replay' : 'New run'),
          h('button', { type: 'button', class: 'btn ghost', onclick: home }, 'Home'))),
      sv.el,
      h('h2', { class: 'sec-h' }, 'Your answers'),
      h('div', { class: 'rounds' }, run.rounds.map(function (r, i) { return roundCard(r, i); })),
      suggestBox(),
      h('div', { class: 'btn-row center' }, h('button', { type: 'button', class: 'btn ghost', onclick: home }, '← Home')));
    show('results', el);
    sv.set(0);
    if (run.total) setTimeout(function () { sv.runTo(run.total * M_PER_PT, bestTier); }, 350);
  }
  function roundCard(r, i) {
    var q = QMAP[r.qid], res = r.result;
    return h('div', { class: 'card round-card' + (res ? ' tier-' + res.tier : ' missed') },
      h('div', { class: 'rc-top' }, h('span', { class: 'rc-n' }, String(i + 1)), h('span', { class: 'rc-cat' }, catLabel(CMAP[q.cat])),
        h('span', { class: 'rc-pts' }, res ? '+' + res.points : '0')),
      h('div', { class: 'rc-q' }, q.q),
      res ? h('div', { class: 'rc-ans' }, h('b', null, res.display), badge(res.tier),
        res.fuzzy ? h('span', { class: 'rc-typed' }, 'you typed “' + res.raw + '”') : null)
        : h('div', { class: 'rc-ans miss' }, r.skipped ? 'Skipped — no answer' : 'Time ran out — no answer'),
      rejectList(r.qid, r.rejects),
      answersToggle(r.qid, res ? [res.answerId] : []));
  }

  /* ---------- Blitz ---------- */
  function startBlitz(qid, cat) {
    var q = QMAP[qid];
    var run = { kind: 'blitz', qid: qid, cat: cat, got: [], rejects: [], total: 0, date: dateKey() };
    var phase = 'countdown', busy = false, timer = null, flashT = null;
    var sv = Savanna({});
    var gotList = h('div', { class: 'got-list' });
    var gotHead = h('h3', { class: 'got-h' }, 'Your answers will appear here');
    var doneBtn = h('button', { type: 'button', class: 'btn ghost', onclick: function () { if (phase === 'asking') end(); } }, 'Finish early');
    var P = playShell({ savanna: sv, cls: 'blitz', onSubmit: submit, onQuit: function () { confirmQuit('Quit this blitz?', home); } });
    var flash = h('div', { class: 'q-flash', 'aria-live': 'polite' });
    P.card.insertBefore(flash, P.result);
    P.label.textContent = '⚡ Blitz';
    P.actions.appendChild(doneBtn);
    P.actions.appendChild(h('div', { class: 'hint' }, 'Enter ↵ to submit'));
    P.extra.appendChild(gotHead);
    P.extra.appendChild(gotList);
    show('play', P.root);
    sv.set(0);
    onLeave(function () { clearTimeout(flashT); if (timer) timer.stop(); });
    P.fill.style.transform = 'scaleX(1)';
    P.num.textContent = BLITZ_SECS + 's';
    focusInput(P.input);
    countdown(P, function () {
      phase = 'asking';
      P.cat.textContent = catLabel(CMAP[q.cat]);
      P.prompt.textContent = q.q;
      P.prompt.setAttribute('data-qid', q.id);
      restartAnim(P.card, 'enter');
      focusInput(P.input);
      timer = startTimer(BLITZ_SECS, P, end);
    });
    function submit(raw) {
      raw = String(raw || '').trim();
      if (phase !== 'asking' || busy || !raw) return;
      busy = true;
      api.checkAnswer(qid, raw, run.got.map(function (g) { return g.answerId; }), { confirm: true }).then(function (v) {
        busy = false;
        if (phase !== 'asking') return;
        if (v.reason === 'suggest') { offerSuggest(P, v, raw, submit); return; }
        if (v.ok) {
          var g = { answerId: v.answerId, display: v.display, tier: v.tier, points: v.points, fuzzy: !!v.fuzzy, raw: raw };
          run.got.push(g);
          run.total += v.points;
          P.score.textContent = fmtInt(run.total) + ' pts';
          P.input.value = '';
          P.say(v.fuzzy ? 'Counted “' + raw + '” as ' + v.display : '', 'ok');
          empty(flash);
          add(flash, [h('span', { class: 'qf-name' }, v.display), badge(v.tier, v.points)]);
          restartAnim(flash, 'show');
          clearTimeout(flashT);
          flashT = setTimeout(function () { flash.classList.remove('show'); }, 1800);
          if (RARE_TIERS[v.tier]) burst(P.card, v.tier, 10);
          Sound.good(v.tier);
          sv.runTo(run.total * M_PER_PT, v.tier);
          gotHead.textContent = run.got.length + ' answer' + (run.got.length === 1 ? '' : 's');
          gotList.insertBefore(h('span', { class: 'got tier-' + v.tier }, v.display, h('small', null, ' +' + v.points)), gotList.firstChild);
        } else if (v.reason !== 'empty') {
          if (v.reason !== 'already') { noteReject(run.rejects, raw, v.reason); Sound.bad(); }
          P.say(rejectMsg(v, raw), v.reason === 'already' ? 'warn' : 'bad');
          shake(P.input);
          P.input.select();
        }
      });
    }
    function end() {
      if (phase === 'done') return;
      phase = 'done';
      if (timer) { timer.stop(); timer = null; }
      var best = getBest();
      run.prevBest = best.blitz || 0;
      run.newBest = run.total > (best.blitz || 0);
      if (run.newBest) setBest('blitz', run.total);
      if (doc.activeElement && doc.activeElement.blur) doc.activeElement.blur();
      Sound.timeup();
      blitzResults(run);
    }
  }
  function blitzResults(run) {
    var q = QMAP[run.qid];
    var sv = Savanna({ cls: 'res-sv' });
    var bestTier = null;
    run.got.forEach(function (g) { if (!bestTier || LIST_ORDER.indexOf(g.tier) > LIST_ORDER.indexOf(bestTier)) bestTier = g.tier; });
    var counts = {};
    run.got.forEach(function (g) { counts[g.tier] = (counts[g.tier] || 0) + 1; });
    var el = h('div', { class: 'results' },
      topbar('⚡ Blitz results', home),
      h('div', { class: 'card res-head' },
        h('div', { class: 'res-q' }, catLabel(CMAP[q.cat]), h('b', null, q.q)),
        h('div', { class: 'res-score' }, h('span', { class: 'big' }, fmtInt(run.total)), h('span', { class: 'of' }, ' pts')),
        h('div', { class: 'res-sub' }, run.got.length + ' of ' + q.answerCount + ' answers · ' + fmtInt(run.total * M_PER_PT) + ' m galloped'),
        run.newBest && run.total ? h('div', { class: 'new-best' }, '🏆 New best blitz!') : null,
        h('div', { class: 'tier-counts' }, LIST_ORDER.filter(function (t) { return counts[t]; }).map(function (t) {
          return h('span', { class: 'tc' }, badge(t), h('b', { class: 'tc-n' }, '×' + counts[t]));
        })),
        h('div', { class: 'btn-row center' },
          h('button', { type: 'button', class: 'btn primary', onclick: function () { copyText(shareText(run), 'Copied — paste it to your friends'); } }, 'Share 📋'),
          h('button', { type: 'button', class: 'btn', onclick: function () { startBlitz(run.qid, run.cat); } }, 'Same prompt'),
          h('button', { type: 'button', class: 'btn', onclick: blitzSetup }, 'New prompt'),
          h('button', { type: 'button', class: 'btn ghost', onclick: home }, 'Home'))),
      sv.el,
      h('div', { class: 'card' },
        h('h2', null, 'You named ' + run.got.length),
        run.got.length ? h('div', { class: 'got-list' }, run.got.map(function (g) {
          return h('span', { class: 'got tier-' + g.tier }, g.display, h('small', null, ' +' + g.points));
        })) : h('p', { class: 'muted' }, 'Nothing this time — have a look at the answers below.'),
        rejectList(run.qid, run.rejects),
        answersToggle(run.qid, run.got.map(function (g) { return g.answerId; }))),
      suggestBox());
    show('results', el);
    sv.set(0);
    if (run.total) setTimeout(function () { sv.runTo(run.total * M_PER_PT, bestTier); }, 350);
  }

  /* ======================================================================
   * Party (pass-and-play). Party.state is only ever replaced by partyReduce().
   * ==================================================================== */
  var Party = {
    state: null,
    myPlayerId: null,   // null = pass-and-play (whoever holds the phone is the current player)
    isHost: true,       // the host runs the fuse ticks and checks answers
    canControl: true,   // may press Start / Next prompt
    cfg: null,
    onState: null,      // host hook, e.g. broadcast(state)
    send: function (action) { return partyHostApply(action); }
  };
  function partyHostApply(action) {
    var s = Party.state;
    if (!s || !action) return;
    if (action.type === 'answer' && !action.verdict) {
      var promptAt = s.prompt, turnAt = s.turnNo;
      api.checkAnswer(s.prompt, action.raw, s.used).then(function (v) {
        var cur = Party.state;
        if (!cur || cur.prompt !== promptAt || cur.turnNo !== turnAt) return; // the turn moved on meanwhile
        partyCommit(partyReduce(cur, { type: 'answer', playerId: action.playerId, raw: action.raw, verdict: v, now: Date.now() }));
      });
      return;
    }
    var a = {};
    for (var k in action) a[k] = action[k];
    if (typeof a.now !== 'number') a.now = Date.now();
    partyCommit(partyReduce(s, a));
  }
  function partyCommit(next) {
    if (!next || next === Party.state) return;
    Party.state = next;
    if (Party.onState) { try { Party.onState(next); } catch (e) { /* ignore */ } }
    renderParty(next, Party.myPlayerId);
  }

  var BOMB_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
    '<path d="M42 17 C46 9 52 7 56 9" stroke="#8b6b3d" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<rect x="33" y="14" width="12" height="9" rx="2" transform="rotate(38 39 18.5)" fill="#4a4a55"/>' +
    '<circle cx="28" cy="37" r="20" fill="#22222a" stroke="#000" stroke-width="1"/>' +
    '<ellipse cx="20" cy="29" rx="6" ry="4" transform="rotate(-35 20 29)" fill="#fff" opacity=".3"/>' +
    '<g class="spark"><path d="M56 1 L58.5 6.5 L64 5.5 L60 10 L63 15.5 L57 13 L53 17.5 L53 11.5 L47.5 10 L53 7.5 Z" fill="#ffcf3f"/>' +
    '<circle cx="56" cy="9.5" r="2.4" fill="#fff"/></g></svg>';
  function burstSVG() {
    var pts = [];
    for (var i = 0; i < 36; i++) {
      var a = Math.PI * 2 * i / 36, r = i % 2 ? 48 : (i % 4 ? 30 : 36);
      pts.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1));
    }
    return '<svg viewBox="0 0 100 100" class="pop-burst" aria-hidden="true"><polygon points="' + pts.join(' ') + '" fill="#ffe14d" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  }

  function partySetup() {
    if (Online.active) leaveOnline();
    var saved = store.get('partyNames', null);
    var names = Array.isArray(saved) ? saved.filter(function (n) { return typeof n === 'string'; }).slice(0, 10) : [];
    while (names.length < 3 && !Array.isArray(saved)) names.push('');
    while (names.length < 2) names.push('');
    var lives = [1, 2, 3, 4, 5].indexOf(store.get('partyLives', 3)) !== -1 ? store.get('partyLives', 3) : 3;
    var cats = (store.get('partyCats', null) || []).filter(function (id) { return CMAP[id]; });
    if (!cats.length) cats = CATS.map(function (c) { return c.id; });
    var list = h('div', { class: 'plist' });
    var addBtn = h('button', { type: 'button', class: 'btn ghost wide', onclick: function () {
      if (names.length >= 10) return;
      names.push('');
      draw();
      var ins = list.querySelectorAll('input');
      ins[ins.length - 1].focus();
    } }, '+ Add player');
    function draw() {
      empty(list);
      names.forEach(function (n, i) {
        var inp = h('input', { type: 'text', maxlength: '18', placeholder: 'Player ' + (i + 1), 'aria-label': 'Player ' + (i + 1) + ' name',
          autocomplete: 'off', autocapitalize: 'words', enterkeyhint: 'next', spellcheck: 'false' });
        inp.value = n;
        inp.addEventListener('input', function () { names[i] = inp.value; });
        inp.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          var ins = list.querySelectorAll('input');
          if (ins[i + 1]) ins[i + 1].focus(); else inp.blur();
        });
        list.appendChild(h('div', { class: 'prow', style: { '--pc': PLAYER_COLORS[i] } },
          h('span', { class: 'dot', 'aria-hidden': 'true' }), inp,
          names.length > 2 ? h('button', { type: 'button', class: 'icon-btn small', 'aria-label': 'Remove player ' + (i + 1), onclick: function () { names.splice(i, 1); draw(); } }, '✕') : null));
      });
      addBtn.disabled = names.length >= 10;
      addBtn.textContent = names.length >= 10 ? 'Max 10 players' : '+ Add player';
    }
    draw();
    var el = h('div', { class: 'setup' },
      topbar('🎉 Party', home),
      h('p', { class: 'lead' }, 'Hot potato for 2–10 people with one phone. Answer, then pass the phone on — don\'t be holding the bomb when it pops!'),
      h('div', { class: 'card' }, h('h2', null, 'Players'), list, addBtn),
      h('div', { class: 'card' }, h('h2', null, 'Lives each'),
        seg('Lives each', [1, 2, 3, 4, 5].map(function (n) { return { label: String(n), value: n }; }), lives, function (v) { lives = v; }),
        h('h2', { class: 'mt' }, 'Topics'), catChips(cats, true, function (c) { cats = c; })),
      h('details', { class: 'card how' }, h('summary', null, 'Party rules'),
        h('ul', null,
          h('li', null, 'One shared prompt. The player whose name is showing types an answer.'),
          h('li', null, 'Right and new → the bomb passes to the next player. Wrong → try again, the fuse keeps burning.'),
          h('li', null, 'The fuse is hidden (10–30 s) and carries over between turns (never less than 8 s for the next player). When it pops, the holder loses a ♥ and a new prompt starts.'),
          h('li', null, 'Rare answers fill your meter (Rare +1, Zebra +2, Unicorn +3). Full meter (3) = +1 ♥.'),
          h('li', null, 'Answer not on our list but the table agrees? Tap ✋ Accept anyway — it counts as Textbook.'),
          h('li', null, 'Last player standing wins.'))),
      h('div', { class: 'card online-card' },
        h('h2', null, '🌐 Online: everyone on their own phone'),
        h('p', { class: 'muted small' }, 'The host\'s lives and topics above are used. Friends join with a 4-letter code.'),
        h('div', { class: 'online-btns' },
          h('button', { type: 'button', class: 'btn', onclick: function () {
            store.set('partyLives', lives); store.set('partyCats', cats);
            onlineScreen('host', { lives: lives, cats: cats.slice() });
          } }, '📡 Host a room'),
          h('button', { type: 'button', class: 'btn', onclick: function () { onlineScreen('join'); } }, '🔑 Join a room'))),
      h('button', { type: 'button', class: 'btn primary big wide', onclick: function () {
        var clean_ = names.map(function (n) { return String(n || '').trim().slice(0, 18); });
        store.set('partyNames', clean_);
        store.set('partyLives', lives);
        store.set('partyCats', cats);
        startParty({ players: clean_.map(function (n, i) { return { name: n || 'Player ' + (i + 1) }; }), lives: lives, cats: cats.slice() });
      } }, 'Start party ▶'));
    show('setup', el);
  }

  function startParty(cfg) {
    var pool = QUESTIONS.filter(function (q) { return cfg.cats.indexOf(q.cat) !== -1; });
    var st = createPartyState({
      players: cfg.players.map(function (p, i) { return { id: 'p' + (i + 1), name: p.name, color: PLAYER_COLORS[i % PLAYER_COLORS.length] }; }),
      lives: cfg.lives,
      seed: Math.floor(Math.random() * 4294967296) >>> 0,
      pool: pool
    });
    Party.state = st;
    Party.cfg = cfg;
    Party.myPlayerId = null;
    Party.isHost = true;
    Party.canControl = true;
    buildPartyScreen();
    partyHostApply({ type: 'start' });
  }

  var partyUI = null, wakeLock = null;
  function keepAwake(on) {
    try {
      if (on && !wakeLock && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }, function () {});
      else if (!on && wakeLock) { wakeLock.release(); wakeLock = null; }
    } catch (e) { /* ignore */ }
  }
  function buildPartyScreen() {
    var U = {};
    U.title = h('div', { class: 'tb-title' }, 'Party');
    U.top = h('div', { class: 'topbar' },
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Quit party', onclick: function () {
        if (Party.state && Party.state.phase === 'over') partySetup(); else confirmQuit('End this party game?', partySetup);
      } }, '✕'),
      U.title, soundSwitch('icon-btn sound-btn'));
    U.players = h('div', { class: 'p-players', role: 'list', 'aria-label': 'Players' });
    U.bomb = h('div', { class: 'p-bomb' });
    U.bomb.innerHTML = BOMB_SVG;
    U.name = h('div', { class: 'p-name' });
    U.sub = h('div', { class: 'p-sub' });
    U.turn = h('div', { class: 'p-turn' }, U.bomb, h('div', { class: 'p-who' }, U.name, U.sub));
    U.cat = h('div', { class: 'q-cat' });
    U.prompt = h('h2', { class: 'q-text' });
    U.card = h('div', { class: 'q-card p-card' }, U.cat, U.prompt);
    U.status = h('div', { class: 'p-status', role: 'status', 'aria-live': 'polite' });
    U.hand = h('button', { type: 'button', class: 'btn hand-btn', hidden: true, onclick: function () {
      var s = Party.state; if (!s) return;
      var cur = s.players[s.turn];
      Party.send({ type: 'acceptAnyway', playerId: Party.myPlayerId || cur.id });
      focusInput(U.input);
    } }, '✋ Accept anyway');
    keepFocus(U.hand);
    U.input = answerInput();
    U.go = h('button', { type: 'submit', class: 'btn primary go-btn' }, 'Go');
    keepFocus(U.go);
    U.form = h('form', { class: 'answer-form', autocomplete: 'off', onsubmit: function (e) { e.preventDefault(); partySubmit(); } }, U.input, U.go);
    U.meter = h('div', { class: 'p-meter' });
    U.said = h('div', { class: 'p-said' });
    U.overlay = h('div', { class: 'overlay', hidden: true });
    U.root = h('div', { class: 'party-play' }, U.top, U.players, U.turn, U.card, U.status, U.hand, U.form, U.meter, U.said, U.overlay);
    show('party', U.root);
    partyUI = U;
    U.lastLogN = Party.state ? Party.state.logN : 0;
    U.lastTurnNo = -1;
    U.ovKey = '';
    U.beatT = null;
    var tickId = setInterval(function () {
      if (Party.isHost && Party.state && Party.state.phase === 'playing') partyHostApply({ type: 'tick' });
    }, 100);
    keepAwake(true);
    onLeave(function () { clearInterval(tickId); clearTimeout(U.beatT); clearTimeout(U.flashT); keepAwake(false); partyUI = null; });
  }
  function partySubmit() {
    var U = partyUI, s = Party.state;
    if (!U || !s || s.phase !== 'playing') return;
    var cur = s.players[s.turn];
    if (Party.myPlayerId && cur.id !== Party.myPlayerId) return;
    var raw = U.input.value.trim();
    if (!raw) { focusInput(U.input); return; }
    Party.send({ type: 'answer', playerId: cur.id, raw: raw });
  }
  function playerById(state, id) {
    for (var i = 0; i < state.players.length; i++) if (state.players[i].id === id) return state.players[i];
    return null;
  }
  function nameTag(p, big) {
    return h('span', { class: 'name-tag' + (big ? ' big' : ''), style: { '--pc': p ? p.color : '#888' } }, p ? p.name : '?');
  }
  function beatLoop() {
    var U = partyUI, s = Party.state;
    if (!U || !s || s.phase !== 'playing') { if (U) U.beatT = null; return; }
    restartAnim(U.bomb, 'beat');
    if (settings.sound) Sound.tick();
    var nowT = onlineNow();
    var elapsed = (nowT - (s.fuseStart || nowT)) / 1000;
    var base = Math.max(300, 1000 - elapsed * 30);
    var d = Math.random() < 0.18 ? 170 + Math.random() * 170 : base * (0.55 + Math.random() * 0.75);
    U.beatT = setTimeout(beatLoop, d);
  }
  function setStatus(U, node, kind) {
    empty(U.status);
    U.status.className = 'p-status' + (kind ? ' ' + kind : '');
    if (node) add(U.status, node);
  }
  function partyEvent(e, state) {
    var U = partyUI, p = e.playerId ? playerById(state, e.playerId) : null;
    switch (e.type) {
      case 'accept':
      case 'hand':
        setStatus(U, h('div', { class: 'flash-line', style: { '--pc': p ? p.color : '#888' } },
          nameTag(p), ' ', h('b', null, e.display), ' ', e.type === 'hand' ? h('span', { class: 'badge tier-t2' }, '✋ house rule +' + e.points) : badge(e.tier, e.points),
          e.fuzzy && e.raw ? h('span', { class: 'muted small' }, ' (typed “' + e.raw + '”)') : null), 'ok');
        restartAnim(U.status, 'flash');
        Sound.good(e.tier);
        if (RARE_TIERS[e.tier]) burst(U.card, e.tier, 12);
        break;
      case 'reject':
        setStatus(U, rejectMsg({ reason: e.reason }, e.raw), 'bad');
        shake(U.input);
        Sound.bad();
        if (U.input.value.trim() === e.raw) U.input.select();
        break;
      case 'already':
        setStatus(U, '↺ Already said: ' + (e.display || e.raw), 'warn');
        shake(U.input);
        if (U.input.value.trim() === e.raw) U.input.select();
        break;
      case 'life':
        setStatus(U, [U.status.firstChild ? U.status.firstChild : null, h('div', { class: 'life-line' }, '❤️ Meter full — +1 life for ', nameTag(p), '!')], 'ok');
        Sound.life();
        break;
      case 'exhausted':
        toast('Every answer found! New prompt.');
        break;
      case 'prompt':
        setStatus(U, null);
        break;
      case 'pop':
        setStatus(U, null);
        Sound.pop();
        try { if (navigator.vibrate) navigator.vibrate([90, 50, 200]); } catch (err) { /* ignore */ }
        break;
    }
  }

  /* Draws the whole party screen from `state`. myPlayerId: null for pass-and-play, else this device's player. */
  function renderParty(state, myPlayerId) {
    var U = partyUI;
    if (!U || !state) return;
    var cur = state.players[state.turn] || state.players[0];
    var playing = state.phase === 'playing';
    var mine = myPlayerId == null || (!!cur && cur.id === myPlayerId);
    var canAnswer = playing && mine;
    var q = state.prompt ? QMAP[state.prompt] : null;

    U.title.textContent = state.promptNo ? 'Party · prompt ' + state.promptNo : 'Party';
    var many = state.players.length > 5;
    U.players.classList.toggle('many', many);
    empty(U.players);
    state.players.forEach(function (p, i) {
      var off = Online.active && Online.off.indexOf(p.id) !== -1;
      U.players.appendChild(h('div', { role: 'listitem', class: 'pchip' + (i === state.turn && playing ? ' cur' : '') + (p.out ? ' out' : '') + (off ? ' offline' : '') +
        (Online.active && p.id === myPlayerId ? ' me' : ''), style: { '--pc': safeColor(p.color) } },
        h('span', { class: 'pc-dot', 'aria-hidden': 'true' }), h('span', { class: 'pc-name' }, p.name + (off ? ' 📴' : '')),
        h('span', { class: 'pc-lives', 'aria-label': p.out ? 'out' : p.lives + ' lives' }, p.out ? 'out' : (many ? '♥' + p.lives : hearts(p.lives))),
        p.meter && !p.out ? h('span', { class: 'pc-meter', 'aria-label': 'meter ' + p.meter }, new Array(p.meter + 1).join('•')) : null));
    });
    var curChip = U.players.children[state.turn];
    if (curChip && U.players.scrollWidth > U.players.clientWidth) {
      var left = Math.max(0, curChip.offsetLeft - (U.players.clientWidth - curChip.offsetWidth) / 2);
      try { U.players.scrollTo({ left: left, behavior: reduced() ? 'auto' : 'smooth' }); } catch (e) { U.players.scrollLeft = left; }
    }

    U.turn.style.setProperty('--pc', safeColor(cur.color));
    U.name.textContent = cur.name;
    U.sub.textContent = playing ? (mine ? 'your turn — name one!' : 'is answering…') : '';
    U.turn.classList.toggle('live', playing);
    U.cat.textContent = q ? catLabel(CMAP[q.cat]) : '';
    U.prompt.textContent = q ? q.q : '';
    if (q) U.prompt.setAttribute('data-qid', q.id);

    U.input.disabled = !canAnswer;
    U.go.disabled = !canAnswer;
    U.input.placeholder = canAnswer ? cur.name + ', type an answer…' : (playing ? 'Waiting for ' + cur.name + '…' : '');
    var turnChanged = state.turnNo !== U.lastTurnNo;
    if (turnChanged) {
      U.lastTurnNo = state.turnNo;
      U.input.value = '';
      if (playing) restartAnim(U.turn, 'swap');
    }

    var fresh = state.log.filter(function (e) { return e.n > U.lastLogN; });
    U.lastLogN = state.logN;
    fresh.forEach(function (e) { partyEvent(e, state); });

    var r = state.lastReject;
    var acceptable = playing && !!r && r.playerId === cur.id && r.turnNo === state.turnNo &&
      (r.reason === 'none' || r.reason === 'ambiguous') && state.usedCustom.indexOf(r.key) === -1;
    var showHand = Online.active ? (acceptable && !mine) : (acceptable && canAnswer);
    U.hand.hidden = !showHand;
    if (showHand) U.hand.textContent = (Online.active ? '✋ Let “' : '✋ Accept “') + (r.raw.length > 24 ? r.raw.slice(0, 23) + '…' : r.raw) +
      (Online.active ? '” count for ' + cur.name : '” anyway');
    if (Online.active && mine && playing && turnChanged) { try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) { /* ignore */ } }

    empty(U.meter);
    if (playing || state.phase === 'popped') {
      var pips = [];
      for (var i = 0; i < PARTY_RULES.meterFull; i++) pips.push(h('span', { class: 'pip' + (i < cur.meter ? ' on' : '') }));
      add(U.meter, [h('span', { class: 'pm-label' }, cur.name + '\'s rare meter'), h('span', { class: 'pips' }, pips),
        h('span', { class: 'pm-hint' }, cur.lives >= state.maxLives ? 'max lives' : 'full = +1 ♥')]);
    }

    empty(U.said);
    if (state.said.length) {
      add(U.said, [h('div', { class: 'said-h' }, 'Said this prompt (' + state.said.length + ')'),
        h('div', { class: 'said-list' }, state.said.slice().reverse().map(function (sd) {
          var sp = playerById(state, sd.playerId);
          return h('span', { class: 'said tier-' + sd.tier, style: { '--pc': sp ? sp.color : '#888' } },
            sd.hand ? '✋ ' : TIERS[sd.tier].icon + ' ', sd.display);
        }))]);
    }

    if (playing && !U.beatT) U.beatT = setTimeout(beatLoop, 250);
    renderPartyOverlay(state);
    if (canAnswer && turnChanged && U.overlay.hidden) focusInput(U.input);
  }

  function partyRanking(state) {
    return state.players.slice().sort(function (a, b) {
      if (state.winner === a.id) return -1;
      if (state.winner === b.id) return 1;
      if (a.out !== b.out) return a.out ? 1 : -1;
      if (a.out && b.out && a.outRank !== b.outRank) return b.outRank - a.outRank;
      return b.points - a.points;
    });
  }
  function renderPartyOverlay(state) {
    var U = partyUI, ph = state.phase;
    if (ph === 'playing' || ph === 'lobby') { U.overlay.hidden = true; U.ovKey = ''; return; }
    var lastPop = null;
    for (var i = state.log.length - 1; i >= 0; i--) if (state.log[i].type === 'pop') { lastPop = state.log[i]; break; }
    var key = ph + '|' + state.promptNo + '|' + (lastPop ? lastPop.n : '');
    if (key === U.ovKey) return;
    U.ovKey = key;
    empty(U.overlay);
    U.overlay.hidden = false;
    U.overlay.className = 'overlay ov-' + ph;
    if (doc.activeElement && doc.activeElement.blur) doc.activeElement.blur();
    var nextBtn = function (label, delay) {
      var b = h('button', { type: 'button', class: 'btn primary big wide', disabled: !Party.canControl || delay > 0 ? true : null, onclick: function () {
        Party.send({ type: 'nextPrompt' });
        if (partyUI) focusInput(partyUI.input);
      } }, label);
      if (delay > 0 && Party.canControl) setTimeout(function () { b.disabled = false; b.focus(); }, delay);
      return b;
    };

    if (ph === 'ready') {
      var first = state.players[state.turn];
      add(U.overlay, h('div', { class: 'ov-card' },
        h('div', { class: 'ov-bomb', 'aria-hidden': 'true' }), h('h2', null, 'Ready?'),
        h('p', null, Online.active ? 'First up:' : 'Pass the phone to'), nameTag(first, true),
        h('p', { class: 'muted' }, 'Name an answer to pass the bomb on. The fuse is hidden — don\'t be holding it when it pops!'),
        nextBtn('Start ▶', 0)));
      U.overlay.querySelector('.ov-bomb').innerHTML = BOMB_SVG;
      var sb = U.overlay.querySelector('.btn'); if (sb) sb.focus();
    } else if (ph === 'popped' && lastPop) {
      var victim = playerById(state, lastPop.playerId), next = state.players[state.turn];
      var gemLine = h('p', { class: 'gem-line' });
      var lost = [];
      for (var k = 0; k < lastPop.livesLeft; k++) lost.push(h('span', { class: 'hrt' }, '♥'));
      lost.push(h('span', { class: 'hrt broken' }, '♥'));
      add(U.overlay, h('div', { class: 'pop-wrap' },
        h('div', { class: 'pop-head' }, h('div', { class: 'pop-burst-wrap' }), h('div', { class: 'pop-word' }, 'POP!')),
        h('div', { class: 'ov-card pop-card' },
          h('div', { class: 'pop-who' }, nameTag(victim, true), h('div', null, lastPop.out ? 'is out! 💀' : 'loses a life')),
          h('div', { class: 'pop-hearts', 'aria-label': lastPop.livesLeft + ' lives left' }, lost),
          gemLine,
          state.gameOver ? nextBtn('See who won 🏆', 900)
            : [h('p', { class: 'next-up' }, 'New prompt · ', nameTag(next), ' starts'), nextBtn('Next prompt ▶', 900)])));
      U.overlay.querySelector('.pop-burst-wrap').innerHTML = burstSVG();
      if (lastPop.prompt) {
        api.getAnswerList(lastPop.prompt).then(function (list) {
          if (!list) return;
          var g = list.tiers.filter(function (t) { return t.tier === 'gem'; })[0];
          if (g && g.answers[0]) add(gemLine, ['🦄 The Unicorn answer was ', h('b', null, g.answers[0].display)]);
        });
      }
    } else if (ph === 'over') {
      var win = state.winner ? playerById(state, state.winner) : null;
      var rows = partyRanking(state).map(function (p, i) {
        return h('tr', { class: p.id === state.winner ? 'win' : '' },
          h('td', null, String(i + 1)), h('td', { class: 'name' }, nameTag(p)),
          h('td', null, p.out ? '–' : hearts(p.lives)), h('td', null, String(p.points)), h('td', null, String(p.rare)),
          h('td', null, p.hands ? '✋' + p.hands : ''));
      });
      var card = h('div', { class: 'ov-card over-card' },
        h('div', { class: 'trophy', 'aria-hidden': 'true' }, '🏆'),
        h('h2', null, win ? nameTag(win, true) : 'Nobody', ' wins!'),
        h('table', { class: 'scoreboard' },
          h('thead', null, h('tr', null, h('th', null, '#'), h('th', { class: 'name' }, 'Player'), h('th', null, '♥'), h('th', null, 'Pts'),
            h('th', { title: 'Rare, Zebra and Unicorn answers' }, 'Rare'), h('th', { title: 'Accepted by house rule' }, '✋'))),
          h('tbody', null, rows)),
        Online.active ? h('div', { class: 'btn-col' },
          Online.role === 'host'
            ? h('button', { type: 'button', class: 'btn primary big wide', onclick: onlineRestart }, 'Play again ▶')
            : h('p', { class: 'muted' }, 'Waiting for the host to start another round…'),
          h('button', { type: 'button', class: 'btn ghost wide', onclick: home }, Online.role === 'host' ? 'Close room & go home' : 'Leave & go home'))
        : h('div', { class: 'btn-col' },
          h('button', { type: 'button', class: 'btn primary big wide', onclick: function () { startParty(Party.cfg); } }, 'Play again ▶'),
          h('button', { type: 'button', class: 'btn wide', onclick: partySetup }, 'Change players'),
          h('button', { type: 'button', class: 'btn ghost wide', onclick: home }, 'Home')));
      add(U.overlay, card);
      burst(card, 'gem', 28);
      Sound.good('gem');
    }
  }

  /* ======================================================================
   * Online party: the host's phone runs the game (see ../shared/online.js).
   * Guests send actions; the host checks them, reduces, and broadcasts the state.
   * ==================================================================== */
  var Online = { active: false, role: null, room: null, name: '', phase: 'lobby', lobby: [], ids: {}, off: [], cfg: null, code: '', ui: null, autoT: null };
  var ONLINE_MAX = 10;
  function safeColor(c) { return /^#[0-9a-f]{3,8}$/i.test(String(c)) ? c : '#888888'; }
  function onlineNow() { return Online.active && Online.role === 'guest' && Online.room ? Online.room.serverNow() : Date.now(); }
  function cleanName(n) { return String(n == null ? '' : n).replace(/\s+/g, ' ').trim().slice(0, 18); }

  function leaveOnline() {
    var room = Online.room;
    clearTimeout(Online.autoT);
    Online = { active: false, role: null, room: null, name: '', phase: 'lobby', lobby: [], ids: {}, off: [], cfg: null, code: '', ui: null, autoT: null };
    Party.onState = null;
    Party.send = function (action) { return partyHostApply(action); };
    Party.myPlayerId = null; Party.isHost = true; Party.canControl = true;
    if (room) { try { room.close(); } catch (e) { /* ignore */ } }
    try {
      if (/[?&]room=/.test(root.location.search) && root.history.replaceState) {
        var u = new URL(root.location.href); u.searchParams.delete('room'); u.searchParams.delete('net');
        root.history.replaceState(root.history.state, '', u.toString());
      }
    } catch (e) { /* ignore */ }
  }

  function onlineScreen(role, cfg, code) {
    if (!root.OnlineRoom) { toast('Online play could not load.'); return; }
    if (Online.active) leaveOnline();
    var ui = {};
    ui.name = h('input', { type: 'text', maxlength: '18', placeholder: 'Your name', 'aria-label': 'Your name', autocomplete: 'off', autocapitalize: 'words', enterkeyhint: 'go', spellcheck: 'false' });
    ui.name.value = store.get('onlineName', '') || '';
    ui.code = h('input', { type: 'text', maxlength: '4', placeholder: 'ABCD', class: 'code-in', 'aria-label': 'Room code', autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go' });
    ui.code.value = code || '';
    ui.code.addEventListener('input', function () { ui.code.value = ui.code.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); });
    [ui.name, ui.code].forEach(function (inp) {
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
    });
    ui.status = h('p', { class: 'ol-status', role: 'status', 'aria-live': 'polite' });
    ui.go = h('button', { type: 'button', class: 'btn primary big wide', onclick: go }, role === 'host' ? '📡 Create room' : '🔑 Join room');
    ui.form = h('div', { class: 'card' }, h('h2', null, 'Your name'), ui.name,
      role === 'join' ? [h('h2', { class: 'mt' }, 'Room code'), ui.code] : null, ui.go);
    ui.codeBig = h('div', { class: 'ol-code' });
    ui.count = h('small', { class: 'muted' });
    ui.list = h('ul', { class: 'ol-players' });
    ui.start = h('button', { type: 'button', class: 'btn primary big wide', onclick: onlineStart }, 'Start ▶');
    ui.lobby = h('div', { hidden: true },
      h('div', { class: 'card ol-code-card' }, h('div', { class: 'muted' }, 'Room code'), ui.codeBig,
        h('button', { type: 'button', class: 'btn', onclick: onlineShare }, '📤 Share invite link')),
      h('div', { class: 'card' }, h('h2', null, 'Players ', ui.count), ui.list,
        role === 'host' ? ui.start : h('p', { class: 'muted' }, 'Waiting for the host to start…')));
    var el = h('div', { class: 'setup online' },
      topbar('🌐 Online party', function () { leaveOnline(); partySetup(); }),
      ui.form, ui.lobby, ui.status,
      h('p', { class: 'muted small center' }, 'The host\'s phone runs the game, so keep it open. Connects through the free PeerJS service.'));
    show('online', el);
    setTimeout(function () { (role === 'join' && !code ? ui.code : ui.name).focus(); }, 60);

    function status(msg, bad) { ui.status.textContent = msg || ''; ui.status.classList.toggle('bad', !!bad); }
    function go() {
      if (ui.go.disabled) return;
      var name = cleanName(ui.name.value);
      if (!name) { status('Enter your name first.', true); ui.name.focus(); return; }
      store.set('onlineName', name);
      ui.go.disabled = true;
      if (role === 'host') {
        status('Creating a room…');
        Online = { active: true, role: 'host', room: null, name: name, phase: 'lobby', lobby: [], ids: {}, off: [], cfg: cfg, code: '', ui: ui, autoT: null };
        var me = Online;
        root.OnlineRoom.host({
          game: 'zebra', onJoin: hostOnJoin, onLeave: hostOnLeave, onAction: hostOnAction,
          onError: function (err) { if (Online === me) status(err.message || String(err), true); }
        }).then(function (room) {
          if (Online !== me) { room.close(); return; }
          Online.room = room; Online.code = room.code;
          showLobby();
          status('Friends join with the code or the invite link.');
        }).catch(function (err) {
          if (Online === me) leaveOnline();
          ui.go.disabled = false;
          status((err && err.message) || 'Could not create a room.', true);
        });
      } else {
        var c = root.OnlineRoom.normaliseCode(ui.code.value);
        if (c.length !== 4) { ui.go.disabled = false; status('Room codes are 4 letters.', true); ui.code.focus(); return; }
        status('Connecting…');
        Online = { active: true, role: 'guest', room: null, name: name, phase: 'lobby', lobby: [], ids: {}, off: [], cfg: null, code: c, ui: ui, autoT: null };
        var meG = Online;
        root.OnlineRoom.join({
          game: 'zebra', code: c, name: name,
          onState: function (payload) { if (Online === meG) guestOnState(payload); },
          onReject: function (reason) {
            if (Online !== meG) return;
            leaveOnline();
            onlineScreen('join', null, c);
            if (Online.ui) Online.ui.status.textContent = reason || 'Could not join.';
            toast(reason || 'Could not join.');
          },
          onClosed: function () {
            if (Online !== meG) return;
            toast('The host closed the room.');
            home();
          },
          onError: function (err) { if (Online === meG) status(err.message || String(err), true); }
        }).then(function (room) {
          if (Online !== meG) { room.close(); return; }
          Online.room = room;
          showLobby();
          status('You\'re in!');
        }).catch(function (err) {
          if (Online === meG) leaveOnline();
          ui.go.disabled = false;
          status((err && err.message) || 'Could not join.', true);
        });
      }
    }
  }

  function showLobby() {
    var ui = Online.ui;
    if (!ui) return;
    ui.form.hidden = true;
    ui.lobby.hidden = false;
    ui.codeBig.textContent = Online.code;
    renderLobby();
    if (Online.role === 'host') onlineBroadcast();
  }
  function lobbyMembers() {
    if (Online.role === 'host') return [{ name: Online.name, host: true }].concat(Online.lobby.map(function (m) { return { name: m.name }; }));
    return Online.lobby || [];
  }
  function renderLobby() {
    var ui = Online.ui;
    if (!ui) return;
    var members = lobbyMembers();
    ui.count.textContent = '(' + members.length + '/' + ONLINE_MAX + ')';
    empty(ui.list);
    members.forEach(function (m, i) {
      ui.list.appendChild(h('li', { style: { '--pc': PLAYER_COLORS[i % PLAYER_COLORS.length] } },
        h('span', { class: 'dot', 'aria-hidden': 'true' }), String(m.name || ''),
        m.host ? h('span', { class: 'muted small' }, ' 👑 host') : null,
        Online.role === 'guest' && m.name === Online.name ? h('span', { class: 'muted small' }, ' (you)') : null));
    });
    if (Online.role === 'host') {
      ui.start.disabled = members.length < 2;
      ui.start.textContent = members.length < 2 ? 'Waiting for friends…' : 'Start with ' + members.length + ' players ▶';
    }
  }
  function onlineShare() {
    if (!Online.active || !Online.code) return;
    var link = Online.role === 'host' && Online.room ? Online.room.link : root.OnlineRoom.joinLink(Online.code, root.OnlineRoom.defaultTransport());
    var text = 'Join my Zebra 🦓 party! Room code: ' + Online.code;
    if (navigator.share) navigator.share({ title: 'Zebra 🦓', text: text, url: link }).catch(function () { /* cancelled */ });
    else copyText(text + '\n' + link, 'Invite link copied!');
  }

  // ---- host ----
  function uniqueName(name, cid) {
    var taken = [Online.name].concat(Online.lobby.filter(function (m) { return m.cid !== cid; }).map(function (m) { return m.name; }));
    var n = name, k = 2;
    while (taken.indexOf(n) !== -1) n = name.slice(0, 15) + ' ' + (k++);
    return n;
  }
  function hostOnJoin(cid, name) {
    if (!Online.active || Online.role !== 'host') return { reject: 'Room closed.' };
    if (Online.phase === 'game') {
      if (Online.ids[cid]) {
        var pid = Online.ids[cid];
        Online.off = Online.off.filter(function (x) { return x !== pid; });
        setTimeout(function () { if (Party.state) renderParty(Party.state, Party.myPlayerId); onlineBroadcast(); }, 0);
        return { playerId: pid };
      }
      return { reject: 'That game has already started.' };
    }
    name = cleanName(name) || 'Player';
    var existing = Online.lobby.filter(function (m) { return m.cid === cid; })[0];
    if (existing) existing.name = uniqueName(name, cid);
    else {
      if (Online.lobby.length + 1 >= ONLINE_MAX) return { reject: 'The room is full.' };
      Online.lobby.push({ cid: cid, name: uniqueName(name, cid) });
    }
    setTimeout(function () { renderLobby(); onlineBroadcast(); }, 0);
    return { playerId: cid };
  }
  function hostOnLeave(cid) {
    if (!Online.active || Online.role !== 'host') return;
    if (Online.phase === 'lobby') {
      Online.lobby = Online.lobby.filter(function (m) { return m.cid !== cid; });
      renderLobby(); onlineBroadcast();
    } else if (Online.ids[cid]) {
      var pid = Online.ids[cid];
      if (Online.off.indexOf(pid) === -1) Online.off.push(pid);
      if (Party.state) renderParty(Party.state, Party.myPlayerId);
      onlineBroadcast();
    }
  }
  function hostOnAction(cid, a) {
    if (!Online.active || Online.role !== 'host' || !a || typeof a !== 'object') return;
    var pid = Online.ids[cid];
    if (pid) hostHandle(pid, a);
  }
  // Every action (the host's own and guests') goes through here.
  function hostHandle(fromId, a) {
    var s = Party.state;
    if (!s) return;
    var cur = s.players[s.turn];
    if (a.type === 'answer') {
      if (s.phase !== 'playing' || !cur || cur.id !== fromId) return;
      partyHostApply({ type: 'answer', playerId: fromId, raw: String(a.raw == null ? '' : a.raw).slice(0, 80) });
    } else if (a.type === 'acceptAnyway') {
      if (s.phase !== 'playing' || !cur || cur.id === fromId) return; // someone else has to let it count
      partyHostApply({ type: 'acceptAnyway', playerId: cur.id });
    } else if (a.type === 'nextPrompt') {
      partyHostApply({ type: 'nextPrompt' });
    }
  }
  function onlineBroadcast() {
    if (!Online.active || Online.role !== 'host' || !Online.room) return;
    if (Online.phase === 'lobby') Online.room.broadcast({ kind: 'lobby', players: lobbyMembers() });
    else if (Party.state) Online.room.broadcast({ kind: 'game', party: Party.state, ids: Online.ids, off: Online.off });
  }
  function onlineStateChanged(next) {
    onlineBroadcast();
  }
  function onlineStart() {
    if (!Online.active || Online.role !== 'host') return;
    var members = [{ cid: '__host__', name: Online.name }].concat(Online.lobby);
    if (members.length < 2) { toast('Need at least 2 players.'); return; }
    Online.ids = {};
    members.forEach(function (m, i) { Online.ids[m.cid] = 'p' + (i + 1); });
    Online.off = [];
    Online.phase = 'game';
    Online.members = members;
    hostBeginGame();
  }
  function hostBeginGame() {
    var cfg = Online.cfg || { lives: 3, cats: CATS.map(function (c) { return c.id; }) };
    var pool = QUESTIONS.filter(function (q) { return cfg.cats.indexOf(q.cat) !== -1; });
    if (!pool.length) pool = QUESTIONS.slice();
    Party.state = createPartyState({
      players: Online.members.map(function (m, i) { return { id: 'p' + (i + 1), name: m.name, color: PLAYER_COLORS[i % PLAYER_COLORS.length] }; }),
      lives: cfg.lives,
      seed: Math.floor(Math.random() * 4294967296) >>> 0,
      pool: pool
    });
    Party.cfg = cfg;
    Party.myPlayerId = 'p1';
    Party.isHost = true;
    Party.canControl = true;
    Party.onState = onlineStateChanged;
    Party.send = function (action) { hostHandle('p1', action || {}); };
    buildPartyScreen();
    partyHostApply({ type: 'start' });
  }
  function onlineRestart() {
    if (!Online.active || Online.role !== 'host' || !Online.members) return;
    hostBeginGame();
  }

  // ---- guest ----
  function guestOnState(payload) {
    if (!payload || typeof payload !== 'object') return;
    if (!Online.room) { setTimeout(function () { if (Online.active && Online.role === 'guest') guestOnState(payload); }, 40); return; }
    if (payload.kind === 'lobby') {
      Online.phase = 'lobby';
      Online.lobby = Array.isArray(payload.players) ? payload.players.slice(0, ONLINE_MAX) : [];
      if (curScreen === 'online') renderLobby();
      return;
    }
    if (payload.kind !== 'game' || !payload.party || !Array.isArray(payload.party.players)) return;
    Online.phase = 'game';
    Online.ids = payload.ids || {};
    Online.off = Array.isArray(payload.off) ? payload.off : [];
    var myId = Online.ids[Online.room.clientId] || null;
    Party.myPlayerId = myId || '__watching__';
    Party.isHost = false;
    Party.canControl = true;
    Party.onState = null;
    Party.send = function (action) { if (Online.room) Online.room.send(action); };
    var fresh = !partyUI || curScreen !== 'party' || !Party.state || payload.party.seed !== Party.state.seed;
    Party.state = payload.party;
    if (fresh) buildPartyScreen();
    renderParty(Party.state, Party.myPlayerId);
  }

  /* ---------- boot ---------- */
  function init() {
    app = doc.getElementById('app');
    if (!app) { app = h('main', { id: 'app' }); doc.body.appendChild(app); }
    if (!QUESTIONS.length) { app.textContent = 'No questions found — is data.js next to index.html?'; return; }
    watchViewport();
    root.addEventListener('popstate', function () {
      if (curScreen === 'home') return;
      var midGame = curScreen === 'play' || (curScreen === 'party' && Party.state && Party.state.phase !== 'over');
      if (midGame) { pushNav(); confirmQuit('Leave this game?', home); return; }
      home();
    });
    home();
    var invite = root.OnlineRoom && root.OnlineRoom.fromUrl();
    if (invite) onlineScreen('join', null, invite.code);
  }
  root.ZebraUI = {
    api: api, Party: Party, renderParty: renderParty, partyHostApply: partyHostApply,
    home: home, startSolo: startSolo, startBlitz: startBlitz, startParty: startParty, settings: settings, store: store
  };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof globalThis !== 'undefined' ? globalThis : this);
