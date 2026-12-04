/*
 * online.js — tiny room layer for host-authoritative online play.
 *
 * The host's browser runs the game (reducer) and broadcasts state.
 * Guests only send actions. Two transports share one interface:
 *   - "peerjs": real phones over WebRTC, using the free PeerJS cloud for matchmaking.
 *   - "local" : BroadcastChannel between tabs of one browser (for testing; no network).
 *
 * Usage (host):
 *   const room = await OnlineRoom.host({ game: 'zebra', onJoin, onLeave, onAction, onError });
 *   room.code, room.link; room.broadcast(state); room.sendTo(clientId, msg); room.close();
 * Usage (guest):
 *   const room = await OnlineRoom.join({ game: 'zebra', code, name, onState, onWelcome, onClosed, onError });
 *   room.send(action); room.serverNow(); room.close();
 *
 * Messages (JSON):
 *   guest → host: {t:'hello', clientId, name} · {t:'action', action} · {t:'bye'}
 *   host → guest: {t:'welcome', playerId} · {t:'state', state, now} · {t:'reject', reason} · {t:'closed'}
 */
(function () {
  'use strict';

  var PEERJS_URLS = [
    'https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js'
  ];
  var ID_PREFIX = 'rare-answer-games-';           // namespace on the shared PeerJS server
  var CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';      // no I or O (look like 1/0)
  var MAX_GUESTS = 11;                              // host + 11 = 12 players max

  function randomCode() {
    var s = '';
    var buf = new Uint32Array(4);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    for (var i = 0; i < 4; i++) s += CODE_CHARS[buf[i] % CODE_CHARS.length];
    return s;
  }

  function randomId() {
    var buf = new Uint32Array(3);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    return Array.prototype.map.call(buf, function (n) { return n.toString(36); }).join('');
  }

  function normaliseCode(code) {
    return String(code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  }

  // A stable per-tab client id so a guest who refreshes rejoins as the same player.
  function clientIdFor(game, code) {
    var key = 'rag-client-' + game + '-' + code;
    try {
      var existing = sessionStorage.getItem(key);
      if (existing) return existing;
      var fresh = randomId();
      sessionStorage.setItem(key, fresh);
      return fresh;
    } catch (e) {
      return randomId();
    }
  }

  function joinLink(code, transport) {
    var url = new URL(window.location.href);
    url.hash = '';
    url.searchParams.set('room', code);
    if (transport === 'local') url.searchParams.set('net', 'local');
    else url.searchParams.delete('net');
    return url.toString();
  }

  // Read ?room=ABCD (and ?net=local) from the page URL.
  function fromUrl() {
    try {
      var p = new URLSearchParams(window.location.search);
      var code = normaliseCode(p.get('room'));
      return code.length === 4 ? { code: code, transport: p.get('net') === 'local' ? 'local' : 'peerjs' } : null;
    } catch (e) {
      return null;
    }
  }

  function defaultTransport() {
    var u = fromUrl();
    if (u) return u.transport;
    try {
      if (new URLSearchParams(window.location.search).get('net') === 'local') return 'local';
    } catch (e) { /* ignore */ }
    return 'peerjs';
  }

  // ---------- PeerJS loader ----------
  var peerjsPromise = null;
  function loadPeerJS() {
    if (window.Peer) return Promise.resolve(window.Peer);
    if (peerjsPromise) return peerjsPromise;
    peerjsPromise = new Promise(function (resolve, reject) {
      var i = 0;
      function tryNext() {
        if (i >= PEERJS_URLS.length) {
          peerjsPromise = null;
          reject(new Error('Could not load the online library. Check your internet connection.'));
          return;
        }
        var s = document.createElement('script');
        s.src = PEERJS_URLS[i++];
        s.async = true;
        s.onload = function () { window.Peer ? resolve(window.Peer) : tryNext(); };
        s.onerror = function () { s.remove(); tryNext(); };
        document.head.appendChild(s);
      }
      tryNext();
    });
    return peerjsPromise;
  }

  // ---------- Transports ----------
  // Each transport exposes:
  //   hostListen(code, handlers) → Promise<{ sendTo(connId,msg), close() }>
  //     handlers: onConn(connId), onMsg(connId,msg), onDisconnect(connId), onError(err)
  //   connect(code, handlers) → Promise<{ send(msg), close() }>
  //     handlers: onMsg(msg), onClose(), onError(err)

  var LocalTransport = {
    name: 'local',
    hostListen: function (code, h) {
      var ch = new BroadcastChannel(ID_PREFIX + code);
      var conns = {};
      var hostToken = randomId();
      var claimTimer = null;
      return new Promise(function (resolve, reject) {
        // Make sure no other tab already hosts this code.
        var taken = false;
        ch.onmessage = function (ev) {
          var m = ev.data || {};
          if (m.kind === 'host-here' && m.token !== hostToken) taken = true;
          if (m.kind === 'who-hosts') ch.postMessage({ kind: 'host-here', token: hostToken });
          if (m.kind === 'c2h') {
            if (!conns[m.conn]) { conns[m.conn] = true; h.onConn(m.conn); }
            h.onMsg(m.conn, m.msg);
          }
          if (m.kind === 'c-gone' && conns[m.conn]) { delete conns[m.conn]; h.onDisconnect(m.conn); }
        };
        ch.postMessage({ kind: 'who-hosts' });
        claimTimer = setTimeout(function () {
          if (taken) { ch.close(); reject(Object.assign(new Error('taken'), { type: 'unavailable-id' })); return; }
          resolve({
            sendTo: function (conn, msg) { ch.postMessage({ kind: 'h2c', conn: conn, msg: msg }); },
            close: function () {
              try { ch.postMessage({ kind: 'h-gone' }); } catch (e) { /* ignore */ }
              clearTimeout(claimTimer);
              ch.close();
            }
          });
        }, 250);
      });
    },
    connect: function (code, h) {
      var ch = new BroadcastChannel(ID_PREFIX + code);
      var conn = randomId();
      return new Promise(function (resolve, reject) {
        var found = false;
        ch.onmessage = function (ev) {
          var m = ev.data || {};
          if (m.kind === 'host-here') found = true;
          if (m.kind === 'h2c' && m.conn === conn) h.onMsg(m.msg);
          if (m.kind === 'h-gone') h.onClose();
        };
        ch.postMessage({ kind: 'who-hosts' });
        setTimeout(function () {
          if (!found) { ch.close(); reject(new Error('No room with that code.')); return; }
          var api = {
            send: function (msg) { ch.postMessage({ kind: 'c2h', conn: conn, msg: msg }); },
            close: function () {
              try { ch.postMessage({ kind: 'c-gone', conn: conn }); } catch (e) { /* ignore */ }
              ch.close();
            }
          };
          window.addEventListener('pagehide', api.close);
          resolve(api);
        }, 300);
      });
    }
  };

  var PeerTransport = {
    name: 'peerjs',
    hostListen: function (code, h) {
      return loadPeerJS().then(function (Peer) {
        return new Promise(function (resolve, reject) {
          var peer = new Peer(ID_PREFIX + code, { debug: 0 });
          var conns = {};
          var opened = false;
          peer.on('open', function () {
            opened = true;
            resolve({
              sendTo: function (connId, msg) {
                var c = conns[connId];
                if (c && c.open) { try { c.send(msg); } catch (e) { /* ignore */ } }
              },
              close: function () {
                Object.keys(conns).forEach(function (id) { try { conns[id].close(); } catch (e) { /* ignore */ } });
                try { peer.destroy(); } catch (e) { /* ignore */ }
              }
            });
          });
          peer.on('connection', function (c) {
            var id = c.connectionId || c.peer;
            c.on('open', function () { conns[id] = c; h.onConn(id); });
            c.on('data', function (msg) { h.onMsg(id, msg); });
            c.on('close', function () { if (conns[id]) { delete conns[id]; h.onDisconnect(id); } });
            c.on('error', function () { if (conns[id]) { delete conns[id]; h.onDisconnect(id); } });
          });
          peer.on('disconnected', function () {
            // Lost the matchmaking server; existing phone-to-phone links keep working. Try to reconnect.
            try { peer.reconnect(); } catch (e) { /* ignore */ }
          });
          peer.on('error', function (err) {
            if (!opened) reject(err);
            else h.onError(err);
          });
        });
      });
    },
    connect: function (code, h) {
      return loadPeerJS().then(function (Peer) {
        return new Promise(function (resolve, reject) {
          var peer = new Peer({ debug: 0 });
          var settled = false;
          var timer = setTimeout(function () {
            if (settled) return;
            settled = true;
            try { peer.destroy(); } catch (e) { /* ignore */ }
            reject(new Error('Could not reach the room. Check the code, or try another network.'));
          }, 15000);
          peer.on('open', function () {
            var c = peer.connect(ID_PREFIX + code, { reliable: true, serialization: 'json' });
            c.on('open', function () {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              var api = {
                send: function (msg) { if (c.open) { try { c.send(msg); } catch (e) { /* ignore */ } } },
                close: function () { try { c.close(); } catch (e) { /* ignore */ } try { peer.destroy(); } catch (e) { /* ignore */ } }
              };
              window.addEventListener('pagehide', api.close);
              resolve(api);
            });
            c.on('data', function (msg) { h.onMsg(msg); });
            c.on('close', function () { h.onClose(); });
            c.on('error', function (err) { h.onError(err); });
          });
          peer.on('error', function (err) {
            if (!settled) {
              settled = true;
              clearTimeout(timer);
              try { peer.destroy(); } catch (e) { /* ignore */ }
              var msg = err && err.type === 'peer-unavailable'
                ? 'No room with that code (or the host has closed it).'
                : 'Could not connect: ' + ((err && (err.type || err.message)) || 'unknown error');
              reject(new Error(msg));
            } else {
              h.onError(err);
            }
          });
        });
      });
    }
  };

  function pickTransport(name) {
    return name === 'local' ? LocalTransport : PeerTransport;
  }

  // ---------- Host ----------
  function host(opts) {
    var game = opts.game;
    var transport = pickTransport(opts.transport || defaultTransport());
    var attempts = 0;

    function tryCode() {
      var code = normaliseCode(opts.code) || randomCode();
      opts.code = null;
      var clients = {};          // clientId → { connId, name }
      var connToClient = {};     // connId → clientId
      return transport.hostListen(game + code, {
        onConn: function () { /* wait for hello */ },
        onMsg: function (connId, msg) {
          if (!listener || !msg || typeof msg !== 'object') return;
          if (msg.t === 'hello') {
            var cid = String(msg.clientId || connId).slice(0, 40);
            var name = String(msg.name || 'Player').trim().slice(0, 16) || 'Player';
            var known = clients[cid];
            if (!known && Object.keys(clients).length >= MAX_GUESTS) {
              listener.sendTo(connId, { t: 'reject', reason: 'Room is full.' });
              return;
            }
            clients[cid] = { connId: connId, name: name };
            connToClient[connId] = cid;
            var res = opts.onJoin ? opts.onJoin(cid, name, !!known) : null;
            if (res && res.reject) {
              listener.sendTo(connId, { t: 'reject', reason: res.reject });
              return;
            }
            listener.sendTo(connId, { t: 'welcome', playerId: (res && res.playerId) || cid });
            if (lastState !== null) listener.sendTo(connId, { t: 'state', state: lastState, now: Date.now() });
          } else if (msg.t === 'action') {
            var who = connToClient[connId];
            if (who && opts.onAction) opts.onAction(who, msg.action);
          } else if (msg.t === 'bye') {
            dropConn(connId);
          }
        },
        onDisconnect: function (connId) { dropConn(connId); },
        onError: function (err) { if (opts.onError) opts.onError(err); }
      }).then(function (l) {
        listener = l;
        return {
          code: code,
          link: joinLink(code, transport.name),
          transport: transport.name,
          broadcast: function (state) {
            lastState = state;
            var now = Date.now();
            Object.keys(clients).forEach(function (cid) {
              listener.sendTo(clients[cid].connId, { t: 'state', state: state, now: now });
            });
          },
          sendTo: function (cid, msg) { if (clients[cid]) listener.sendTo(clients[cid].connId, msg); },
          guests: function () {
            return Object.keys(clients).map(function (cid) { return { clientId: cid, name: clients[cid].name }; });
          },
          close: function () {
            Object.keys(clients).forEach(function (cid) { listener.sendTo(clients[cid].connId, { t: 'closed' }); });
            setTimeout(function () { listener.close(); }, 150);
          }
        };
      });

      function dropConn(connId) {
        var cid = connToClient[connId];
        if (!cid) return;
        delete connToClient[connId];
        if (clients[cid] && clients[cid].connId === connId) {
          var name = clients[cid].name;
          delete clients[cid];
          if (opts.onLeave) opts.onLeave(cid, name);
        }
      }
    }

    var listener = null;
    var lastState = null;

    function attempt() {
      return tryCode().catch(function (err) {
        if (err && err.type === 'unavailable-id' && attempts++ < 5) return attempt();
        throw friendlyError(err);
      });
    }
    return attempt();
  }

  // ---------- Guest ----------
  function join(opts) {
    var game = opts.game;
    var code = normaliseCode(opts.code);
    if (code.length !== 4) return Promise.reject(new Error('Room codes are 4 letters.'));
    var transport = pickTransport(opts.transport || defaultTransport());
    var clientId = clientIdFor(game, code);
    var offset = 0; // host clock − my clock, in ms
    var closedFired = false;
    function fireClosed() { if (!closedFired) { closedFired = true; if (opts.onClosed) opts.onClosed(); } }

    return transport.connect(game + code, {
      onMsg: function (msg) {
        if (!msg || typeof msg !== 'object') return;
        if (msg.t === 'welcome' && opts.onWelcome) opts.onWelcome(msg.playerId);
        else if (msg.t === 'state') {
          if (typeof msg.now === 'number') offset = msg.now - Date.now();
          if (opts.onState) opts.onState(msg.state);
        } else if (msg.t === 'reject' && opts.onReject) opts.onReject(msg.reason);
        else if (msg.t === 'closed') fireClosed();
        else if (opts.onMessage) opts.onMessage(msg);
      },
      onClose: fireClosed,
      onError: function (err) { if (opts.onError) opts.onError(friendlyError(err)); }
    }).then(function (conn) {
      conn.send({ t: 'hello', clientId: clientId, name: opts.name });
      return {
        code: code,
        clientId: clientId,
        send: function (action) { conn.send({ t: 'action', action: action }); },
        // The host's clock, estimated; use it to draw countdowns that match the host.
        serverNow: function () { return Date.now() + offset; },
        close: function () { conn.send({ t: 'bye' }); setTimeout(conn.close, 100); }
      };
    }).catch(function (err) { throw friendlyError(err); });
  }

  function friendlyError(err) {
    if (!err) return new Error('Something went wrong.');
    if (err instanceof Error && !err.type) return err;
    var type = err.type || '';
    var map = {
      'browser-incompatible': 'This browser does not support online play. Try Chrome or Safari.',
      'network': 'Lost connection to the matchmaking server. Check your internet and try again.',
      'server-error': 'The free matchmaking server is busy. Try again in a moment.',
      'socket-error': 'Lost connection to the matchmaking server. Try again.',
      'socket-closed': 'Lost connection to the matchmaking server. Try again.',
      'unavailable-id': 'Could not create a room code. Try again.',
      'peer-unavailable': 'No room with that code (or the host has closed it).'
    };
    return new Error(map[type] || err.message || 'Something went wrong.');
  }

  window.OnlineRoom = {
    host: host,
    join: join,
    fromUrl: fromUrl,
    normaliseCode: normaliseCode,
    joinLink: joinLink,
    defaultTransport: defaultTransport
  };
})();
