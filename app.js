/* ============================================================
   Portfolio OS — file explorer logic
   Edit APPS and FS below to change projects, docs and folders.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Projects ---------- */

  var ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 13.5 13.5 6.5M8 6.5h5.5V12"/></svg>';

  var APPS = {
    gridlock: {
      title: 'GRIDLOCK',
      kicker: 'Web app · Live',
      tagline: 'Three checkpoints. One exit. How few moves can you make?',
      desc: 'A daily maze challenge with the same maze for everyone, every day at 00:00 UTC. Plot a route through three checkpoints, reach the exit, then try to beat your own move count.',
      tags: ['Daily challenge', 'Puzzle', 'Maze', 'Game'],
      url: 'https://tm828.github.io/gridlock/#/',
      display: 'tm828.github.io/gridlock',
      size: '1.8 MB',
      modified: '2026-12-12',
      bg: '#0e100f',
      accent: '#c9f158',
      icon: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect width="16" height="16" fill="#0e100f"/><path d="M2.5 2.5h11v11h-11zM2.5 6.5h4M6.5 6.5v2M10.5 2.5v4M10.5 6.5h3M2.5 10.5h3M8.5 9.5v3M10.5 9.5h2" fill="none" stroke="#dff2c0" stroke-width="1"/><rect x="3" y="3" width="2" height="2" fill="#c9f158"/><rect x="10" y="7" width="2" height="2" fill="#ffc94d"/></svg>'
    },
    gambit: {
      title: 'Gambit',
      kicker: 'Web app · Live',
      tagline: 'Private chess, peer to peer. No accounts, no lobby.',
      desc: 'Open a private room and send one link to a friend, or sit down with an engine that lives in your browser. The game travels directly between the two of you — no sign-up, no matchmaking, just chess.',
      tags: ['Chess', 'Peer-to-peer', 'WebRTC', 'Game'],
      url: 'https://gam-bit.pages.dev/',
      display: 'gam-bit.pages.dev',
      size: '2.1 MB',
      modified: '2026-12-09',
      bg: '#173b32',
      accent: '#d9a441',
      icon: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect width="16" height="16" fill="#173b32"/><rect width="8" height="8" fill="#14342c"/><rect x="8" y="8" width="8" height="8" fill="#14342c"/><g fill="#f3e7c9"><rect x="7" y="3" width="2" height="1"/><rect x="6" y="4" width="4" height="2"/><rect x="7" y="6" width="2" height="2"/><rect x="6" y="8" width="4" height="2"/><rect x="5" y="10" width="6" height="2"/><rect x="4" y="12" width="8" height="2"/></g><rect x="4" y="13" width="8" height="1" fill="#d9a441"/><rect x="2" y="2" width="1" height="1" fill="#d9a441"/><rect x="13" y="13" width="1" height="1" fill="#d9a441"/></svg>'
    },
    atlas: {
      title: 'ATLAS',
      kicker: 'Web app · Live',
      tagline: 'A daily field journal for curious map-readers.',
      desc: 'Five geography prompts, countless answers. Name a place that fits each clue and get scored on how rare your answer is — pixel-sized expeditions for the incurably curious, with practice, stats and multiplayer.',
      tags: ['Geography', 'Daily challenge', 'Rarity game', 'Multiplayer'],
      url: 'https://atlas-4p6.pages.dev/',
      display: 'atlas-4p6.pages.dev',
      size: '3.4 MB',
      modified: '2026-12-15',
      bg: '#17243c',
      accent: '#ff6b45',
      icon: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect width="16" height="16" fill="#17243c"/><rect x="2" y="2" width="1" height="1" fill="#31456b"/><rect x="13" y="3" width="1" height="1" fill="#31456b"/><rect x="12" y="13" width="1" height="1" fill="#31456b"/><rect x="2" y="12" width="1" height="1" fill="#31456b"/><path fill="#ff6b45" d="M7 2h2v3h1v1h3v2h-3v1h-1v3H7v-3H6v-1H3V6h3V5h1z"/><rect x="7" y="7" width="2" height="2" fill="#ffc94d"/></svg>'
    },
    worlddominion: {
      title: 'WORLD DOMINION',
      kicker: 'Web app · Live',
      tagline: 'Every country. Every decision. One world to run.',
      desc: 'A browser-based grand strategy country simulator. Take charge of a nation and steer its economy, politics and place in the world, with live maps and charts tracking how every decision ripples outward.',
      tags: ['Grand strategy', 'Simulation', 'Country sim', 'Game'],
      url: 'https://worlddominion-game.pages.dev/',
      display: 'worlddominion-game.pages.dev',
      size: '4.2 MB',
      modified: '2026-12-18',
      bg: '#070d16',
      accent: '#6fd0a7',
      icon: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect width="16" height="16" fill="#070d16"/><rect x="1" y="1" width="2" height="1" fill="#223e5e"/><rect x="13" y="14" width="2" height="1" fill="#223e5e"/><g fill="#123a5c"><rect x="6" y="2" width="4" height="1"/><rect x="4" y="3" width="7" height="1"/><rect x="3" y="4" width="9" height="1"/><rect x="3" y="5" width="9" height="1"/><rect x="2" y="6" width="11" height="1"/><rect x="2" y="7" width="11" height="1"/><rect x="2" y="8" width="11" height="1"/><rect x="2" y="9" width="11" height="1"/><rect x="3" y="10" width="9" height="1"/><rect x="3" y="11" width="9" height="1"/><rect x="4" y="12" width="7" height="1"/><rect x="6" y="13" width="4" height="1"/></g><g fill="#6fd0a7"><rect x="5" y="4" width="3" height="2"/><rect x="9" y="5" width="2" height="1"/><rect x="4" y="8" width="3" height="2"/><rect x="8" y="9" width="3" height="2"/><rect x="6" y="11" width="2" height="1"/></g><rect x="9" y="7" width="2" height="1" fill="#ffc94d"/></svg>'
    }
  };

  var FS = {
    id: 'root', type: 'folder', name: 'Portfolio', modified: '2026-12-16',
    desc: 'Everything in one place — four live projects and a toolbox.',
    children: [
      {
        id: 'projects', type: 'folder', name: 'Projects', modified: '2026-12-18',
        desc: 'Live things I have built. Double-click an app to open its preview, or launch it straight away.',
        children: [
          { id: 'gridlock', type: 'app', app: 'gridlock', name: 'GRIDLOCK.app', size: '1.8 MB', modified: '2026-12-12' },
          { id: 'gambit', type: 'app', app: 'gambit', name: 'Gambit.app', size: '2.1 MB', modified: '2026-12-09' },
          { id: 'atlas', type: 'app', app: 'atlas', name: 'ATLAS.app', size: '3.4 MB', modified: '2026-12-15' },
          { id: 'worlddominion', type: 'app', app: 'worlddominion', name: 'WORLD DOMINION.app', size: '4.2 MB', modified: '2026-12-18' }
        ]
      },
      {
        id: 'skills', type: 'folder', name: 'Skills', modified: '2026-12-10',
        desc: 'The tools I reach for when building.',
        children: [{
          id: 'toolbox', type: 'doc', name: 'toolbox.txt', size: '0.9 KB', modified: '2026-12-10',
          doc: {
            lines: [
              '# TOOLBOX.TXT',
              '──────────────────────────────────────',
              '> Things I reach for when building.',
              '',
              'LANGUAGES   TypeScript · JavaScript · HTML · CSS',
              'FRAMEWORK   React + Vite',
              'CRAFT       Canvas games · pixel art · motion · accessible UI',
              'REALTIME    WebRTC peer-to-peer rooms · local-first storage',
              'SHIP        Cloudflare Pages · GitHub Pages',
              '',
              '──────────────────────────────────────',
              '*Rule of thumb:* if it needs an account before the fun',
              'starts, it probably needs a rethink.'
            ]
          }
        }]
      }
    ]
  };

  var INDEX = {};
  var PARENT = {};
  (function walk(node, parent) {
    INDEX[node.id] = node;
    PARENT[node.id] = parent ? parent.id : null;
    if (node.children) node.children.forEach(function (child) { walk(child, node); });
  })(FS, null);

  /* ---------- Icons ---------- */

  var CHEVRON = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2.5 3.5 3.5L4 9.5"/></svg>';

  var FOLDER_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 10h13l4 5h23v27a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#d99b22" stroke="#16212b" stroke-width="2.4" stroke-linejoin="round"/><path d="M4 18h40v24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#ffc94d" stroke="#16212b" stroke-width="2.4" stroke-linejoin="round"/><path d="M10 25h12M10 30h7" fill="none" stroke="#16212b" stroke-width="2.2" stroke-linecap="round" opacity=".28"/></svg>';

  var FOLDER_SMALL = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path d="M4 10h13l4 5h23v27a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#d99b22" stroke="#16212b" stroke-width="3" stroke-linejoin="round"/><path d="M4 18h40v24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#ffc94d" stroke="#16212b" stroke-width="3" stroke-linejoin="round"/></svg>';

  var DOC_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 5h18l9 9v27a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="#fffdf7" stroke="#16212b" stroke-width="2.4" stroke-linejoin="round"/><path d="M29 5v9h9" fill="none" stroke="#16212b" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 23h16M16 29h16M16 35h10" fill="none" stroke="#16212b" stroke-width="2.2" stroke-linecap="round" opacity=".55"/><path d="M16 17h7" fill="none" stroke="#ff5a36" stroke-width="2.4" stroke-linecap="round"/></svg>';

  var DOC_SMALL = '<svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path d="M11 5h18l9 9v27a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="#fffdf7" stroke="#16212b" stroke-width="3" stroke-linejoin="round"/><path d="M29 5v9h9" fill="none" stroke="#16212b" stroke-width="3" stroke-linejoin="round"/><path d="M16 23h16M16 29h16M16 35h10" fill="none" stroke="#16212b" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>';

  var SEARCH_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="21" cy="21" r="12" fill="#fffdf7" stroke="#16212b" stroke-width="2.6"/><path d="m30.5 30.5 11 11" fill="none" stroke="#16212b" stroke-width="3.6" stroke-linecap="round"/><path d="M16 21h10M21 16v10" fill="none" stroke="#ff5a36" stroke-width="2.8" stroke-linecap="round"/></svg>';

  var COPY_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="7" width="9.5" height="9.5" rx="2"/><path d="M13 7V5.5a2 2 0 0 0-2-2H5.5a2 2 0 0 0-2 2V11a2 2 0 0 0 2 2H7"/></svg>';

  /* ---------- Helpers ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function dateLabel(iso) {
    var parts = String(iso || '').split('-');
    if (parts.length !== 3) return '—';
    return parseInt(parts[2], 10) + ' ' + (MONTHS[parseInt(parts[1], 10) - 1] || '') + ' ' + parts[0];
  }

  function typeLabel(node) {
    if (node.type === 'folder') return 'File folder';
    if (node.type === 'app') return 'Web app';
    return /\.md$/i.test(node.name) ? 'Markdown document' : 'Text document';
  }
  function sizeLabel(node) { return node.type === 'folder' ? '—' : (node.size || '—'); }
  function sizeValue(node) {
    var m = /^([\d.]+)\s*(KB|MB|GB)?/i.exec(node.size || '');
    if (!m) return 0;
    var unit = (m[2] || 'KB').toUpperCase();
    return parseFloat(m[1]) * (unit === 'GB' ? 1048576 : unit === 'MB' ? 1024 : 1);
  }
  function glyph(node, big) {
    if (node.type === 'folder') return big ? FOLDER_ICON : FOLDER_SMALL;
    if (node.type === 'app') return APPS[node.app].icon;
    return big ? DOC_ICON : DOC_SMALL;
  }
  function chainOf(id) {
    var chain = [];
    var cur = id;
    while (cur) { chain.unshift(INDEX[cur]); cur = PARENT[cur]; }
    return chain;
  }
  function pathText(id) { return chainOf(id).map(function (n) { return n.name; }).join(' / '); }

  /* ---------- State ---------- */

  var state = {
    currentId: 'projects',
    history: ['projects'],
    histIndex: 0,
    selected: null,
    view: 'icons',
    sort: { key: 'name', dir: 1 },
    query: '',
    expanded: { root: true, projects: true },
    sidebarOpen: false
  };

  var els = {
    windowBody: $('#windowBody'), sidebar: $('#sidebar'), scrim: $('#scrim'), pane: $('#pane'),
    paneHead: $('#paneHead'), items: $('#items'), tree: $('#tree'), crumbs: $('#crumbs'),
    addressIco: $('#addressIco'), search: $('#search'), btnBack: $('#btnBack'), btnForward: $('#btnForward'),
    btnUp: $('#btnUp'), btnSidebar: $('#btnSidebar'), winTitle: $('#winTitle'), statusCount: $('#statusCount'),
    statusHint: $('#statusHint'), statusView: $('#statusView'), ctx: $('#ctx'), overlay: $('#overlay'),
    modal: $('#modal'), modalTitle: $('#modalTitle'), modalBody: $('#modalBody'), modalClose: $('#modalClose'),
    toast: $('#toast'), clock: $('#clock')
  };

  /* ---------- Tree & breadcrumbs ---------- */

  function treeHTML(node, depth) {
    var isFolder = node.type === 'folder';
    var isOpen = isFolder && state.expanded[node.id];
    var current = isFolder && node.id === state.currentId && !state.query;
    var twisty = isFolder && node.children && node.children.length
      ? '<button type="button" class="twisty" data-twisty="' + node.id + '" aria-expanded="' + !!isOpen + '" aria-label="' + (isOpen ? 'Collapse ' : 'Expand ') + esc(node.name) + '">' + CHEVRON + '</button>'
      : '<span class="twisty spacer" aria-hidden="true"></span>';
    var html = '<li role="none"><div class="tree-row' + (current ? ' current' : '') + '" role="treeitem"' + (isFolder ? ' aria-expanded="' + !!isOpen + '"' : '') + (current ? ' aria-current="page"' : '') + ' style="--d:' + depth + '">' +
      twisty +
      '<button type="button" class="tree-go" data-go-id="' + node.id + '" title="' + esc(node.name) + '"><span class="tree-ico">' + glyph(node, false) + '</span><span class="tree-label">' + esc(node.name) + '</span></button>' +
      '</div>';
    if (isFolder && isOpen && node.children && node.children.length) {
      html += '<ul role="group">' + node.children.map(function (c) { return treeHTML(c, depth + 1); }).join('') + '</ul>';
    }
    return html + '</li>';
  }

  function renderTree() {
    els.tree.innerHTML = treeHTML(FS, 0);
  }

  function renderCrumbs() {
    var chain = chainOf(state.currentId);
    els.crumbs.innerHTML = chain.map(function (node, i) {
      var last = i === chain.length - 1;
      return (i ? '<span class="crumb-sep" aria-hidden="true">/</span>' : '') +
        '<button type="button" class="crumb" data-crumb="' + node.id + '"' + (last ? ' aria-current="page"' : '') + '>' + esc(node.name) + '</button>';
    }).join('');
    els.addressIco.innerHTML = FOLDER_SMALL;
  }

  /* ---------- Entries: search, sort, describe ---------- */

  function searchIndex(query) {
    var q = query.toLowerCase();
    var hits = [];
    Object.keys(INDEX).forEach(function (id) {
      var node = INDEX[id];
      if (node.id === 'root') return;
      var hay = node.name + ' ' + (node.desc || '');
      if (node.type === 'app') {
        var app = APPS[node.app];
        hay += ' ' + [app.title, app.tagline, app.desc, app.tags.join(' '), app.display].join(' ');
      }
      if (node.type === 'doc' && node.doc) hay += ' ' + node.doc.lines.join(' ');
      if (hay.toLowerCase().indexOf(q) !== -1) hits.push(node);
    });
    return hits;
  }

  function sortValue(node, key) {
    if (key === 'name') return node.name.toLowerCase();
    if (key === 'type') return typeLabel(node).toLowerCase();
    if (key === 'size') return sizeValue(node);
    return node.modified || '';
  }

  function sortEntries(list, searching) {
    var key = state.sort.key;
    var dir = state.sort.dir;
    return list.slice().sort(function (a, b) {
      if (!searching) {
        var af = a.type === 'folder', bf = b.type === 'folder';
        if (af !== bf) return af ? -1 : 1;
      }
      var av = sortValue(a, key), bv = sortValue(b, key);
      var result = (typeof av === 'number' && typeof bv === 'number') ? av - bv : String(av).localeCompare(String(bv), 'en', { numeric: true });
      if (result !== 0) return result * dir;
      return a.name.localeCompare(b.name, 'en', { numeric: true });
    });
  }

  function metaFor(node, searching) {
    if (searching) {
      if (node.type === 'folder') return plural(node.children ? node.children.length : 0, 'item');
      return 'in ' + INDEX[PARENT[node.id]].name;
    }
    if (node.type === 'folder') return plural(node.children ? node.children.length : 0, 'item');
    if (node.type === 'app') return 'Web app · ' + sizeLabel(node);
    return (/\.md$/i.test(node.name) ? 'Markdown' : 'Text') + ' · ' + sizeLabel(node);
  }

  /* ---------- Pane rendering ---------- */

  function headHTML(icon, eyebrow, title, desc) {
    return '<div class="pane-head-icon">' + icon + '</div>' +
      '<div class="pane-head-copy"><div class="pane-eyebrow">' + eyebrow + '</div>' +
      '<h1 class="pane-title">' + title + '</h1>' +
      '<p class="pane-desc">' + desc + '</p></div>';
  }

  function iconCardHTML(node, index, searching) {
    var sel = state.selected === node.id;
    var iconCls = 'item-icon' + (node.type === 'doc' ? ' doc' : '');
    return '<button type="button" class="item" data-id="' + node.id + '" aria-selected="' + sel + '" style="--i:' + Math.min(index, 14) + '">' +
      '<span class="' + iconCls + '">' + glyph(node, true) + '</span>' +
      '<span class="item-name">' + esc(node.name) + '</span>' +
      '<span class="item-meta">' + esc(metaFor(node, searching)) + '</span>' +
      '</button>';
  }

  function detailsHTML(entries, searching) {
    var sort = state.sort;
    function headBtn(key, label, cls) {
      var active = sort.key === key;
      var arrow = active ? '<span class="arrow" aria-hidden="true">' + (sort.dir === 1 ? '▲' : '▼') + '</span>' : '';
      return '<button type="button" data-sort="' + key + '" class="' + (cls || '') + '" data-active="' + active + '" aria-label="Sort by ' + label + '">' + label + arrow + '</button>';
    }
    var html = '<div class="details-head">' +
      headBtn('name', 'Name') + headBtn('type', 'Type') + headBtn('size', 'Size', 'c-size-h') + headBtn('modified', 'Modified', 'c-date-h') +
      '</div>';
    html += entries.map(function (node, i) {
      var sel = state.selected === node.id;
      return '<button type="button" class="row" data-id="' + node.id + '" aria-selected="' + sel + '" style="--i:' + Math.min(i, 16) + '">' +
        '<span class="c-name"><span class="mini">' + glyph(node, false) + '</span><span class="label">' + esc(node.name) + '</span></span>' +
        '<span class="c-type">' + esc(typeLabel(node)) + '</span>' +
        '<span class="c-size">' + esc(sizeLabel(node)) + '</span>' +
        '<span class="c-date">' + esc(dateLabel(node.modified)) + '</span>' +
        '</button>';
    }).join('');
    return html;
  }

  function emptyHTML(query) {
    return '<div class="empty">' + SEARCH_ICON +
      '<h3>Nothing matches “' + esc(query) + '”</h3>' +
      '<p>No files, folders or tags in this portfolio match that. Try “chess”, “maze”, “geography” or “dominion”.</p>' +
      '<button type="button" data-act="clear-search">Clear search</button></div>';
  }

  function renderPane() {
    var searching = !!state.query;
    var folder = INDEX[state.currentId];
    var entries = searching ? sortEntries(searchIndex(state.query), true) : sortEntries(folder.children || [], false);

    if (searching) {
      els.paneHead.innerHTML = headHTML(
        SEARCH_ICON,
        '<span class="tag">' + plural(entries.length, 'match') + '</span><span>across Portfolio</span>',
        'Search: “' + esc(state.query) + '”',
        'Looking in file names, folders, tags and descriptions. Press <em>Esc</em> to clear.'
      );
    } else {
      var chain = chainOf(folder.id).map(function (n) { return n.name; });
      var where = chain.length > 1 ? chain.slice(0, -1).join(' / ') : 'Local folder';
      els.paneHead.innerHTML = headHTML(
        FOLDER_ICON,
        '<span class="tag">' + plural(entries.length, 'item') + '</span><span>' + esc(where) + '</span>',
        esc(folder.name),
        esc(folder.desc || '')
      );
    }

    if (!entries.length) {
      els.items.className = 'items';
      els.items.innerHTML = emptyHTML(state.query);
    } else if (state.view === 'details') {
      els.items.className = 'items details';
      els.items.innerHTML = detailsHTML(entries, searching);
    } else {
      els.items.className = 'items';
      els.items.innerHTML = entries.map(function (node, i) { return iconCardHTML(node, i, searching); }).join('');
    }

    updateStatus(entries.length, searching);
  }

  function updateStatus(count, searching) {
    var sel = state.selected ? INDEX[state.selected] : null;
    els.statusCount.textContent = (searching ? plural(count, 'match') : plural(count, 'item')) + (sel ? ' · 1 selected' : '');
    if (sel) {
      els.statusHint.textContent = '↵ open ' + sel.name + ' · right-click for options';
    } else if (searching) {
      els.statusHint.textContent = 'Double-click a result to open it';
    } else {
      els.statusHint.textContent = 'Double-click or press ↵ to open';
    }
    els.statusView.textContent = state.view === 'details' ? 'Details view' : 'Icon view';
    els.winTitle.textContent = (searching ? 'Search results' : INDEX[state.currentId].name) + ' — File Explorer';
  }

  function updateNavButtons() {
    els.btnBack.disabled = state.histIndex <= 0;
    els.btnForward.disabled = state.histIndex >= state.history.length - 1;
    els.btnUp.disabled = !PARENT[state.currentId];
  }

  function renderAll() {
    renderCrumbs();
    renderTree();
    renderPane();
    updateNavButtons();
    Array.prototype.forEach.call(document.querySelectorAll('.viewtoggle button'), function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-view') === state.view));
    });
  }

  /* ---------- Selection & navigation ---------- */

  function select(id) {
    state.selected = id || null;
    Array.prototype.forEach.call(els.items.querySelectorAll('[data-id]'), function (el) {
      el.setAttribute('aria-selected', String(el.getAttribute('data-id') === state.selected));
    });
    var searching = !!state.query;
    var count = els.items.querySelectorAll('[data-id]').length;
    updateStatus(count, searching);
  }

  function clearQuery() {
    state.query = '';
    els.search.value = '';
  }

  function navigate(id, push) {
    var node = INDEX[id];
    if (!node || node.type !== 'folder') return;
    hideCtx();
    if (state.query) clearQuery();
    state.currentId = id;
    state.selected = null;
    state.expanded[id] = true;
    if (push !== false) {
      if (state.history[state.histIndex] !== id) {
        state.history = state.history.slice(0, state.histIndex + 1);
        state.history.push(id);
        state.histIndex = state.history.length - 1;
      }
    }
    els.pane.scrollTop = 0;
    renderAll();
    setSidebar(false);
  }

  function goHistory(step) {
    var next = state.histIndex + step;
    if (next < 0 || next >= state.history.length) return;
    state.histIndex = next;
    state.currentId = state.history[next];
    state.selected = null;
    state.expanded[state.currentId] = true;
    hideCtx();
    if (state.query) clearQuery();
    els.pane.scrollTop = 0;
    renderAll();
  }

  function goUp() {
    var parent = PARENT[state.currentId];
    if (parent) navigate(parent);
  }

  function openItem(id) {
    var node = INDEX[id];
    if (!node) return;
    if (node.type === 'folder') { navigate(id); return; }
    select(id);
    if (node.type === 'app') openProject(node);
    else openDoc(node);
  }

  /* ---------- Sidebar (mobile drawer) ---------- */

  function setSidebar(open) {
    state.sidebarOpen = !!open;
    els.windowBody.classList.toggle('sidebar-open', state.sidebarOpen);
    els.btnSidebar.setAttribute('aria-expanded', String(state.sidebarOpen));
  }

  /* ---------- Toast & clipboard ---------- */

  var toastTimer = null;
  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('show'); }, 2300);
  }

  function copyLink(url, btn) {
    function done() {
      toast('Link copied — ' + url.replace(/^https?:\/\//, ''));
      if (btn) {
        if (!btn.dataset.orig) btn.dataset.orig = btn.innerHTML;
        btn.textContent = 'Copied ✓';
        clearTimeout(btn._timer);
        btn._timer = setTimeout(function () { btn.innerHTML = btn.dataset.orig; }, 1700);
      }
    }
    function fallback() {
      var area = document.createElement('textarea');
      area.value = url;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); } catch (err) { /* noop */ }
      document.body.removeChild(area);
      done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- Context menu ---------- */

  var ctxTarget = null;

  function showCtx(event, id) {
    var node = INDEX[id];
    if (!node) return;
    ctxTarget = id;
    select(id);
    var copyBtn = els.ctx.querySelector('[data-act="copy"]');
    copyBtn.hidden = node.type !== 'app';
    els.ctx.hidden = false;
    var rect = els.ctx.getBoundingClientRect();
    var x = Math.max(8, Math.min(event.clientX, window.innerWidth - rect.width - 8));
    var y = Math.max(8, Math.min(event.clientY, window.innerHeight - rect.height - 8));
    els.ctx.style.left = x + 'px';
    els.ctx.style.top = y + 'px';
    var first = els.ctx.querySelector('button:not([hidden])');
    if (first) first.focus({ preventScroll: true });
  }

  function hideCtx() {
    if (els.ctx.hidden) return;
    els.ctx.hidden = true;
    ctxTarget = null;
  }

  /* ---------- Modal windows ---------- */

  var lastFocus = null;

  function openModal(options) {
    hideCtx();
    lastFocus = document.activeElement;
    els.modalTitle.textContent = options.title;
    els.modalBody.innerHTML = options.html;
    els.modalBody.scrollTop = 0;
    if (options.accent) els.modal.style.setProperty('--accent', options.accent);
    else els.modal.style.removeProperty('--accent');
    els.overlay.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(function () {
      if (!els.overlay.hidden) els.modalClose.focus({ preventScroll: true });
    });
  }

  function closeModal() {
    if (els.overlay.hidden) return;
    els.overlay.hidden = true;
    els.modalBody.innerHTML = '';
    els.modal.style.removeProperty('--accent');
    document.body.classList.remove('modal-open');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }

  function trapFocus(event) {
    if (event.key !== 'Tab') return;
    var focusables = Array.prototype.filter.call(
      els.modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null || el === document.activeElement; }
    );
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  function openProject(node) {
    var app = APPS[node.app];
    var facts = [
      ['URL', '<a href="' + esc(app.url) + '" target="_blank" rel="noopener noreferrer">' + esc(app.display) + '</a>'],
      ['Type', 'Web app'],
      ['Status', '● Live'],
      ['Size', esc(app.size)],
      ['Updated', esc(dateLabel(app.modified))]
    ];
    var html = '<article class="project" style="--p-accent:' + app.accent + ';--p-bg:' + app.bg + '">' +
      '<div class="project-left">' +
        '<div class="app-tile">' + app.icon + '</div>' +
        '<dl class="project-facts">' + facts.map(function (f) { return '<div class="fact"><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl>' +
      '</div>' +
      '<div class="project-right">' +
        '<span class="project-kicker"><span class="dot"></span>' + esc(app.kicker) + '</span>' +
        '<h2 class="project-title">' + esc(app.title) + '</h2>' +
        '<p class="project-tagline">' + esc(app.tagline) + '</p>' +
        '<p class="project-desc">' + esc(app.desc) + '</p>' +
        '<div class="project-tags">' + app.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="project-actions">' +
          '<a class="act act-primary" href="' + esc(app.url) + '" target="_blank" rel="noopener noreferrer" data-autofocus>Launch app ' + ARROW + '</a>' +
          '<button type="button" class="act act-ghost" data-copy="' + esc(app.url) + '">' + COPY_ICON + 'Copy link</button>' +
        '</div>' +
        '<div class="project-note">Opens in a new tab · ' + esc(app.url) + '</div>' +
      '</div>' +
    '</article>';
    openModal({ title: node.name + ' — Preview', html: html, accent: app.accent });
  }

  function docHTML(node) {
    var doc = node.doc;
    var lines = doc.lines.map(function (raw) {
      var cls = '';
      var text = raw;
      if (raw.indexOf('# ') === 0) { cls = 'head'; text = raw.slice(2); }
      else if (raw.indexOf('> ') === 0) { cls = 'quote'; text = raw.slice(2); }
      else if (raw.indexOf('─') === 0) { cls = 'rule'; }
      var safe = esc(text).replace(/\*([^*]+)\*/g, '<em>$1</em>');
      if (!safe) safe = '&nbsp;';
      return '<div class="doc-line ' + cls + '">' + safe + '</div>';
    }).join('');
    var foot = '';
    if (doc.cta) {
      foot = '<div class="doc-foot"><a class="act act-primary" href="' + esc(doc.cta.href) + '" target="_blank" rel="noopener noreferrer">' + esc(doc.cta.label) + ' ' + ARROW + '</a></div>';
    }
    return '<div class="doc">' +
      '<div class="doc-bar"><i></i>' + esc(node.name) + ' · ' + doc.lines.length + ' lines · read only</div>' +
      '<div class="doc-lines">' + lines + '</div>' + foot +
    '</div>';
  }

  function openDoc(node) {
    openModal({ title: node.name + ' — Notepad', html: docHTML(node), accent: null });
  }

  /* ---------- Events ---------- */

  els.pane.addEventListener('click', function (event) {
    var clear = event.target.closest('[data-act="clear-search"]');
    if (clear) { clearQuery(); state.selected = null; renderAll(); els.search.focus(); return; }
    var sortBtn = event.target.closest('[data-sort]');
    if (sortBtn) {
      var key = sortBtn.getAttribute('data-sort');
      if (state.sort.key === key) state.sort.dir *= -1;
      else { state.sort.key = key; state.sort.dir = key === 'modified' ? -1 : 1; }
      renderPane();
      return;
    }
    var item = event.target.closest('[data-id]');
    if (item) { select(item.getAttribute('data-id')); return; }
    if (state.selected) select(null);
  });

  els.pane.addEventListener('dblclick', function (event) {
    var item = event.target.closest('[data-id]');
    if (item) openItem(item.getAttribute('data-id'));
  });

  els.pane.addEventListener('contextmenu', function (event) {
    var item = event.target.closest('[data-id]');
    if (!item) return;
    event.preventDefault();
    showCtx(event, item.getAttribute('data-id'));
  });

  els.pane.addEventListener('keydown', function (event) {
    var item = event.target.closest ? event.target.closest('[data-id]') : null;
    if (!item) return;
    if (event.key === 'Enter') { event.preventDefault(); openItem(item.getAttribute('data-id')); return; }
    var keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (keys.indexOf(event.key) === -1) return;
    var all = Array.prototype.slice.call(els.items.querySelectorAll('[data-id]'));
    var index = all.indexOf(item);
    if (index === -1) return;
    var next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = Math.min(all.length - 1, index + 1);
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = Math.max(0, index - 1);
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = all.length - 1;
    event.preventDefault();
    all[next].focus();
    select(all[next].getAttribute('data-id'));
  });

  els.crumbs.addEventListener('click', function (event) {
    var crumb = event.target.closest('[data-crumb]');
    if (crumb) navigate(crumb.getAttribute('data-crumb'));
  });

  els.tree.addEventListener('click', function (event) {
    var twisty = event.target.closest('[data-twisty]');
    if (twisty) {
      var tid = twisty.getAttribute('data-twisty');
      state.expanded[tid] = !state.expanded[tid];
      renderTree();
      var again = els.tree.querySelector('[data-twisty="' + tid + '"]');
      if (again) again.focus({ preventScroll: true });
      return;
    }
    var go = event.target.closest('[data-go-id]');
    if (!go) return;
    var node = INDEX[go.getAttribute('data-go-id')];
    if (!node) return;
    if (node.type === 'folder') { navigate(node.id); return; }
    var parentId = PARENT[node.id];
    if (parentId) {
      if (state.query) clearQuery();
      state.currentId = parentId;
      state.expanded[parentId] = true;
      state.selected = node.id;
      if (state.history[state.histIndex] !== parentId) {
        state.history = state.history.slice(0, state.histIndex + 1);
        state.history.push(parentId);
        state.histIndex = state.history.length - 1;
      }
      els.pane.scrollTop = 0;
      renderAll();
    }
    setSidebar(false);
    openItem(node.id);
  });

  els.search.addEventListener('input', function () {
    state.query = els.search.value.trim();
    state.selected = null;
    renderPane();
  });
  els.search.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      if (els.search.value) { clearQuery(); state.selected = null; renderPane(); }
      els.search.blur();
    }
  });

  els.btnBack.addEventListener('click', function () { goHistory(-1); });
  els.btnForward.addEventListener('click', function () { goHistory(1); });
  els.btnUp.addEventListener('click', goUp);

  Array.prototype.forEach.call(document.querySelectorAll('.viewtoggle button'), function (btn) {
    btn.addEventListener('click', function () {
      var view = btn.getAttribute('data-view');
      if (view === state.view) return;
      state.view = view;
      renderAll();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (btn) {
    btn.addEventListener('click', function () { navigate(btn.getAttribute('data-go')); });
  });
  $('#brandHome').addEventListener('click', function (event) { event.preventDefault(); navigate('projects'); });

  els.btnSidebar.addEventListener('click', function () { setSidebar(!state.sidebarOpen); });
  els.scrim.addEventListener('click', function () { setSidebar(false); });

  els.ctx.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-act]');
    if (!btn || !ctxTarget) return;
    var id = ctxTarget;
    var act = btn.getAttribute('data-act');
    hideCtx();
    if (act === 'open') openItem(id);
    if (act === 'copy' && INDEX[id] && INDEX[id].type === 'app') copyLink(APPS[INDEX[id].app].url);
  });

  els.modalClose.addEventListener('click', closeModal);
  els.overlay.addEventListener('mousedown', function (event) {
    if (event.target === els.overlay) closeModal();
  });
  els.modalBody.addEventListener('click', function (event) {
    var copyBtn = event.target.closest('[data-copy]');
    if (copyBtn) copyLink(copyBtn.getAttribute('data-copy'), copyBtn);
  });

  document.addEventListener('keydown', function (event) {
    if (!els.overlay.hidden) {
      if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
      trapFocus(event);
      return;
    }
    if (event.key === 'Escape') {
      if (!els.ctx.hidden) { hideCtx(); return; }
      if (state.selected) { select(null); return; }
    }
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      var tag = (event.target.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea') { event.preventDefault(); els.search.focus(); els.search.select(); }
    }
  });

  document.addEventListener('pointerdown', function (event) {
    if (!els.ctx.hidden && !event.target.closest('#ctx')) hideCtx();
  });
  window.addEventListener('resize', hideCtx);
  window.addEventListener('blur', hideCtx);
  els.pane.addEventListener('scroll', hideCtx);

  /* ---------- Clock ---------- */

  function tick() {
    var now = new Date();
    var day = now.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' });
    var time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    els.clock.textContent = day + ' · ' + time;
    els.clock.setAttribute('datetime', now.toISOString());
  }

  /* ---------- Boot ---------- */

  renderAll();
  setSidebar(window.innerWidth > 760);
  tick();
  setInterval(tick, 20000);

  var appCount = Object.keys(APPS).length;
  var docCount = 0;
  Object.keys(INDEX).forEach(function (id) { if (INDEX[id].type === 'doc') docCount++; });
  var liveCount = $('#liveCount');
  var driveNote = $('#driveNote');
  if (liveCount) liveCount.textContent = appCount + ' apps live';
  if (driveNote) driveNote.textContent = '38% full · ' + appCount + ' apps, ' + docCount + ' doc' + (docCount === 1 ? '' : 's');
})();
