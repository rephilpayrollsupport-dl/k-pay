/* K-Pay · Kaagapay sa Payroll — Payroll Concerns and Resolution Portal (GitHub Pages + Supabase) */
(function () {
'use strict';
var CFG = window.PC_CONFIG || {}, sb = null;
var S = { user: null, me: null, seg: null, set: {}, dl: {}, types: [], stations: [], stById: {}, route: '', q: {} };
var PROGS = { CAP: 'CAPAREL', SSCC: 'SSCC', HO: 'Head Office' }, SEGMENTS = { SC: 'SSCC & CAPAREL', HO: 'Head-Office Employees' }, PROG_OF_SEG = { SC: ['CAP', 'SSCC'], HO: ['HO'] };
var GROUPS = ['NORTH', 'SOUTH', 'VISMIN'], STATUSES = ['Draft', 'Submitted', 'Returned', 'Validated', 'Rejected', 'Endorsed'], OUTCOMES = ['With Add-back', 'No Add-back', 'Complete Payment'];
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], DAYL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var ERR = {
  DEADLINE_PASSED: 'The deadline for this cut-off has passed. Ask the Payroll team if it can be extended.',
  EMPLOYEE_NOT_IN_STATION: 'Pick the employee from your station’s list.', LOCKED: 'This concern can no longer be changed.',
  FUTURE_DATE: 'One of the dates has not happened yet.', DATES_IN_TWO_CUTOFFS: 'The dates are in two different cut-offs.',
  NO_STATION: 'Pick the station.', NO_DATES: 'Add at least one date.', BAD_STATUS: 'That change is not allowed.', NOT_ALLOWED: 'You are not allowed to do that.',
  INVITE_INVALID: 'The email or invite code is not right, or the code was already used.', 'Database error saving new user': 'The email or invite code is not right, or the code was already used.',
  'Invalid login credentials': 'Wrong email/username or password.', SHORT_PASSWORD: 'The password needs at least 8 characters.',
  LOGIN_TAKEN: 'That email/username is already used by another login.', STATION_HAS_LOGIN: 'This station already has a login. Change its email or password instead.', BAD_LOGIN: 'Type an email or a username.'
};

/* ---------- small helpers ---------- */
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function e(v) { return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function p2(n) { return ('0' + n).slice(-2); }
function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function D(s) { return new Date(s + 'T00:00:00'); }
function addDays(s, n) { var d = D(s); d.setDate(d.getDate() + n); return iso(d); }
function today() { return iso(new Date()); }
function md(s) { var d = D(s); return MON[d.getMonth()] + ' ' + p2(d.getDate()); }
function mdy(s) { var d = D(s); return MON[d.getMonth()] + ' ' + p2(d.getDate()) + ', ' + d.getFullYear(); }
function dtime(t) { if (!t) return ''; var d = new Date(t), h = d.getHours(); return MON[d.getMonth()] + ' ' + p2(d.getDate()) + ', ' + d.getFullYear() + ' ' + (h % 12 || 12) + ':' + p2(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM'); }
function tshort(t) { var d = new Date(t), h = d.getHours(); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + p2(d.getDate()) + ' · ' + (h % 12 || 12) + ':' + p2(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM'); }
function ref(id) { return 'PC-' + ('00000' + id).slice(-6); }
function peso(n) { return '₱' + (+n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function ordn(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function rand(n, set) { set = set || 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; var a = new Uint32Array(n), o = ''; crypto.getRandomValues(a); for (var i = 0; i < n; i++) o += set[a[i] % set.length]; return o; }
var LOGIN_DOMAIN = (CFG.loginDomain || 'payroll-portal.app').toLowerCase();
function slugName(n) { return String(n || '').toLowerCase().replace(/^\s*\d+\s*-\s*/, '').replace(/\s*-\s*[a-z]+\s*$/, '').replace(/[^a-z0-9]/g, ''); }
function loginEmail(v) { v = String(v || '').trim().toLowerCase(); if (!v) return ''; if (v.indexOf('@') >= 0) return v; var st = S.stations && S.stations.filter(function (s) { return s.no === +v; })[0]; return (/^\d+$/.test(v) && st ? slugName(st.name) : slugName(v) || v.replace(/[^a-z0-9._-]/g, '')) + '@' + LOGIN_DOMAIN; }
function userLabel(em) { em = String(em || ''); return em.slice(-LOGIN_DOMAIN.length - 1) === '@' + LOGIN_DOMAIN ? em.slice(0, -LOGIN_DOMAIN.length - 1) : em; }
function errText(er) { var m = (er && (er.message || er.msg || er.error_description)) || String(er || 'Something went wrong'); for (var k in ERR) if (m.indexOf(k) >= 0) return ERR[k]; return m; }

/* ---------- cut-offs and deadlines (same rules as in the database) ---------- */
function semi() { return [Math.max(1, Math.min(28, +S.set.semi_a || 6)), Math.max(2, Math.min(28, +S.set.semi_b || 22))]; }
function semiText() { var s = semi(); return ordn(s[0]) + ' – ' + ordn(s[1] - 1) + ' · ' + ordn(s[1]) + ' – ' + ordn(s[0] - 1); }
function period(prog, d) {
  var x = D(d);
  if (prog === 'CAP') { var s0 = new Date(x); s0.setDate(x.getDate() - x.getDay()); var e0 = new Date(s0); e0.setDate(s0.getDate() + 6); return [iso(s0), iso(e0)]; }
  var a = semi()[0], b = semi()[1], dd = x.getDate(), y = x.getFullYear(), m = x.getMonth();
  if (dd >= a && dd < b) return [iso(new Date(y, m, a)), iso(new Date(y, m, b - 1))];
  if (dd >= b) return [iso(new Date(y, m, b)), iso(new Date(y, m + 1, a - 1))];
  return [iso(new Date(y, m - 1, b)), iso(new Date(y, m, a - 1))];
}
function pshift(prog, start, n) { var p = period(prog, start); for (var i = 0; i < Math.abs(n); i++) p = n > 0 ? period(prog, addDays(p[1], 1)) : period(prog, addDays(p[0], -1)); return p; }
function plabel(s, en, long) { var a = D(s), b = D(en); return MON[a.getMonth()] + ' ' + p2(a.getDate()) + ' – ' + MON[b.getMonth()] + ' ' + p2(b.getDate()) + (long ? ', ' + b.getFullYear() : ''); }
function plabelOf(prog, s, long) { return plabel(s, period(prog, s)[1], long); }
function deadline(prog, start) {   // Date or null
  var k = prog + '|' + start; if (S.dl[k]) return new Date(S.dl[k]);
  var days = S.set['dl_days_' + prog], tm = S.set['dl_time_' + prog] || '17:00';
  if (days === undefined || days === null || days === '') return null;
  var en = D(period(prog, start)[1]); en.setDate(en.getDate() + (+days)); var t = tm.split(':'); en.setHours(+t[0], +t[1], 0, 0); return en;
}
function isOpen(prog, start) { var d = deadline(prog, start); return !d || Date.now() <= d.getTime(); }
function dueText(d) {
  if (!d) return 'No deadline set'; var left = d.getTime() - Date.now(), h = d.getHours(), tm = (h % 12 || 12) + ':' + p2(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM');
  if (left < 0) return 'Closed ' + MON[d.getMonth()] + ' ' + p2(d.getDate()) + ', ' + tm;
  if (left < 3600e3) return 'Closes in ' + Math.max(1, Math.floor(left / 60e3)) + ' min';
  if (left < 86400e3) return 'Closes in ' + Math.floor(left / 3600e3) + ' h · ' + tm;
  return 'Until ' + DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + p2(d.getDate()) + ' · ' + tm;
}
function openPeriods(prog, look) { var out = [], p = period(prog, today()); for (var i = 0; i < (look || 6); i++) { if (isOpen(prog, p[0])) out.push(p); p = pshift(prog, p[0], -1); } return out; }
function datesLabel(csv, year) {
  var ds = String(csv || '').split(',').filter(Boolean).sort(), out = [], last = '';
  ds.forEach(function (d) { var x = D(d), m = MON[x.getMonth()]; out.push((m === last ? '' : m + ' ') + x.getDate()); last = m; });
  return out.join(', ') + (year && ds.length ? ', ' + D(ds[ds.length - 1]).getFullYear() : '');
}
function progDesc(p) { return p === 'CAP' ? 'Weekly · Sunday to Saturday' : semiText(); }
function pbadge(p) { return '<span class="pb p-' + p.toLowerCase() + '">' + e(PROGS[p] || p) + '</span>'; }
function badge(st) { return '<span class="badge b-' + st.toLowerCase() + '">' + e(st === 'Endorsed' ? 'Endorsed to HR' : st) + '</span>'; }
function obadge(o) { if (!o) return ''; return '<span class="badge ' + ({ 'With Add-back': 'oa', 'No Add-back': 'on', 'Complete Payment': 'oc' }[o] || 'on') + '">' + e(o) + '</span>'; }
function cperiod(c, long) { return plabel(c.cutoff, c.cutoff_end, long); }
function place(c) { return c.seg === 'HO' ? (c.department || 'Head Office') : ((S.stById[c.station_id] || {}).name || ''); }
function grpOf(c) { return c.seg === 'HO' ? 'HEAD OFFICE' : ((S.stById[c.station_id] || {}).grp || ''); }

/* ---------- UI feedback ---------- */
var toastT;
function toast(msg, bad) { var t = $('#toast'); t.innerHTML = msg; t.className = 'toast' + (bad ? ' bad' : ''); clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'toast hidden'; }, bad ? 7000 : 4500); }
function busy(on, txt, pct) { var b = $('#busy'); b.classList.toggle('hidden', !on); if (txt) $('#busy-t').textContent = txt; var pg = $('#busy-p'); pg.classList.toggle('hidden', pct === undefined || pct === null); if (pct !== undefined && pct !== null) $('i', pg).style.width = Math.round(pct * 100) + '%'; }
function flash(msg, kind) { S.flash = S.flash || []; S.flash.push([kind || 'ok', msg]); }
async function run(label, fn) { busy(true, label); try { return await fn(); } catch (er) { console.error(er); toast(e(errText(er)), true); throw er; } finally { busy(false); } }
function must(r) { if (r && r.error) throw r.error; return r ? r.data : null; }

/* ---------- data ---------- */
async function fetchAll(build, size) {   // Supabase returns at most 1,000 rows per request: read page by page
  size = size || 1000; var out = [], from = 0;
  for (;;) { var r = await build().range(from, from + size - 1); if (r.error) throw r.error; out = out.concat(r.data || []); if (!r.data || r.data.length < size) break; from += size; }
  return out;
}
async function loadBasics() {
  var r = await Promise.all([sb.from('settings').select('k,v'), sb.from('deadlines').select('prog,cutoff,deadline'), sb.from('concern_types').select('name,sort,active').order('sort'), fetchAll(function () { return sb.from('stations').select('*').order('no'); })]);
  S.set = {}; (must(r[0]) || []).forEach(function (x) { S.set[x.k] = x.v; });
  S.dl = {}; (must(r[1]) || []).forEach(function (x) { if (x.deadline) S.dl[x.prog + '|' + x.cutoff] = x.deadline; });
  S.typesAll = must(r[2]) || []; S.types = S.typesAll.filter(function (t) { return t.active; }).map(function (t) { return t.name; });
  S.stations = r[3]; S.stById = {}; S.stations.forEach(function (s) { S.stById[s.id] = s; });
}
function ownerKey() { return S.me.role === 'station' && S.me.station_id ? 'S' + S.me.station_id : 'U' + S.me.id; }
function ownerFilter(q) { return S.me.role === 'station' && S.me.station_id ? q.eq('station_id', S.me.station_id) : q.eq('user_id', S.me.id); }
async function logAct(cid, action, note) { await sb.from('concern_log').insert({ concern_id: cid, user_id: S.me.id, who: S.me.name || userLabel(S.me.email), action: action, note: note || null }); }
function loadScript(src) { return new Promise(function (ok, bad) { if ($('script[src="' + src + '"]')) return ok(); var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { bad(new Error('Could not load ' + src)); }; document.head.appendChild(s); }); }
function needXLSX() { return typeof XLSX !== 'undefined' ? Promise.resolve() : loadScript('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'); }

/* ---------- router ---------- */
function go(page, q) { var h = '#/' + page + (q ? '?' + new URLSearchParams(q).toString() : ''); if (location.hash === h) route(); else location.hash = h; }
function parseHash() { var h = location.hash.replace(/^#\/?/, ''), i = h.indexOf('?'); return { page: (i < 0 ? h : h.slice(0, i)) || 'home', q: Object.fromEntries(new URLSearchParams(i < 0 ? '' : h.slice(i + 1))) }; }
var PAGES = {}, ADMIN_PAGES = ['validate', 'endorse', 'batches', 'batch', 'all', 'users', 'stations', 'employees', 'settings', 'deadlines', 'attupload', 'setup'];
var routing = false;
async function route() {
  if (routing) return; routing = true;
  try {
    var r = parseHash(); S.route = r.page; S.q = r.q;
    if (!S.me) { if (r.page !== 'signup') r.page = 'login'; return await (PAGES[r.page])(); }
    if (S.me.must_change && r.page !== 'password') return go('password');
    if (S.me.role === 'admin' && !S.stations.length && r.page !== 'setup' && r.page !== 'password') return go('setup');
    if (ADMIN_PAGES.indexOf(r.page) >= 0 && S.me.role !== 'admin') return go('home');
    if (!S.seg && ['choose', 'password', 'setup', 'users', 'stations', 'employees', 'settings', 'deadlines', 'attupload'].indexOf(r.page) < 0) return go('choose');
    if (!PAGES[r.page]) return go('home');
    window.scrollTo(0, 0); document.body.classList.remove('drawer');
    await PAGES[r.page]();
  } catch (er) { console.error(er); toast(e(errText(er)), true); } finally { routing = false; }
}
window.addEventListener('hashchange', route);

/* ---------- layout ---------- */
function navItems() {
  if (S.me.role === 'admin') return [['home', '▦', 'Dashboard'], ['validate', '✓', 'Validate'], ['endorse', '➜', 'Endorse to HR'], ['batches', '▤', 'Endorsed'], ['all', '☰', 'All concerns'], ['deadlines', '⏱', 'Cut-offs & deadlines'], ['attupload', '🗓', 'Attendance'], ['raise', '+', 'Raise a concern'], ['users', '👤', 'Users'], ['stations', '⛽', 'Stations'], ['employees', '👥', 'Employees'], ['settings', '⚙', 'Settings']];
  return [['home', '⌂', 'Home'], ['raise', '+', 'Raise a concern'], ['mine', '☰', 'My concerns']];
}
function tabsFor() {
  if (S.me.role === 'admin') return [['home', '▦', 'Dashboard'], ['validate', '✓', 'Validate'], ['endorse', '➜', 'Endorse'], ['deadlines', '⏱', 'Deadlines'], ['menu', '≡', 'Menu']];
  return [['home', '⌂', 'Home'], ['raise', '+', 'Raise a concern'], ['mine', '☰', 'My concerns'], ['menu', '≡', 'Menu']];
}
async function badgeCounts() {
  var c = {};
  try {
    if (S.me.role === 'admin' && S.seg) c.validate = (await sb.from('concerns').select('id', { count: 'exact', head: true }).eq('seg', S.seg).eq('status', 'Submitted')).count || 0;
    else if (S.seg) c.mine = (await ownerFilter(sb.from('concerns').select('id', { count: 'exact', head: true }).eq('seg', S.seg).in('status', ['Draft', 'Returned']))).count || 0;
  } catch (er) {}
  return c;
}
async function page(title, kicker, html) {
  var counts = await badgeCounts(), p = S.route, root = $('#root');
  document.body.className = ''; document.title = title + ' · K-Pay';
  var fl = (S.flash || []).map(function (f) { return '<div class="alert ' + f[0] + '">' + f[1] + '</div>'; }).join(''); S.flash = [];
  root.innerHTML = '<div class="shell"><aside class="side" id="side"><a class="brand" href="#/home"><img src="psMark.png" alt=""><div><b>K-Pay</b><span>KAAGAPAY SA PAYROLL</span></div></a>' +
    (S.seg ? '<a class="segchip" href="#/choose"><small>Working on</small><b>' + e(SEGMENTS[S.seg]) + '</b><span>Switch ⇄</span></a>' : '') +
    '<nav>' + navItems().map(function (n) { return '<a href="#/' + n[0] + '" class="' + (p === n[0] ? 'on' : '') + '"><i>' + n[1] + '</i>' + e(n[2]) + (counts[n[0]] ? '<em>' + counts[n[0]] + '</em>' : '') + '</a>'; }).join('') + '</nav>' +
    '<div class="grow"></div><div class="who"><b>' + e(S.me.name || userLabel(S.me.email)) + '</b><span>' + e(userLabel(S.me.email)) + ' · ' + e(S.me.role === 'admin' ? 'Payroll team' : S.me.role === 'ho' ? 'Head Office' : 'Station') + '</span>' +
    '<div class="row"><a class="btn sm ghost" href="#/password">Password</a><button class="btn sm ghost" id="logout" type="button">Log out</button></div></div></aside>' +
    '<div class="backdrop" id="backdrop"></div><div class="main"><header class="mtop"><button class="ib" id="menu" type="button" aria-label="Menu">☰</button><img src="psMark.png" alt=""><div class="mt-t"><b>' + e(title) + '</b><span>' + e(S.seg ? SEGMENTS[S.seg] : 'K-Pay') + '</span></div></header>' +
    '<header class="phead"><div>' + (kicker ? '<div class="kick">' + e(kicker) + '</div>' : '') + '<h1>' + e(title) + '</h1></div></header>' +
    '<div class="page" id="pg">' + fl + html + '</div><footer class="foot">K-Pay · Kaagapay sa Payroll · Payroll Concerns and Resolution Portal</footer></div></div>' +
    '<nav class="tabs">' + tabsFor().map(function (t) { return t[0] === 'menu' ? '<button type="button" class="tab" id="tabmenu"><i>' + t[1] + '</i><span>' + t[2] + '</span></button>' : '<a class="tab ' + (p === t[0] ? 'on' : '') + '" href="#/' + t[0] + '"><i>' + t[1] + '</i><span>' + e(t[2]) + '</span>' + (counts[t[0]] ? '<em>' + counts[t[0]] + '</em>' : '') + '</a>'; }).join('') + '</nav>';
  function drawer(o) { document.body.classList.toggle('drawer', o); }
  ['#menu', '#tabmenu'].forEach(function (s) { var b = $(s); if (b) b.onclick = function () { drawer(!document.body.classList.contains('drawer')); }; });
  $('#backdrop').onclick = function () { drawer(false); };
  $$('.side nav a').forEach(function (a) { a.addEventListener('click', function () { drawer(false); }); });
  $('#logout').onclick = async function () { await sb.auth.signOut(); S.me = null; S.seg = null; try { sessionStorage.removeItem('pc_seg'); } catch (x) {} go('login'); };
  wire($('#pg'));
  return $('#pg');
}
function wire(root) {   // generic behaviours for the page
  $$('[data-confirm]', root).forEach(function (b) { b.addEventListener('click', function (ev) { if (!confirm(b.dataset.confirm)) { ev.preventDefault(); ev.stopImmediatePropagation(); } }, true); });
  $$('tr.rowlink', root).forEach(function (r) { r.addEventListener('click', function (ev) { if (!ev.target.closest('a,button,input,select,label,[data-stop]')) location.hash = r.dataset.href; }); });
  $$('[data-all]', root).forEach(function (a) { a.onchange = function () { $$('input[name="ids"]', root).forEach(function (c) { c.checked = a.checked; }); bulkCount(root); }; });
  root.addEventListener('change', function (ev) { if (ev.target.name === 'ids') bulkCount(root); });
  $$('[data-filter]', root).forEach(function (i) { i.oninput = function () { var q = i.value.toLowerCase(); $$(i.dataset.filter + ' tbody tr', root).forEach(function (r) { r.style.display = r.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none'; }); }; });
}
function bulkCount(root) { var n = $$('input[name="ids"]:checked', root).length, bar = $('#bulkbar', root); if (bar) { bar.classList.toggle('show', n > 0); var s = $('#selN', root); if (s) s.textContent = n; } }
function kpi(label, n, cls, href, sub) { var t = href ? 'a href="' + e(href) + '"' : 'div'; return '<' + t + ' class="kpi ' + (cls || '') + '"><b>' + e(n) + '</b><span>' + e(label) + '</span>' + (sub ? '<small>' + e(sub) + '</small>' : '') + '</' + (href ? 'a' : 'div') + '>'; }
function qs(o) { var a = {}; Object.keys(o).forEach(function (k) { if (o[k] !== '' && o[k] !== null && o[k] !== undefined) a[k] = o[k]; }); var s = new URLSearchParams(a).toString(); return s ? '?' + s : ''; }

/* ---------- concern lists ---------- */
function concernTable(rows, o) {
  o = o || {};
  if (!rows.length) return '<div class="empty">' + e(o.empty || 'Nothing here yet.') + '</div>';
  var h = '<div class="tw"><table class="t clist"><thead><tr>' + (o.check ? '<th class="c"><input type="checkbox" data-all aria-label="Select all"></th>' : '') +
    '<th>Ref</th><th>Employee</th><th>' + (S.seg === 'HO' ? 'Department' : 'Station') + '</th><th>Date(s)</th><th>Cut-off</th><th>Concern</th><th>Status</th></tr></thead><tbody>';
  rows.forEach(function (c) {
    var type = c.final_type || c.type;
    h += '<tr class="rowlink" data-href="#/view?id=' + c.id + '">' + (o.check ? '<td class="c c-ck" data-stop><input type="checkbox" name="ids" value="' + c.id + '"></td>' : '') +
      '<td class="nowrap c-ref"><a href="#/view?id=' + c.id + '"><b>' + ref(c.id) + '</b></a>' + (c.seg === 'SC' ? ' ' + pbadge(c.prog) : '') + '</td>' +
      '<td class="c-emp"><b>' + e(c.emp_name) + '</b><small>' + e([c.emp_id, c.position].filter(Boolean).join(' · ')) + '</small></td>' +
      '<td class="c-place">' + e(place(c)) + '</td><td class="c-date">' + e(datesLabel(c.dates)) + '</td><td class="nowrap c-cut">' + e(cperiod(c)) + '</td>' +
      '<td class="c-type">' + e(type) + (c.final_type && c.final_type !== c.type ? '<small class="chg">tagging corrected</small>' : '') + '<small class="clip">' + e(String(c.details || '').slice(0, 90)) + '</small></td>' +
      '<td class="nowrap c-st">' + badge(c.status) + (c.outcome ? ' ' + obadge(c.outcome) : '') + '</td></tr>';
  });
  return h + '</tbody></table></div>';
}

/* ================= Sign in / sign up ================= */
var LBTN = '<span class="btn-logo"><img src="rephil.png" alt="Rephil"></span><span>Sign in</span>';
function authShell(inner) {
  document.body.className = 'login'; document.title = 'Sign in · K-Pay';
  $('#root').innerHTML = '<section class="lg-art"><img class="lg-brand" src="psWide.png" alt="Payroll Support · Stations Department"><div class="lg-copy"><div class="kick">SSCC · CAPAREL · HEAD OFFICE</div>' +
    '<h1 class="lg-name">K-Pay</h1><div class="lg-tag">Kaagapay sa Payroll</div><div class="lg-sub">Payroll Concerns and Resolution Portal</div><p>Raise payroll concerns for your station or for Head-Office employees, and follow each one until it is endorsed to HR.</p>' +
    '<div class="lg-cards"><div><b>CAPAREL</b><span>Weekly · Sun – Sat</span></div><div><b>SSCC</b><span>' + e(semiText()) + '</span></div><div><b>Head Office</b><span>' + e(semiText()) + '</span></div></div>' +
    '<ol class="lg-steps"><li><b>Raise</b> a concern: pick the employee and see their HR attendance summary</li><li><b>Add</b> all the dates in the cut-off</li><li><b>Submit</b> before the deadline and follow each one to HR</li></ol></div>' +
    '<img class="lg-pic" src="cover.jpg" alt=""></section><section class="lg-form">' + inner + '</section>';
  $$('[data-eye]').forEach(function (b) { b.onclick = function () { var i = document.getElementById(b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; }; });
}
PAGES.login = async function () {
  if (!CFG.url || /YOUR-PROJECT/.test(CFG.url)) return authShell('<div class="lg-box"><img src="psMark.png" class="lg-mark" alt=""><h2>Almost ready</h2><div class="alert warn">Open <b>config.js</b> in your GitHub repository and paste your Supabase Project URL and publishable key.</div></div>');
  authShell('<form class="lg-box" id="lf" autocomplete="on"><img src="psMark.png" class="lg-mark" alt=""><h2>Sign in</h2><p class="muted">Use the email (or username) and password given by the Payroll team.</p><div id="lerr"></div>' +
    '<label>Email or username<input class="inp" name="email" autocomplete="username" autocapitalize="none" spellcheck="false" required autofocus></label>' +
    '<label>Password<span class="pw"><input class="inp" type="password" name="password" id="pw" autocomplete="current-password" required><button type="button" class="pw-eye" data-eye="pw" aria-label="Show password">👁</button></span></label>' +
    '<button class="btn kpay big block" id="lbtn">' + LBTN + '</button><p class="muted small">No login yet or forgot your password? Ask the Payroll team.</p><p class="muted small hidden" id="firstl">Setting up the portal? <a href="#/signup"><b>Create the admin account</b></a>.</p></form>');
  sb.rpc('check_invite', { p_email: '', p_code: '' }).then(function (r) { if (r.data === 'first') $('#firstl').classList.remove('hidden'); });
  $('#lf').onsubmit = async function (ev) {
    ev.preventDefault(); var f = ev.target, btn = $('#lbtn', f); btn.disabled = true; btn.textContent = 'Signing in…';
    var r = await sb.auth.signInWithPassword({ email: loginEmail(f.email.value), password: f.password.value });
    if (r.error) { $('#lerr').innerHTML = '<div class="alert bad">' + e(errText(r.error)) + '</div>'; btn.disabled = false; btn.innerHTML = LBTN; return; }
    await afterLogin(true);
  };
};
PAGES.signup = async function () {
  var chk = await sb.rpc('check_invite', { p_email: '', p_code: '' });
  if (chk.data !== 'first') return authShell('<div class="lg-box"><img src="psMark.png" class="lg-mark" alt=""><h2>Ask the Payroll team</h2><p class="muted">Logins are made by the Payroll team. Ask them for your email (or username) and password.</p><a class="btn red" href="#/login">Back to sign in</a></div>');
  authShell('<form class="lg-box" id="sf"><img src="psMark.png" class="lg-mark" alt=""><h2>Create the admin account</h2><div class="alert info">No one has signed in yet, so this account becomes the <b>admin</b> (Payroll team). After this, only the admin makes logins.</div><div id="serr"></div>' +
    '<label>Your email<input class="inp" type="email" name="email" autocomplete="username" required></label><label>Your name<input class="inp" name="name" placeholder="Shown on endorsements" required></label>' +
    '<label>Password (8+ characters)<span class="pw"><input class="inp" type="password" name="p1" id="p1" minlength="8" autocomplete="new-password" required><button type="button" class="pw-eye" data-eye="p1">👁</button></span></label>' +
    '<label>Type it again<input class="inp" type="password" name="p2" minlength="8" autocomplete="new-password" required></label><button class="btn red big block">Create admin account</button></form>');
  var f = $('#sf');
  f.onsubmit = async function (ev) {
    ev.preventDefault(); var err = $('#serr');
    if (f.p1.value !== f.p2.value) { err.innerHTML = '<div class="alert bad">The two passwords do not match.</div>'; return; }
    var btn = $('button.red', f); btn.disabled = true; btn.textContent = 'Creating…';
    var r = await sb.auth.signUp({ email: f.email.value.trim().toLowerCase(), password: f.p1.value, options: { data: { name: f.name.value.trim() } } });
    if (r.error) { err.innerHTML = '<div class="alert bad">' + e(errText(r.error)) + '</div>'; btn.disabled = false; btn.textContent = 'Create admin account'; return; }
    if (!r.data.session) { err.innerHTML = '<div class="alert warn">Account made, but Supabase is asking for email confirmation. In Supabase → Authentication → Sign In / Providers → Email, turn OFF “Confirm email”, then sign in.</div>'; return; }
    await afterLogin(true);
  };
};
async function afterLogin(fresh) {
  var u = (await sb.auth.getUser()).data.user; if (!u) { S.me = null; return go('login'); }
  S.user = u;
  var p = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
  if (!p.data || !p.data.active) { await sb.auth.signOut(); S.me = null; authShell('<div class="lg-box"><h2>No access</h2><div class="alert bad">' + (p.data ? 'This account is switched off. Ask the Payroll team.' : 'This account is not set up in the portal. Ask the Payroll team for an invite.') + '</div><a class="btn" href="#/login">Back to sign in</a></div>'); return; }
  S.me = p.data;
  await loadBasics();
  try { S.seg = fresh ? null : sessionStorage.getItem('pc_seg'); } catch (x) {}
  if (fresh) go('choose'); else route();
}
PAGES.password = async function () {
  var pg = await page('Change password', S.me.must_change ? 'Your password was reset' : 'Account',
    '<div class="card narrow">' + (S.me.must_change ? '<div class="alert warn">The Payroll team gave you a temporary password. Please set your own now.</div>' : '') +
    '<form class="form" id="pf"><label>New password (8+ characters)<input class="inp" type="password" name="n1" minlength="8" autocomplete="new-password" required></label><label>Type it again<input class="inp" type="password" name="n2" minlength="8" autocomplete="new-password" required></label><button class="btn red">Save password</button></form></div>');
  $('#pf', pg).onsubmit = async function (ev) {
    ev.preventDefault(); var f = ev.target; if (f.n1.value !== f.n2.value) return toast('The two passwords do not match.', true);
    await run('Saving…', async function () { must(await sb.auth.updateUser({ password: f.n1.value })); await sb.rpc('clear_must_change'); S.me.must_change = false; });
    flash('Password changed.'); go(S.seg ? 'home' : 'choose');
  };
};

/* ================= Choose: SSCC & CAPAREL or Head Office ================= */
PAGES.choose = async function () {
  if (S.q.s && SEGMENTS[S.q.s]) { S.seg = S.q.s; try { sessionStorage.setItem('pc_seg', S.seg); } catch (x) {} return go('home'); }
  async function cnt(sg) {
    if (S.me.role === 'admin') return [(await sb.from('concerns').select('id', { count: 'exact', head: true }).eq('seg', sg).eq('status', 'Submitted')).count || 0, 'to validate'];
    return [(await ownerFilter(sb.from('concerns').select('id', { count: 'exact', head: true }).eq('seg', sg).in('status', ['Draft', 'Returned']))).count || 0, 'in your list or returned'];
  }
  var a = await cnt('SC'), b = await cnt('HO'), dl = {};
  ['CAP', 'SSCC', 'HO'].forEach(function (pg) { var op = openPeriods(pg, 3); dl[pg] = op.length ? op[op.length - 1] : null; });
  function due(pg) { return dl[pg] ? '<i>⏱ ' + e(plabel(dl[pg][0], dl[pg][1])) + ' · ' + e(dueText(deadline(pg, dl[pg][0]))) + '</i>' : ''; }
  S.seg = S.seg || null;
  await page('Choose where to work', 'Hello, ' + (S.me.name || S.me.email),
    '<p class="lead">Who are the payroll concerns for? You can switch anytime from the menu.</p><div class="choose">' +
    '<a class="ch-card sc" href="#/choose?s=SC"><div class="ch-top"><div class="ch-ic">⛽</div><div><div class="ch-k">STATIONS · ' + S.stations.filter(function (s) { return s.active; }).length + ' STATIONS</div><h2>SSCC &amp; CAPAREL</h2></div></div>' +
    '<div class="ch-progs"><div class="cp p-cap"><b>CAPAREL</b><span>Cashiers, pump attendants, relievers</span><em>Weekly cut-off · Sun – Sat</em>' + due('CAP') + '</div>' +
    '<div class="cp p-sscc"><b>SSCC</b><span>Station supervisors &amp; cashier controllers</span><em>Cut-off ' + e(semiText()) + '</em>' + due('SSCC') + '</div></div>' +
    '<div class="ch-f"><span><b>' + a[0] + '</b> ' + a[1] + '</span><b>Continue →</b></div></a>' +
    '<a class="ch-card ho" href="#/choose?s=HO"><div class="ch-top"><div class="ch-ic">🏢</div><div><div class="ch-k">HEAD OFFICE</div><h2>Head-Office Employees</h2></div></div>' +
    '<div class="ch-progs"><div class="cp p-ho"><b>Head Office</b><span>Employees based at the Head Office, by department</span><em>Cut-off ' + e(semiText()) + '</em>' + due('HO') + '</div></div>' +
    '<div class="ch-f"><span><b>' + b[0] + '</b> ' + b[1] + '</span><b>Continue →</b></div></a></div>');
};

/* ================= First-time setup (admin): load stations, employees, kinds of concern, invites ================= */
PAGES.setup = async function () {
  var n = S.stations.length;
  var pg = await page('Set up the portal', 'First time',
    '<div class="card"><h3>Load the starting data</h3><p class="muted">This adds the <b>122 stations</b>, the <b>active employee list (as of Nov 3)</b>, the kinds of concern — then you make each station\u2019s login in Users. Do it once.</p>' +
    (n ? '<div class="alert ok">Already loaded: ' + n + ' stations.</div><a class="btn" href="#/users">Go to Users → invites</a>' : '<p class="muted small">Choose the file <b>seed.json</b> from the zip on your computer. It has employee names and IDs, so it is <b>not</b> uploaded to GitHub.</p><label class="drop"><input type="file" id="seedf" accept=".json,application/json"><span class="di">⬆</span><b>Choose seed.json</b><small>from the downloaded zip</small></label><button class="btn red big" id="go" type="button" disabled>Load starting data</button>') + '</div>');
  if (n) return;
  var seed = null;
  $('#seedf', pg).onchange = async function () { try { seed = JSON.parse(await this.files[0].text()); if (!seed.stations || !seed.employees) throw new Error('x'); $('#go', pg).disabled = false; toast('✓ ' + seed.stations.length + ' stations and ' + seed.employees.length + ' employees found. Click Load starting data.'); } catch (x) { seed = null; $('#go', pg).disabled = true; toast('That is not the seed.json file from the zip.', true); } };
  $('#go', pg).onclick = async function () {
    try {
      busy(true, 'Reading the starting data…', 0);
      var st = seed.stations.map(function (s) { return { no: s[0], name: s[1], code: s[2], company: s[3], area: s[4], depot: s[5], grp: s[6], active: true }; });
      busy(true, 'Adding 122 stations…', 0.05); must(await sb.from('stations').upsert(st, { onConflict: 'name', defaultToNull: false }));
      var ids = {}; (await fetchAll(function () { return sb.from('stations').select('id,no'); })).forEach(function (s) { ids[s.no] = s.id; });
      var em = seed.employees.map(function (x) { return { emp_id: x[0], name: x[1], position: x[2] || '', company: x[3] || '', location: x[4] || '', station_id: x[5] !== null ? (ids[x[5]] || null) : null, seg: x[6] }; });
      for (var i = 0; i < em.length; i += 500) { busy(true, 'Adding employees ' + Math.min(i + 500, em.length) + ' of ' + em.length + '…', 0.1 + 0.7 * i / em.length); must(await sb.from('employees').upsert(em.slice(i, i + 500), { onConflict: 'emp_id', defaultToNull: false })); }
      var types = ['Unpaid Duty: Due to No Log In/Out', 'Unpaid Duty: Due to Wrong Schedule', 'Unpaid Duty: Due to No Approved OB', 'Unpaid OT: Due to Late Filing', 'Unpaid OT: Due to No Approved OT', 'Wrong Late Deduction: Due to Wrong Schedule', 'Wrong Undertime Deduction', 'Unpaid Holiday Pay', 'Unpaid Rest Day Duty', 'Unpaid Night Differential', 'Unpaid Leave', 'Wrong Absent Deduction', 'Wrong Rate / Salary Adjustment', 'Others'];
      busy(true, 'Adding kinds of concern…', 0.85); must(await sb.from('concern_types').upsert(types.map(function (t, i) { return { name: t, sort: i, active: true }; }), { onConflict: 'name', defaultToNull: false }));
      busy(false); await loadBasics(); flash('✓ Starting data loaded. Next: make the station logins below — type each station’s email (or username) and password, or paste them all from Excel.'); go('users');
    } catch (er) { busy(false); toast(e(errText(er)), true); }
  };
};

/* ================= Home ================= */
var LISTCOLS = 'id,seg,prog,user_id,station_id,department,emp_id,emp_name,position,company,concern_date,dates,cutoff,cutoff_end,type,final_type,details,status,outcome,amount,hr_remarks,submitted_at,reviewed_at,created_at,batch_id';
async function myConcerns(extra) { return fetchAll(function () { var q = ownerFilter(sb.from('concerns').select(LISTCOLS).eq('seg', S.seg)); return extra ? extra(q) : q.order('id', { ascending: false }); }); }
PAGES.home = async function () { return S.me.role === 'admin' ? adminHome() : userHome(); };

async function userHome() {
  var progs = PROG_OF_SEG[S.seg], rows = await myConcerns(), nc = must(await sb.from('no_concern').select('*').eq('owner', ownerKey())) || [];
  var cnt = {}; rows.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var ret = rows.filter(function (c) { return c.status === 'Returned'; });
  var h = ret.length ? '<div class="alert warn row-al"><span><b>' + ret.length + ' concern(s) were returned to you.</b> Read the Payroll team’s note, fix and submit again.</span><a class="btn sm" href="#/mine?status=Returned">Fix now →</a></div>' : '';
  h += '<div class="lanes ' + (progs.length > 1 ? 'two' : '') + '">';
  progs.forEach(function (pg) {
    var open = openPeriods(pg, 4);
    h += '<section class="lane l-' + pg.toLowerCase() + '"><header class="lane-h"><div>' + pbadge(pg) + '<h2>' + e(PROGS[pg]) + '</h2><p>' + e(progDesc(pg)) + '</p></div><a class="btn sm red" href="#/raise?prog=' + pg + '">+ Raise</a></header>';
    if (!open.length) { var nx = pshift(pg, period(pg, today())[0], 1); h += '<div class="cut closed"><div class="cut-h"><div><small>NO CUT-OFF OPEN</small><b>Nothing to file right now</b></div></div><p class="muted small">The Payroll team sets the deadlines. Next cut-off: ' + e(plabel(nx[0], nx[1], true)) + '.</p></div>'; }
    open.forEach(function (pp) {
      var mine = rows.filter(function (c) { return c.prog === pg && c.cutoff === pp[0]; }), dr = mine.filter(function (c) { return c.status === 'Draft'; }).length;
      var dec = nc.filter(function (x) { return x.prog === pg && x.cutoff === pp[0]; })[0], dl = deadline(pg, pp[0]), soon = dl && dl.getTime() - Date.now() < 86400e3;
      h += '<div class="cut open ' + (soon ? 'soon' : '') + '"><div class="cut-h"><div><small>CUT-OFF</small><b>' + e(plabel(pp[0], pp[1], true)) + '</b></div><span class="due ' + (soon ? 'warn' : '') + '">⏱ ' + e(dueText(dl)) + '</span></div>';
      if (dec) h += '<p class="decl">✓ You said there is <b>no concern</b> for this cut-off. <button class="linkbtn" data-undo-nc="' + pg + '|' + pp[0] + '">Undo</button></p>';
      else {
        h += '<div class="cut-m"><div><b class="' + (dr ? 'hot' : '') + '">' + dr + '</b><span>in your list (not sent)</span></div><div><b>' + (mine.length - dr) + '</b><span>submitted</span></div></div><div class="row">';
        if (dr) h += '<button class="btn red sm" data-submit="' + pg + '|' + pp[0] + '" data-n="' + dr + '">Submit ' + dr + ' concern' + (dr > 1 ? 's' : '') + ' →</button><a class="btn sm ghost" href="#/mine' + qs({ status: 'Draft', prog: pg, cut: pp[0] }) + '">Review list</a>';
        else if (!mine.length) h += '<button class="btn sm ghost" data-nc="' + pg + '|' + pp[0] + '">No concern this cut-off</button>';
        else h += '<span class="okline">✓ All sent</span>';
        h += '</div>';
      }
      h += '</div>';
    });
    h += '</section>';
  });
  h += '</div><div class="kpis k5">' + kpi('In your list · not sent', cnt.Draft || 0, 'k-dra', '#/mine?status=Draft') + kpi('Submitted', cnt.Submitted || 0, 'k-sub', '#/mine?status=Submitted', 'Waiting for checking') +
    kpi('Returned · fix', cnt.Returned || 0, 'k-ret', '#/mine?status=Returned') + kpi('Validated', cnt.Validated || 0, 'k-val', '#/mine?status=Validated') + kpi('Endorsed to HR', cnt.Endorsed || 0, 'k-end', '#/mine?status=Endorsed') + '</div>' +
    '<div class="card"><div class="ch"><h3>Your latest concerns</h3><a class="btn sm ghost" href="#/mine">See all →</a></div>' + concernTable(rows.slice(0, 8), { empty: 'No concerns yet. Tap “+ Raise” to start.' }) + '</div>' +
    '<details class="card how"><summary><h3>How it works</h3></summary><ol class="steps"><li><b>Pick</b><span>' + (S.seg === 'SC' ? 'Tap “+ Raise”, choose CAPAREL or SSCC and pick the employee from the list. For CAPAREL, HR’s attendance summary of that employee appears.' : 'Tap “+ Raise”, type the department and the employee.') + '</span></li>' +
    '<li><b>Add dates</b><span>One concern per employee and kind of concern. Tap the days in the summary or add the dates.</span></li><li><b>Submit</b><span>Submit your list before the deadline. No concern? Tap “No concern this cut-off”.</span></li><li><b>Follow</b><span>Payroll validates and endorses to HR. You see the result: With Add-back, No Add-back or Complete Payment.</span></li></ol></details>';
  var pgEl = await page(S.seg === 'SC' ? ((S.stById[S.me.station_id] || {}).name || 'Home') : 'Head-Office Employees', SEGMENTS[S.seg], h);
  $$('[data-submit]', pgEl).forEach(function (b) { b.onclick = async function () {
    var k = b.dataset.submit.split('|'); if (!confirm('Submit ' + b.dataset.n + ' concern(s) for ' + PROGS[k[0]] + ' ' + plabelOf(k[0], k[1]) + ' to the Payroll team?')) return;
    await submitDrafts(k[0], k[1]); route(); }; });
  $$('[data-nc]', pgEl).forEach(function (b) { b.onclick = async function () {
    var k = b.dataset.nc.split('|'); if (!confirm('Tell the Payroll team there is no ' + PROGS[k[0]] + ' concern for ' + plabelOf(k[0], k[1]) + '?')) return;
    await run('Saving…', async function () { must(await sb.from('no_concern').insert({ prog: k[0], cutoff: k[1], owner: ownerKey(), user_id: S.me.id })); });
    flash('✓ Noted: no ' + e(PROGS[k[0]]) + ' concern for ' + e(plabelOf(k[0], k[1], true)) + '. Thank you!'); route(); }; });
  $$('[data-undo-nc]', pgEl).forEach(function (b) { b.onclick = async function () { var k = b.dataset.undoNc.split('|'); await run('Saving…', async function () { must(await sb.from('no_concern').delete().eq('prog', k[0]).eq('cutoff', k[1]).eq('owner', ownerKey())); }); route(); }; });
}
async function submitDrafts(prog, cut) {
  var n = 0, late = 0;
  await run('Submitting…', async function () {
    var dr = await myConcerns(function (q) { q = q.eq('status', 'Draft'); if (prog) q = q.eq('prog', prog); if (cut) q = q.eq('cutoff', cut); return q; });
    for (var i = 0; i < dr.length; i++) {
      var c = dr[i]; if (S.me.role !== 'admin' && !isOpen(c.prog, c.cutoff)) { late++; continue; }
      var r = await sb.from('concerns').update({ status: 'Submitted' }).eq('id', c.id);
      if (r.error) { if (/DEADLINE/.test(r.error.message)) { late++; continue; } throw r.error; }
      await logAct(c.id, 'Submitted'); n++;
    }
  });
  if (n) flash('✓ ' + n + ' concern(s) submitted to the Payroll team.');
  if (late) flash(late + ' draft(s) were not sent because their cut-off deadline has passed. Ask the Payroll team if it can be extended.', 'bad');
}

async function adminHome() {
  var progs = PROG_OF_SEG[S.seg];
  var rows = await fetchAll(function () { return sb.from('concerns').select('id,prog,cutoff,status,station_id,user_id,updated_at').eq('seg', S.seg); });
  var nc = await fetchAll(function () { return sb.from('no_concern').select('prog,cutoff,owner'); });
  var nho = (await sb.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'ho').eq('active', true)).count || 0;
  var nst = S.stations.filter(function (s) { return s.active; }).length;
  var cnt = {}; rows.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var ym = today().slice(0, 7), endM = rows.filter(function (c) { return c.status === 'Endorsed' && String(c.updated_at).slice(0, 7) === ym; }).length;
  var h = '<div class="kpis k4">' + kpi('To validate', cnt.Submitted || 0, 'k-sub', '#/validate') + kpi('Returned · waiting for fix', cnt.Returned || 0, 'k-ret', '#/all?status=Returned') +
    kpi('Validated · to endorse', cnt.Validated || 0, 'k-val', '#/endorse') + kpi('Endorsed to HR', endM, 'k-end', '#/batches', 'This month') + '</div><div class="lanes ' + (progs.length > 1 ? 'two' : '') + '">';
  progs.forEach(function (pg) {
    var cur = openPeriods(pg, 4), show = cur.length ? cur : [pshift(pg, period(pg, today())[0], -1)];
    var byCut = {}; rows.filter(function (c) { return c.prog === pg && c.status !== 'Draft'; }).forEach(function (c) { var b = byCut[c.cutoff] = byCut[c.cutoff] || { n: 0, e: 0 }; b.n++; if (c.status === 'Endorsed') b.e++; });
    var hist = Object.keys(byCut).sort().slice(-6), mx = Math.max.apply(null, [1].concat(hist.map(function (k) { return byCut[k].n; })));
    h += '<section class="lane l-' + pg.toLowerCase() + '"><header class="lane-h"><div>' + pbadge(pg) + '<h2>' + e(PROGS[pg]) + '</h2><p>' + e(progDesc(pg)) + '</p></div><a class="btn sm ghost" href="#/deadlines?prog=' + pg + '">Deadlines</a></header>';
    show.forEach(function (pp) {
      var dl = deadline(pg, pp[0]), open = isOpen(pg, pp[0]), inCut = rows.filter(function (c) { return c.prog === pg && c.cutoff === pp[0] && c.status !== 'Draft'; });
      var tov = inCut.filter(function (c) { return c.status === 'Submitted'; }).length, who = {};
      inCut.forEach(function (c) { who[pg === 'HO' ? 'U' + c.user_id : 'S' + c.station_id] = 1; });
      nc.forEach(function (x) { if (x.prog === pg && x.cutoff === pp[0] && (pg === 'HO' ? x.owner[0] === 'U' : x.owner[0] === 'S')) who[x.owner] = 1; });
      var resp = Object.keys(who).length, tot = Math.max(pg === 'HO' ? nho : nst, 1), pct = Math.min(100, Math.round(resp / tot * 100));
      h += '<div class="cut ' + (open ? 'open' : 'closed') + '"><div class="cut-h"><div><small>' + (open ? 'OPEN FOR CONCERNS' : 'CLOSED') + '</small><b>' + e(plabel(pp[0], pp[1], true)) + '</b></div><span class="due ' + (open ? '' : 'over') + '">⏱ ' + e(dueText(dl)) + '</span></div>' +
        '<div class="cut-m"><div><b>' + inCut.length + '</b><span>submitted</span></div><div><b class="' + (tov ? 'hot' : '') + '">' + tov + '</b><span>to validate</span></div><div><b>' + resp + '/' + tot + '</b><span>' + (pg === 'HO' ? 'HO users' : 'stations') + ' replied</span></div></div>' +
        '<div class="prog"><i style="width:' + pct + '%"></i></div><div class="row"><a class="btn sm" href="#/validate' + qs({ prog: pg, cut: pp[0] }) + '">Validate →</a><a class="btn sm ghost" href="#/deadlines' + qs({ prog: pg, cut: pp[0] }) + '">Who hasn’t replied</a></div></div>';
    });
    if (hist.length) h += '<div class="mini"><small>Concerns per cut-off</small><div class="mbars">' + hist.map(function (k) { var b = byCut[k]; return '<div title="' + e(plabelOf(pg, k)) + ': ' + b.n + '"><i style="height:' + Math.max(6, Math.round(b.n / mx * 100)) + '%"><em style="height:' + Math.round(b.e / b.n * 100) + '%"></em></i><span>' + e(md(k)) + '</span></div>'; }).join('') + '</div></div>';
    h += '</section>';
  });
  h += '</div>';
  if (S.seg === 'SC') {
    var g = {}; rows.filter(function (c) { return c.status === 'Submitted' || c.status === 'Validated'; }).forEach(function (c) { var k = (S.stById[c.station_id] || {}).grp || ''; g[k] = g[k] || { n: 0, s: 0 }; g[k].n++; if (c.status === 'Submitted') g[k].s++; });
    h += '<div class="card"><h3>Waiting in Validate and Endorse, by group</h3><div class="groups three">' + GROUPS.map(function (k) { var r = g[k] || { n: 0, s: 0 }; return '<a class="gbox g-' + k.toLowerCase() + '" href="#/validate?grp=' + k + '"><b>' + k + '</b><strong>' + r.n + '</strong><span>' + r.s + ' to validate · ' + (r.n - r.s) + ' to endorse</span></a>'; }).join('') + '</div></div>';
  }
  var latest = must(await sb.from('concerns').select(LISTCOLS).eq('seg', S.seg).neq('status', 'Draft').order('submitted_at', { ascending: false, nullsFirst: false }).limit(8));
  h += '<div class="card"><div class="ch"><h3>Latest submitted</h3><a class="btn sm ghost" href="#/all">See all →</a></div>' + concernTable(latest, { empty: 'Nothing submitted yet.' }) + '</div>';
  await page('Dashboard', SEGMENTS[S.seg], h);
}

/* ================= Lists: My concerns / All concerns ================= */
PAGES.mine = function () { return listPage(true); };
PAGES.all = function () { return listPage(false); };
async function listPage(own) {
  var q = S.q, status = STATUSES.indexOf(q.status) >= 0 ? q.status : '', prog = PROG_OF_SEG[S.seg].indexOf(q.prog) >= 0 ? q.prog : '', cut = q.cut || '', grp = q.grp || '', text = (q.q || '').toLowerCase();
  var base = own ? await myConcerns() : await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('seg', S.seg).neq('status', 'Draft').order('cutoff', { ascending: false }).order('id', { ascending: false }); });
  var inProg = base.filter(function (c) { return !prog || c.prog === prog; }), cnt = {}; inProg.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var cuts = {}; inProg.forEach(function (c) { cuts[c.cutoff] = c; });
  var rows = inProg.filter(function (c) {
    if (status && c.status !== status) return false; if (cut && c.cutoff !== cut) return false; if (grp && grpOf(c) !== grp) return false;
    if (text) { var t = [c.emp_name, c.emp_id, c.details, place(c), ref(c.id), c.type].join(' ').toLowerCase(); if (t.indexOf(text) < 0) return false; }
    return true;
  });
  var pn = own ? 'mine' : 'all', drafts = own ? (cnt.Draft || 0) : 0, cur = { status: status, prog: prog, cut: cut, grp: grp, q: q.q || '' };
  function link(k, v) { var o = Object.assign({}, cur); o[k] = v; if (k === 'prog') { o.cut = ''; } return '#/' + pn + qs(o); }
  var h = drafts ? '<div class="alert warn row-al"><span><b>' + drafts + ' concern(s) in your list</b> are not yet sent to the Payroll team.</span><button class="btn red sm" id="suball">Submit all →</button></div>' : '';
  if (PROG_OF_SEG[S.seg].length > 1) h += '<div class="segtabs big"><a href="' + link('prog', '') + '" class="' + (!prog ? 'on' : '') + '">All</a>' + PROG_OF_SEG[S.seg].map(function (pg) { return '<a href="' + link('prog', pg) + '" class="' + (prog === pg ? 'on' : '') + '">' + e(PROGS[pg]) + '</a>'; }).join('') + '</div>';
  h += '<div class="segtabs"><a href="' + link('status', '') + '" class="' + (!status ? 'on' : '') + '">All</a>' + STATUSES.filter(function (s) { return own || s !== 'Draft'; }).map(function (s) { return '<a href="' + link('status', s) + '" class="' + (status === s ? 'on' : '') + '">' + e(s === 'Endorsed' ? 'Endorsed to HR' : s) + ' <small>' + (cnt[s] || 0) + '</small></a>'; }).join('') + '</div>';
  h += '<form class="filters" id="ff"><input class="inp" type="search" name="q" value="' + e(q.q || '') + '" placeholder="Search name, ID, PC number, ' + (S.seg === 'SC' ? 'station' : 'department') + '…"><select class="inp" name="cut"><option value="">All cut-offs</option>' +
    Object.keys(cuts).sort().reverse().map(function (k) { return '<option value="' + k + '"' + (cut === k ? ' selected' : '') + '>' + e(cperiod(cuts[k], true)) + (prog ? '' : ' · ' + e(PROGS[cuts[k].prog])) + '</option>'; }).join('') + '</select>' +
    (!own && S.seg === 'SC' ? '<select class="inp" name="grp"><option value="">All groups</option>' + GROUPS.map(function (g) { return '<option' + (grp === g ? ' selected' : '') + '>' + g + '</option>'; }).join('') + '</select>' : '') + '<button class="btn">Search</button></form>' +
    '<div class="card flush">' + concernTable(rows.slice(0, 1000), { empty: 'No concern matches.' }) + '</div><p class="muted small">' + rows.length + ' shown' + (rows.length > 1000 ? ' (first 1,000)' : '') + '.</p>';
  var pgEl = await page(own ? 'My concerns' : 'All concerns', SEGMENTS[S.seg], h);
  $('#ff', pgEl).onsubmit = function (ev) { ev.preventDefault(); var f = ev.target; go(pn, Object.assign({}, cur, { q: f.q.value, cut: f.cut.value, grp: f.grp ? f.grp.value : '' })); };
  $$('#ff select', pgEl).forEach(function (s) { s.onchange = function () { $('#ff', pgEl).requestSubmit(); }; });
  var sa = $('#suball', pgEl); if (sa) sa.onclick = async function () { if (!confirm('Submit all ' + drafts + ' concern(s) in your list to the Payroll team?')) return; await submitDrafts(); go('mine', { status: 'Submitted' }); };
}

/* ================= Raise a concern ================= */
PAGES.raise = async function () {
  var id = +S.q.id || 0, edit = null, progs = PROG_OF_SEG[S.seg], admin = S.me.role === 'admin';
  if (id) {
    edit = must(await sb.from('concerns').select('*').eq('id', id).maybeSingle());
    if (!edit || ['Draft', 'Returned'].indexOf(edit.status) < 0) { flash('That concern can no longer be edited.', 'bad'); return go('mine'); }
    if (edit.seg !== S.seg) { S.seg = edit.seg; progs = PROG_OF_SEG[S.seg]; }
  }
  var fixedStation = S.seg === 'SC' && S.me.role === 'station';
  var V = { prog: edit ? edit.prog : (progs.indexOf(S.q.prog) >= 0 ? S.q.prog : progs[0]), station_id: edit ? edit.station_id : (fixedStation ? S.me.station_id : (S.q.station || '')),
    department: edit ? edit.department : '', emp_id: edit ? edit.emp_id : (S.q.emp || ''), emp_name: edit ? edit.emp_name : '', position: edit ? edit.position : '',
    type: edit ? edit.type : '', details: edit ? edit.details : (S.q.details || ''), dates: edit ? String(edit.dates).split(',').filter(Boolean) : String(S.q.dates || '').split(',').filter(Boolean) };
  var depts = [];
  if (S.seg === 'HO') { var dd = must(await sb.from('concerns').select('department').eq('seg', 'HO').neq('department', '').limit(1000)) || []; depts = Array.from(new Set(dd.map(function (x) { return x.department; }))).sort(); }
  var OPEN = {}; progs.forEach(function (pg) { OPEN[pg] = openPeriods(pg).map(function (pp) { return { s: pp[0], e: pp[1], l: plabel(pp[0], pp[1], true), dl: dueText(deadline(pg, pp[0])) }; }); });
  var adminish = admin || (edit && edit.status === 'Returned');
  var h = (edit && edit.status === 'Returned' ? '<div class="alert warn"><b>Returned by the Payroll team:</b> ' + e(edit.admin_note || '') + '</div>' : '') + '<div id="rerr"></div><form class="raise" id="raise">';
  if (progs.length > 1) h += '<div class="progpick" role="radiogroup" aria-label="Employee group">' + progs.map(function (pg) {
    return '<label class="pp p-' + pg.toLowerCase() + '"><input type="radio" name="prog" value="' + pg + '"' + (V.prog === pg ? ' checked' : '') + (edit ? ' disabled' : '') + '><span><b>' + e(PROGS[pg]) + '</b><small>' + (pg === 'CAP' ? 'Cashiers, pump attendants, relievers · weekly cut-off' : 'Station supervisors &amp; cashier controllers · ' + e(semiText())) + '</small></span></label>'; }).join('') + '</div>';
  h += '<div class="card"><div class="step-h"><span>1</span><div><h3>' + (S.seg === 'SC' ? 'Employee' : 'Department and employee') + '</h3></div></div><div class="fgrid">';
  if (S.seg === 'SC') {
    if (!fixedStation) h += '<label class="span2">Station<select class="inp" name="station_id" id="station" required><option value="">Pick the station…</option>' + S.stations.filter(function (s) { return s.active; }).map(function (s) { return '<option value="' + s.id + '"' + (String(V.station_id) === String(s.id) ? ' selected' : '') + '>' + e(s.name) + ' · ' + e(s.grp) + '</option>'; }).join('') + '</select></label>';
    h += '<label class="span2">Employee<select class="inp" name="emp_id" id="emp_sel" required><option value="">' + (fixedStation ? 'Loading the station’s employees…' : 'Pick the station first') + '</option></select><small class="hint" id="emp_hint">Only employees of the station are listed.</small></label>';
  } else {
    h += '<label class="span2">Department<input class="inp" name="department" list="depts" value="' + e(V.department) + '" placeholder="e.g. Accounting, HR, Operations" required></label><datalist id="depts">' + depts.map(function (d) { return '<option value="' + e(d) + '">'; }).join('') + '</datalist>' +
      '<label class="span2">Employee full name<input class="inp" name="emp_name" value="' + e(V.emp_name) + '" placeholder="Last name, First name Middle name" required></label>' +
      '<label>Employee ID<input class="inp" name="emp_id" value="' + e(V.emp_id) + '" inputmode="numeric" placeholder="e.g. 2026001234"></label><label>Position<input class="inp" name="position" value="' + e(V.position) + '" placeholder="e.g. Accounting Staff"></label>';
  }
  h += '</div></div>' + (S.seg === 'SC' ? '<div class="card attsum hidden" id="attpanel"></div>' : '') +
    '<div class="card"><div class="step-h"><span>2</span><div><h3>Date(s) of concern</h3><p class="muted small">Add every date with the same concern. Dates in the same payroll cut-off stay together in one concern.</p></div></div>' +
    '<div class="dates"><input class="inp" type="date" id="date_in" max="' + today() + '"><button type="button" class="btn" id="date_add">+ Add date</button></div><div id="chips" class="pgroups"></div><div class="openlist" id="openlist"></div></div>' +
    '<div class="card"><div class="step-h"><span>3</span><div><h3>The concern</h3></div></div><div class="fgrid">' +
    '<label class="span2">Kind of concern<select class="inp" name="type" required><option value="">Pick one…</option>' + S.types.map(function (t) { return '<option' + (V.type === t ? ' selected' : '') + '>' + e(t) + '</option>'; }).join('') + '</select></label>' +
    '<label class="span2">Details<textarea class="inp" name="details" rows="4" required placeholder="What happened? Include time in / time out, schedule and number of hours. Example: Time in 6:03 AM, no time out. Schedule 6 AM – 2 PM. 8 hrs unpaid.">' + e(V.details) + '</textarea></label>' +
    '<label class="span2">Attachment (optional)<input class="inp" type="file" name="file" accept="image/jpeg,image/png,image/webp,application/pdf"><small class="hint">Photo of the DTR, logbook or approved form. JPG, PNG or PDF, up to 5 MB.' + (edit && edit.attachment ? ' Current: ' + e(edit.attachment_name) + ' (choose a file only to replace it).' : '') + '</small></label></div></div>' +
    '<div class="actbar">' + (edit ? '' : '<button class="btn" type="submit" data-act="draft" data-again="1">+ Add &amp; raise another</button>') + '<button class="btn ghost" type="submit" data-act="draft">' + (edit ? 'Save' : 'Add to cut-off list') + '</button><button class="btn red big" type="submit" data-act="submit">' + (edit && edit.status === 'Returned' ? 'Submit again →' : 'Submit now →') + '</button></div>' +
    '<p class="muted small center">“Add to cut-off list” keeps it as a draft so you can add more, then submit the whole cut-off from Home.</p></form>';
  var pg = await page(edit ? 'Edit ' + ref(edit.id) : 'Raise a concern', SEGMENTS[S.seg], h);
  var form = $('#raise', pg), chips = $('#chips', pg), din = $('#date_in', pg), sel = $('#emp_sel', pg), st = $('#station', pg), panel = $('#attpanel', pg), dates = V.dates.slice().sort(), list = [], ATT = null, wkI = 0, act = 'draft', again = false;
  function prog() { var r = $('input[name=prog]:checked', pg); return r ? r.value : V.prog; }
  function openOf(p, s0) { return (OPEN[p] || []).filter(function (o) { return o.s === s0; })[0]; }
  function render() {
    var p = prog(), groups = {}, html = '';
    dates.forEach(function (d) { var pp = period(p, d); (groups[pp[0]] = groups[pp[0]] || { e: pp[1], d: [] }).d.push(d); });
    Object.keys(groups).sort().forEach(function (s0) {
      var g = groups[s0], o = openOf(p, s0), ok = !!o || adminish;
      html += '<div class="pgrp ' + (ok ? '' : 'closed') + '"><div class="pg-h"><b>' + PROGS[p] + ' cut-off ' + plabel(s0, g.e, true) + '</b><span>' + (o ? '⏱ ' + o.dl : (adminish ? 'Deadline passed · allowed for you' : '⛔ Deadline passed — remove these dates')) + '</span></div><div class="chips">' +
        g.d.map(function (d) { var x = D(d); return '<span class="chip" data-d="' + d + '">' + DAY[x.getDay()] + ', ' + md(d) + '<button type="button" aria-label="Remove ' + d + '">×</button></span>'; }).join('') + '</div></div>';
    });
    var k = Object.keys(groups).length;
    html += dates.length ? '<p class="muted small">' + dates.length + ' date' + (dates.length > 1 ? 's' : '') + (k > 1 ? ' in ' + k + ' cut-offs → ' + k + ' concerns will be made (one per cut-off).' : ' → 1 concern.') + '</p>' : '<p class="muted small">No date added yet.</p>';
    chips.innerHTML = html;
    var ol = OPEN[p] || [];
    $('#openlist', pg).innerHTML = '<b>Open for ' + PROGS[p] + ' concerns:</b> ' + (ol.length ? ol.map(function (o) { return '<span>' + o.l + ' <small>' + o.dl + '</small></span>'; }).join('') : '<span class="no">No cut-off is open right now. Ask the Payroll team.</span>');
    if (!adminish && ol.length) din.min = ol[ol.length - 1].s; else din.removeAttribute('min');
    drawAtt();
  }
  function addDate(v) { if (!v || dates.indexOf(v) >= 0) return; if (v > today()) return toast('That date has not happened yet.', true); dates.push(v); dates.sort(); render(); }
  $('#date_add', pg).onclick = function () { addDate(din.value); din.value = ''; din.focus(); };
  din.addEventListener('change', function () { if (din.value) { addDate(din.value); din.value = ''; } });
  chips.addEventListener('click', function (ev) { var c = ev.target.closest('.chip'); if (ev.target.tagName === 'BUTTON' && c) { dates = dates.filter(function (d) { return d !== c.dataset.d; }); render(); } });
  $$('input[name=prog]', pg).forEach(function (r) { r.addEventListener('change', function () { render(); fillEmps(); }); });

  // ----- employee dropdown + HR attendance summary
  async function loadEmps() {
    if (!sel) return; var sid = st ? st.value : S.me.station_id; if (!sid) { list = []; return fillEmps(); }
    var r = await Promise.all([fetchAll(function () { return sb.from('employees').select('emp_id,name,position,seg').eq('station_id', sid).order('name'); }),
      fetchAll(function () { return sb.from('attendance').select('emp_id,name,position').eq('station_id', sid); })]);
    var m = {}; r[0].forEach(function (x) { m[x.emp_id] = { id: x.emp_id, name: x.name, pos: x.position, seg: x.seg }; });
    r[1].forEach(function (x) { if (!m[x.emp_id]) m[x.emp_id] = { id: x.emp_id, name: x.name, pos: x.position, seg: 'CAPAREL' }; m[x.emp_id].hdi = 1; });
    list = Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    fillEmps();
  }
  function fillEmps() {
    if (!sel) return;
    var want = prog() === 'SSCC' ? 'SSCC' : 'CAPAREL', l = list.filter(function (x) { return (x.seg === 'SSCC' ? 'SSCC' : 'CAPAREL') === want; }), keep = sel.value || V.emp_id;
    if (keep && edit && keep === edit.emp_id && !l.some(function (x) { return x.id === keep; })) l.unshift({ id: keep, name: edit.emp_name, pos: edit.position, seg: want });
    var hasSt = st ? !!st.value : true;
    sel.innerHTML = '<option value="">' + (hasSt ? (l.length ? 'Pick the ' + PROGS[prog()] + ' employee… (' + l.length + ')' : 'No ' + PROGS[prog()] + ' employee found for this station') : 'Pick the station first') + '</option>' +
      l.map(function (x) { return '<option value="' + e(x.id) + '"' + (x.id === keep ? ' selected' : '') + '>' + e(x.name) + ' — ' + e(x.id) + (x.pos ? ' · ' + e(x.pos) : '') + (x.hdi && want === 'CAPAREL' ? '  ✓ HDI' : '') + '</option>'; }).join('');
    $('#emp_hint', pg).textContent = want === 'CAPAREL' ? 'CAPAREL employees of this station. “✓ HDI” = HR attendance is uploaded; it shows below when you pick the name.' : 'SSCC employees of this station (station supervisors and cashier controllers).';
    pick();
  }
  function pick() { if (prog() === 'CAP' && sel && sel.value) loadAtt(sel.value); else if (panel) { panel.classList.add('hidden'); ATT = null; } }
  var INFO = ['company', 'employee', 'biometrics id', 'employee name', 'location', 'position title', 'date hired'], SUMK = ['work', 'late', 'ot', 'nd', 'ut', 'present', 'absent', 'halfday'];
  var SUML = { work: 'Work hrs', late: 'Late hrs', ot: 'OT hrs', nd: 'Night diff hrs', ut: 'Undertime hrs', present: 'Present', absent: 'Absent', halfday: 'Halfday' };
  async function loadAtt(emp) {
    panel.classList.remove('hidden'); panel.innerHTML = '<p class="muted pad">Loading the HR attendance summary…</p>';
    var rows = must(await sb.from('attendance').select('*').eq('emp_id', emp).order('week', { ascending: false }).order('d').limit(200)) || [];
    var wk = {}; rows.forEach(function (r) { (wk[r.week] = wk[r.week] || []).push(r); });
    var ws = Object.keys(wk).sort().reverse().slice(0, 6), meta = ws.length ? (must(await sb.from('att_weeks').select('week,week_end,head,file_name').in('week', ws)) || []) : [];
    var raised = {}; (must(await sb.from('concerns').select('id,dates,status').eq('emp_id', emp).eq('prog', 'CAP').neq('status', 'Rejected')) || []).forEach(function (c) { String(c.dates).split(',').forEach(function (d) { raised[d] = c; }); });
    ATT = { weeks: ws.map(function (w) { var m = meta.filter(function (x) { return x.week === w; })[0] || {}; return { week: w, end: m.week_end || addDays(w, 6), head: m.head || [], file: m.file_name || '', rows: wk[w] }; }), raised: raised };
    wkI = 0; if (dates.length) ATT.weeks.forEach(function (w, n) { if (dates[0] >= w.week && dates[0] <= w.end) wkI = n; });
    drawAtt();
  }
  function flagsOf(r) {
    var f = [], rest = /rest day/i.test(r.shift) || /rest day/i.test(r.tags);
    if (!r.card_in && !r.card_out) { if (!rest) f.push(['f-absent', 'No logs']); } else if (!r.card_in || !r.card_out) f.push(['f-absent', !r.card_in ? 'No time in' : 'No time out']);
    if (+r.absent > 0) f.push(['f-absent', 'Absent']); if (+r.halfday > 0) f.push(['f-late', 'Halfday']);
    if (+r.late > 0) f.push(['f-late', 'Late ' + (+(+r.late).toFixed(2)) + 'h']); if (+r.ut > 0) f.push(['f-late', 'Undertime ' + (+(+r.ut).toFixed(2)) + 'h']);
    if (r.paid && r.paid.toUpperCase() !== 'OK') f.push(['f-paid', 'Not paid: ' + r.paid]);
    return f;
  }
  function drawAtt() {
    if (!ATT || !panel) return;
    var name = (list.filter(function (x) { return x.id === sel.value; })[0] || {}).name || '';
    if (!ATT.weeks.length) { panel.innerHTML = '<div class="as-h"><div><div class="kick">HR ATTENDANCE SUMMARY</div><h3>' + e(name) + '</h3><p class="muted small">No HR Attendance Processed has been uploaded for this employee yet. You can still raise the concern.</p></div></div>'; return; }
    var W = ATT.weeks[Math.min(wkI, ATT.weeks.length - 1)], head = W.head.length ? W.head : ['Target Date', 'Work Shift', 'Card In', 'Card Out', 'Work', 'Late', 'Total OT', 'Nightdiff', 'Undertime', 'Present', 'Absent', 'Halfday', 'Date Paid', 'Tags'];
    var useRaw = W.head.length && W.rows[0].raw && W.rows[0].raw.length, low = head.map(function (x) { return String(x).toLowerCase(); }), infoIdx = [], dayIdx = [];
    low.forEach(function (x, n) { (INFO.indexOf(x) >= 0 ? infoIdx : dayIdx).push(n); });
    var tdi = low.indexOf('target date'); if (tdi > 0 && dayIdx.indexOf(tdi) > 0) { dayIdx.splice(dayIdx.indexOf(tdi), 1); dayIdx.unshift(tdi); }
    var FB = { 'target date': 'd', 'work shift': 'shift', 'card in': 'card_in', 'card out': 'card_out', work: 'work', late: 'late', 'total ot': 'ot', nightdiff: 'nd', undertime: 'ut', present: 'present', absent: 'absent', halfday: 'halfday', 'date paid': 'paid', tags: 'tags' };
    function cell(r, n) { return useRaw ? r.raw[n] : r[FB[low[n]]]; }
    var tot = {}; SUMK.forEach(function (k) { tot[k] = 0; }); W.rows.forEach(function (r) { SUMK.forEach(function (k) { tot[k] += +r[k] || 0; }); });
    var open = isOpen('CAP', W.week), x = '<div class="as-h"><div><div class="kick">HR ATTENDANCE SUMMARY · CAPAREL</div><h3>' + e(name) + '</h3><p class="muted small">' + (W.file ? 'From “' + e(W.file) + '” · ' : '') + (open ? '⏱ ' + e(dueText(deadline('CAP', W.week))) : 'Cut-off closed') + '</p></div>' +
      (ATT.weeks.length > 1 ? '<div class="as-wk">' + ATT.weeks.map(function (w, n) { return '<button type="button" data-wk="' + n + '" class="' + (n === wkI ? 'on' : '') + '">' + e(plabel(w.week, w.end, true)) + '</button>'; }).join('') + '</div>' : '<span class="pill">' + e(plabel(W.week, W.end, true)) + '</span>') + '</div>';
    if (useRaw && infoIdx.length) x += '<div class="as-sec"><div class="as-st">Employee</div><dl class="as-info">' + infoIdx.map(function (n) { return '<div><dt>' + e(head[n]) + '</dt><dd>' + e(cell(W.rows[0], n)) + '</dd></div>'; }).join('') + '</dl></div>';
    x += '<div class="as-sec"><div class="as-st">Daily attendance <span class="muted small">— tap a day to add it to this concern; highlighted days are in the concern</span></div><div class="tw as-tw"><table class="t as-t"><thead><tr><th></th>' + dayIdx.map(function (n) { return '<th>' + e(head[n]) + '</th>'; }).join('') + '<th>Check</th></tr></thead><tbody>' +
      W.rows.map(function (r) {
        var on = dates.indexOf(r.d) >= 0, rz = ATT.raised[r.d], fut = r.d > today(), can = !fut && (open || adminish), f = flagsOf(r), rest = /rest day/i.test(r.shift);
        return '<tr data-d="' + r.d + '" class="' + (on ? 'on ' : '') + (f.length ? 'check ' : '') + (rest ? 'rest ' : '') + (can ? 'can' : 'no') + '"><td class="c">' + (on ? '<span class="tick">✓</span>' : (can ? '<span class="add">+</span>' : '')) + '</td>' +
          dayIdx.map(function (n) { return '<td' + (low[n] === 'tags' ? ' class="tg"' : '') + '>' + e(cell(r, n)) + '</td>'; }).join('') + '<td class="flags">' + f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') +
          (rz ? '<span class="fl f-raised">' + ref(rz.id) + ' · ' + e(rz.status) + '</span>' : '') + (!f.length && !rz ? '<span class="fl f-ok">' + (rest ? 'Rest day' : 'OK') + '</span>' : '') + (fut ? '<small>not yet</small>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
    x += '<div class="as-sec"><div class="as-st">Totals for the week</div><div class="as-tot">' + SUMK.map(function (k) { var v = Math.round(tot[k] * 100) / 100; return '<div class="' + (k === 'absent' && v ? 'bad' : (k === 'late' || k === 'ut') && v ? 'warn' : '') + '"><b>' + v + '</b><span>' + SUML[k] + '</span></div>'; }).join('') + '</div></div>';
    panel.innerHTML = x;
  }
  if (panel) panel.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-wk]'); if (b) { wkI = +b.dataset.wk; return drawAtt(); }
    var tr = ev.target.closest('tr.can'); if (!tr) return; var d = tr.dataset.d;
    if (dates.indexOf(d) >= 0) { dates = dates.filter(function (z) { return z !== d; }); render(); } else addDate(d);
  });
  if (sel) { sel.addEventListener('change', pick); if (st) st.onchange = function () { V.emp_id = ''; loadEmps(); }; loadEmps(); }
  render();

  // ----- save
  $$('button[type=submit]', form).forEach(function (b) { b.addEventListener('click', function () { act = b.dataset.act; again = !!b.dataset.again; }); });
  form.onsubmit = async function (ev) {
    ev.preventDefault();
    var f = form, p = prog(), errs = [], file = f.file.files[0];
    if (din.value) addDate(din.value);
    var sid = S.seg === 'SC' ? +(st ? st.value : S.me.station_id) : null, emp = null;
    if (S.seg === 'SC') { if (!sid) errs.push('Pick the station.'); emp = list.filter(function (x) { return x.id === sel.value; })[0] || (edit && sel.value === edit.emp_id ? { id: edit.emp_id, name: edit.emp_name, pos: edit.position } : null); if (!emp) errs.push('Pick the employee from the list.'); }
    else { if (!f.department.value.trim()) errs.push('Type the department.'); if (f.emp_name.value.trim().length < 3) errs.push('Type the employee’s full name.'); }
    if (!dates.length) errs.push('Add at least one date of concern.');
    var groups = {}; dates.forEach(function (d) { var pp = period(p, d); (groups[pp[0]] = groups[pp[0]] || { e: pp[1], d: [] }).d.push(d); });
    Object.keys(groups).forEach(function (s0) { if (!adminish && !isOpen(p, s0)) errs.push('The deadline for the ' + PROGS[p] + ' cut-off ' + plabel(s0, groups[s0].e, true) + ' has passed. Remove those dates or ask the Payroll team to extend it.'); });
    if (edit && Object.keys(groups).length > 1) errs.push('When editing, keep the dates in one payroll cut-off. Raise a new concern for other dates.');
    if (!f.type.value) errs.push('Pick the kind of concern.');
    if (f.details.value.trim().length < 5) errs.push('Write the details (what happened, time in/out, hours).');
    if (file && file.size > 5242880) errs.push('The attachment is too big. Max 5 MB.');
    if (file && !/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(file.type)) errs.push('Attach a photo (JPG, PNG, WEBP) or a PDF only.');
    if (errs.length) { $('#rerr', pg).innerHTML = '<div class="alert bad"><b>Please fix:</b><ul>' + errs.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul></div>'; window.scrollTo(0, 0); return; }
    var base = { seg: S.seg, prog: p, station_id: sid, department: S.seg === 'HO' ? f.department.value.trim() : '', emp_id: S.seg === 'SC' ? emp.id : f.emp_id.value.trim(),
      emp_name: S.seg === 'SC' ? emp.name : f.emp_name.value.trim(), position: S.seg === 'SC' ? (emp.pos || '') : f.position.value.trim(), type: f.type.value, details: f.details.value.trim() };
    base.company = S.seg === 'SC' ? ((S.stById[sid] || {}).company || '') : 'Head Office';
    var made = [], dups = [];
    try {
      busy(true, 'Saving…');
      if (S.seg === 'SC') { var ec = must(await sb.from('employees').select('company').eq('emp_id', base.emp_id).maybeSingle()); if (ec && ec.company) base.company = ec.company; }
      var att = {};
      if (file) { var path = S.me.id + '/' + Date.now() + '-' + rand(8, 'abcdefghijkmnopqrstuvwxyz23456789') + '.' + (file.name.split('.').pop() || 'jpg').toLowerCase(); must(await sb.storage.from('attachments').upload(path, file, { contentType: file.type })); att = { attachment: path, attachment_name: file.name.slice(0, 150) }; }
      var same = must(await sb.from('concerns').select('id,dates').eq('prog', p).eq('type', base.type).neq('status', 'Rejected').eq(base.emp_id ? 'emp_id' : 'emp_name', base.emp_id || base.emp_name)) || [];
      var keys = Object.keys(groups).sort();
      for (var i = 0; i < keys.length; i++) {
        var keep = groups[keys[i]].d.filter(function (d) { var hit = same.filter(function (c) { return (!edit || c.id !== edit.id) && String(c.dates).split(',').indexOf(d) >= 0; })[0]; if (hit) dups.push(md(d) + ' (' + ref(hit.id) + ')'); return !hit; });
        if (!keep.length) continue;
        var row = Object.assign({}, base, att, { dates: keep.join(','), concern_date: keep[0], cutoff: keys[i], cutoff_end: groups[keys[i]].e, status: act === 'submit' ? 'Submitted' : (edit ? (edit.status === 'Returned' ? 'Returned' : 'Draft') : 'Draft') });
        if (edit) {
          if (act !== 'submit' && edit.status === 'Returned') row.status = 'Returned';
          must(await sb.from('concerns').update(row).eq('id', edit.id));
          await logAct(edit.id, edit.status === 'Returned' && act === 'submit' ? 'Fixed and submitted again' : act === 'submit' ? 'Submitted' : 'Edited'); made.push(edit.id);
        } else {
          var r = must(await sb.from('concerns').insert(row).select('id').single());
          await logAct(r.id, act === 'submit' ? 'Raised and submitted' : 'Added to the cut-off list (draft)'); made.push(r.id);
        }
      }
    } catch (er) { busy(false); $('#rerr', pg).innerHTML = '<div class="alert bad">' + e(errText(er)) + '</div>'; window.scrollTo(0, 0); return; }
    busy(false);
    if (dups.length) flash('<b>Already raised, so not added again:</b> ' + e(dups.join(', ')) + '.', 'warn');
    if (made.length) flash((act === 'submit' ? '✓ Submitted to the Payroll team: ' : '✓ Added to your cut-off list: ') + made.map(ref).join(', ') + (made.length > 1 ? ' — the dates fall in ' + made.length + ' different payroll cut-offs, so one concern was made for each.' : '.') + (act !== 'submit' ? ' <b>Submit the list before the deadline.</b>' : ''));
    if (again && !edit) { go('raise', { prog: p, station: fixedStation ? '' : sid, t: Date.now() }); return; }
    go('home');
  };
};

/* ================= One concern ================= */
PAGES.view = async function () {
  var id = +S.q.id, admin = S.me.role === 'admin';
  var c = must(await sb.from('concerns').select('*').eq('id', id).maybeSingle());
  if (!c) { flash('Concern not found.', 'bad'); return go('mine'); }
  if (c.seg !== S.seg) S.seg = c.seg;
  var mine = c.user_id === S.me.id || (S.me.role === 'station' && c.station_id === S.me.station_id);
  var log = must(await sb.from('concern_log').select('*').eq('concern_id', id).order('id')) || [];
  var att = c.prog === 'CAP' && c.emp_id ? (must(await sb.from('attendance').select('*').eq('emp_id', c.emp_id).in('d', String(c.dates).split(',')).order('d')) || []) : [];
  var head = []; if (att.length) { var w = must(await sb.from('att_weeks').select('head').eq('week', att[0].week).maybeSingle()); head = (w && w.head) || []; }
  var dupes = [];
  if (admin) {
    var same = must(await sb.from('concerns').select('id,dates,status').eq('prog', c.prog).neq('id', id).neq('status', 'Rejected').eq(c.emp_id ? 'emp_id' : 'emp_name', c.emp_id || c.emp_name)) || [];
    dupes = same.filter(function (x) { return String(x.dates).split(',').some(function (d) { return String(c.dates).split(',').indexOf(d) >= 0; }); });
  }
  var queue = admin ? ((await sb.from('concerns').select('id', { count: 'exact', head: true }).eq('seg', c.seg).eq('status', 'Submitted')).count || 0) : 0;
  var attUrl = '';
  if (c.attachment) { var sg = await sb.storage.from('attachments').createSignedUrl(c.attachment, 3600); attUrl = sg.data ? sg.data.signedUrl : ''; }
  var isPdf = /\.pdf$/i.test(c.attachment), nd = String(c.dates).split(',').filter(Boolean).length;
  var h = '<div class="vtop"><div>' + badge(c.status) + ' ' + obadge(c.outcome) + '</div><div class="row">' + (admin && S.q.q ? '<span class="muted small">' + queue + ' left to validate</span>' : '') + '<a class="btn sm ghost" href="javascript:history.back()">← Back</a></div></div><div class="vgrid"><div>' +
    '<div class="card"><div class="emp"><div class="av">' + e((c.emp_name || '?')[0].toUpperCase()) + '</div><div><h2>' + e(c.emp_name) + '</h2><p class="muted">' + e([c.emp_id ? 'ID ' + c.emp_id : '', c.position].filter(Boolean).join(' · ')) + '</p></div></div><dl class="facts">' +
    '<div><dt>' + (c.seg === 'SC' ? 'Station' : 'Department') + '</dt><dd>' + e(place(c)) + '</dd></div><div><dt>Company</dt><dd>' + e(c.company) + '</dd></div>' +
    '<div><dt>Date(s) of concern</dt><dd>' + e(datesLabel(c.dates, true)) + '<small>' + nd + ' day(s)</small></dd></div><div><dt>Payroll cut-off</dt><dd>' + pbadge(c.prog) + ' ' + e(cperiod(c, true)) + '</dd></div>' +
    '<div class="wide"><dt>Kind of concern</dt><dd><b>' + e(c.final_type || c.type) + '</b>' + (c.final_type && c.final_type !== c.type ? '<br><small class="chg">Raised as “' + e(c.type) + '” — corrected by the Payroll team</small>' : '') + '</dd></div>' +
    '<div class="wide"><dt>Details</dt><dd class="pre">' + e(c.details).replace(/\n/g, '<br>') + '</dd></div>' +
    (c.attachment ? '<div class="wide"><dt>Attachment</dt><dd>' + (attUrl ? (isPdf ? '<a class="btn sm" href="' + e(attUrl) + '" target="_blank" rel="noopener">📄 Open ' + e(c.attachment_name) + '</a>' : '<a href="' + e(attUrl) + '" target="_blank" rel="noopener"><img class="att" src="' + e(attUrl) + '" alt="Attachment"></a>') : '<span class="muted">Only the person who attached it and the Payroll team can open it.</span>') + '</dd></div>' : '') +
    '<div><dt>Submitted</dt><dd>' + e(c.submitted_at ? dtime(c.submitted_at) : 'Not yet — draft') + '</dd></div></dl></div>';
  if (att.length) {
    var skip = ['company', 'employee', 'biometrics id', 'employee name', 'location', 'position title', 'date hired'], cols = [];
    head.forEach(function (x, n) { if (skip.indexOf(String(x).toLowerCase()) < 0) cols.push(n); });
    h += '<div class="card attsum"><div class="as-h"><div><div class="kick">HR ATTENDANCE SUMMARY</div><h3>Dates of this concern</h3></div></div><div class="tw as-tw"><table class="t as-t"><thead><tr>' +
      (cols.length ? cols.map(function (n) { return '<th>' + e(head[n]) + '</th>'; }).join('') : '<th>Date</th><th>Shift</th><th>In</th><th>Out</th><th>Work</th><th>Late</th><th>OT</th><th>Tags</th>') + '</tr></thead><tbody>' +
      att.map(function (a) { return '<tr class="on">' + (cols.length && a.raw ? cols.map(function (n) { return '<td' + (String(head[n]).toLowerCase() === 'tags' ? ' class="tg"' : '') + '>' + e(a.raw[n]) + '</td>'; }).join('') : '<td>' + e(a.d) + '</td><td>' + e(a.shift) + '</td><td>' + e(a.card_in) + '</td><td>' + e(a.card_out) + '</td><td>' + (+a.work) + '</td><td>' + (+a.late) + '</td><td>' + (+a.ot) + '</td><td class="tg">' + e(a.tags) + '</td>') + '</tr>'; }).join('') + '</tbody></table></div></div>';
  } else if (c.prog === 'CAP') h += '<p class="muted small">No HR attendance uploaded for these dates yet.</p>';
  if (c.admin_note && ['Returned', 'Rejected', 'Validated', 'Endorsed'].indexOf(c.status) >= 0) h += '<div class="alert ' + (c.status === 'Returned' ? 'warn' : c.status === 'Rejected' ? 'bad' : 'ok') + '"><b>Note from the Payroll team:</b><br>' + e(c.admin_note).replace(/\n/g, '<br>') + '</div>';
  if (c.outcome) h += '<div class="card outcome"><h3>HR result</h3><p>' + obadge(c.outcome) + (c.amount !== null && c.outcome === 'With Add-back' ? ' <b class="amt">' + peso(c.amount) + '</b>' : '') + '</p>' + (c.hr_remarks ? '<p class="muted">HR remarks: ' + e(c.hr_remarks) + '</p>' : '') + '</div>';
  h += '</div><div>';
  if (admin && ['Submitted', 'Returned', 'Rejected'].indexOf(c.status) >= 0) {
    h += '<div class="card act"><h3>Validate this concern</h3>' + (dupes.length ? '<div class="alert warn small">Same employee and date also in: ' + dupes.map(function (d) { return '<a href="#/view?id=' + d.id + '">' + ref(d.id) + '</a> (' + e(d.status) + ')'; }).join(' ') + '</div>' : '') +
      '<form class="form" id="af"><label>Tagging (correct it if needed)<select class="inp" name="final_type">' + S.types.concat(S.types.indexOf(c.type) < 0 ? [c.type] : []).map(function (t) { return '<option' + ((c.final_type || c.type) === t ? ' selected' : '') + '>' + e(t) + '</option>'; }).join('') + '</select></label>' +
      '<label>Note (optional for Validate, needed for Return / Reject)<textarea class="inp" name="note" rows="3" placeholder="e.g. Checked in HDI: only one log 6:03 AM. Please file OB."></textarea></label>' +
      '<div class="btnrow"><button class="btn green" type="button" data-do="validate">✓ Validate</button>' + (c.status === 'Submitted' ? '<button class="btn amber" type="button" data-do="return">↩ Return to station</button><button class="btn ghost danger" type="button" data-do="reject">✕ Reject</button>' : '') + '</div><p class="muted small">After you choose, the next concern to validate opens.</p></form></div>';
  } else if (admin && c.status === 'Validated') {
    h += '<div class="card act"><h3>Validated</h3><p class="muted">Waiting to be endorsed to HR for the ' + e(PROGS[c.prog]) + ' cut-off ' + e(cperiod(c, true)) + '.</p><div class="btnrow"><a class="btn" href="#/endorse' + qs({ prog: c.prog, cut: c.cutoff }) + '">Go to Endorse to HR</a><button class="btn ghost" type="button" data-do="reopen">Undo validation</button></div></div>';
  }
  if (mine && c.status === 'Draft') h += '<div class="card act"><h3>In your cut-off list (draft)</h3><p class="muted">The Payroll team can’t see it until you submit. ⏱ ' + e(dueText(deadline(c.prog, c.cutoff))) + '</p><div class="btnrow"><button class="btn red" type="button" data-do="submit">Submit to Payroll →</button><a class="btn" href="#/raise?id=' + id + '">Edit</a><button class="btn ghost danger" type="button" data-do="delete">Delete</button></div></div>';
  else if (mine && c.status === 'Returned') h += '<div class="card act"><h3>Fix and submit again</h3><p class="muted">Read the note, update the concern, then submit.</p><a class="btn red" href="#/raise?id=' + id + '">Edit &amp; resubmit →</a></div>';
  else if (mine && c.status === 'Submitted' && !admin) h += '<div class="card act"><h3>Submitted</h3><p class="muted">Waiting for the Payroll team. Need to change something?</p><button class="btn ghost" type="button" data-do="withdraw">Take back to draft</button></div>';
  h += '<div class="card"><h3>History</h3><ol class="tline"><li><b>Created</b><span>' + e(dtime(c.created_at)) + '</span></li>' + log.map(function (l) { return '<li class="tl-' + e(l.action.split(' ')[0].toLowerCase()) + '"><b>' + e(l.action) + '</b><span>' + e(dtime(l.at)) + ' · ' + e(l.who) + '</span>' + (l.note ? '<p>' + e(l.note).replace(/\n/g, '<br>') + '</p>' : '') + '</li>'; }).join('') + '</ol></div></div></div>';
  var pg = await page(ref(id), PROGS[c.prog] + (c.seg === 'SC' ? ' · ' + grpOf(c) : ''), h);
  async function nextSub() { var n = must(await sb.from('concerns').select('id').eq('seg', c.seg).eq('status', 'Submitted').neq('id', id).order('prog').order('cutoff').order('id').limit(1)); return n && n[0] ? n[0].id : null; }
  $$('[data-do]', pg).forEach(function (b) { b.onclick = async function () {
    var d = b.dataset.do, f = $('#af', pg), note = f ? f.note.value.trim() : '';
    try {
      if (d === 'validate') { var ft = f.final_type.value; await run('Saving…', async function () { must(await sb.from('concerns').update({ status: 'Validated', final_type: ft === c.type ? '' : ft, admin_note: note || null, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', id)); await logAct(id, 'Validated', ((ft !== c.type ? 'Tagging corrected to: ' + ft + '. ' : '') + note).trim()); }); flash(ref(id) + ' validated.'); var n = await nextSub(); return n ? go('view', { id: n, q: 1 }) : go('validate'); }
      if (d === 'return' || d === 'reject') {
        if (note.length < 3) return toast('Write a note so the station knows what to fix.', true);
        if (d === 'reject' && !confirm('Reject this concern? The station will see your note.')) return;
        var st = d === 'return' ? 'Returned' : 'Rejected';
        await run('Saving…', async function () { must(await sb.from('concerns').update({ status: st, admin_note: note, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', id)); await logAct(id, st === 'Returned' ? 'Returned to the station' : 'Rejected', note); });
        flash(ref(id) + ' ' + st.toLowerCase() + '.'); var n2 = await nextSub(); return n2 ? go('view', { id: n2, q: 1 }) : go('validate');
      }
      if (d === 'reopen') { await run('Saving…', async function () { must(await sb.from('concerns').update({ status: 'Submitted', final_type: '' }).eq('id', id)); await logAct(id, 'Moved back to “to validate”'); }); return route(); }
      if (d === 'submit') { await run('Submitting…', async function () { must(await sb.from('concerns').update({ status: 'Submitted' }).eq('id', id)); await logAct(id, 'Submitted'); }); flash(ref(id) + ' submitted.'); return route(); }
      if (d === 'withdraw') { await run('Saving…', async function () { must(await sb.from('concerns').update({ status: 'Draft' }).eq('id', id)); await logAct(id, 'Taken back to draft'); }); flash(ref(id) + ' is a draft again. Edit it, then submit.'); return route(); }
      if (d === 'delete') { if (!confirm('Delete this draft?')) return; await run('Deleting…', async function () { must(await sb.from('concerns').delete().eq('id', id)); if (c.attachment) await sb.storage.from('attachments').remove([c.attachment]); }); flash('Draft deleted.'); return go('mine'); }
    } catch (er) {}
  }; });
};

/* ================= Validate ================= */
PAGES.validate = async function () {
  var progs = PROG_OF_SEG[S.seg], prog = progs.indexOf(S.q.prog) >= 0 ? S.q.prog : '', cut = S.q.cut || '', grp = S.q.grp || '', text = (S.q.q || '').toLowerCase();
  var all = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('seg', S.seg).eq('status', 'Submitted'); });
  var pn = {}; all.forEach(function (c) { pn[c.prog] = (pn[c.prog] || 0) + 1; });
  var inP = all.filter(function (c) { return !prog || c.prog === prog; }), cuts = {};
  inP.forEach(function (c) { var k = c.prog + '|' + c.cutoff; cuts[k] = cuts[k] || { prog: c.prog, cutoff: c.cutoff, end: c.cutoff_end, n: 0 }; cuts[k].n++; });
  var rows = inP.filter(function (c) {
    if (cut && c.cutoff !== cut) return false; if (grp && grpOf(c) !== grp) return false;
    if (text && [c.emp_name, place(c), c.details, c.department].join(' ').toLowerCase().indexOf(text) < 0) return false; return true;
  }).sort(function (a, b) { return a.prog.localeCompare(b.prog) || a.cutoff.localeCompare(b.cutoff) || ((S.stById[a.station_id] || {}).no || 0) - ((S.stById[b.station_id] || {}).no || 0) || a.emp_name.localeCompare(b.emp_name); });
  var h = '';
  if (progs.length > 1) h += '<div class="segtabs big"><a href="#/validate" class="' + (!prog ? 'on' : '') + '">All <small>' + all.length + '</small></a>' + progs.map(function (pg) { return '<a href="#/validate?prog=' + pg + '" class="' + (prog === pg ? 'on' : '') + '">' + e(PROGS[pg]) + ' <small>' + (pn[pg] || 0) + '</small></a>'; }).join('') + '</div>';
  if (!all.length) h += '<div class="done-box"><div>✓</div><h2>All caught up</h2><p class="muted">No concern is waiting for validation in ' + e(SEGMENTS[S.seg]) + '.</p><a class="btn" href="#/endorse">Go to Endorse to HR →</a></div>';
  else {
    h += '<div class="segtabs"><a href="#/validate' + qs({ prog: prog }) + '" class="' + (!cut ? 'on' : '') + '">All cut-offs <small>' + inP.length + '</small></a>' + Object.keys(cuts).sort().map(function (k) { var x = cuts[k]; return '<a href="#/validate' + qs({ prog: x.prog, cut: x.cutoff }) + '" class="' + (cut === x.cutoff && prog === x.prog ? 'on' : '') + '">' + (progs.length > 1 ? e(PROGS[x.prog]) + ' · ' : '') + e(plabel(x.cutoff, x.end)) + ' <small>' + x.n + '</small></a>'; }).join('') + '</div>' +
      '<form class="filters" id="vf"><input class="inp" type="search" name="q" value="' + e(S.q.q || '') + '" placeholder="Search employee, ' + (S.seg === 'SC' ? 'station' : 'department') + ', details…">' +
      (S.seg === 'SC' ? '<select class="inp" name="grp"><option value="">All groups</option>' + GROUPS.map(function (g) { return '<option value="' + g + '"' + (grp === g ? ' selected' : '') + '>' + g + ' (' + inP.filter(function (c) { return grpOf(c) === g; }).length + ')</option>'; }).join('') + '</select>' : '') +
      '<button class="btn">Filter</button>' + (rows.length ? '<a class="btn red" href="#/view?id=' + rows[0].id + '&q=1">Start one by one →</a>' : '') + '</form>' +
      '<div class="bulkbar" id="bulkbar"><span><b id="selN">0</b> selected</span><input class="inp" id="bnote" placeholder="Note (needed to return)"><button class="btn green sm" type="button" data-b="validate">✓ Validate selected</button><button class="btn amber sm" type="button" data-b="return">↩ Return selected</button></div>' +
      '<div class="card flush">' + concernTable(rows, { check: 1, empty: 'No concern matches the filter.' }) + '</div><p class="muted small">Tip: open a concern to correct its tagging, see the attachment and HR attendance, and read the history. Tick several to validate them at once.</p>';
  }
  var pg = await page('Validate', SEGMENTS[S.seg] + ' · submitted by ' + (S.seg === 'SC' ? 'stations' : 'Head Office'), h);
  var vf = $('#vf', pg); if (vf) { vf.onsubmit = function (ev) { ev.preventDefault(); go('validate', { prog: prog, cut: cut, q: vf.q.value, grp: vf.grp ? vf.grp.value : '' }); }; if (vf.grp) vf.grp.onchange = function () { vf.requestSubmit(); }; }
  $$('[data-b]', pg).forEach(function (b) { b.onclick = async function () {
    var ids = $$('input[name="ids"]:checked', pg).map(function (x) { return +x.value; }), note = $('#bnote', pg).value.trim(), d = b.dataset.b;
    if (d === 'return' && note.length < 3) return toast('Write a note for the stations when returning.', true);
    if (d === 'return' && !confirm('Return the selected concerns to their stations?')) return;
    await run('Saving ' + ids.length + '…', async function () { for (var i = 0; i < ids.length; i++) {
      must(await sb.from('concerns').update({ status: d === 'validate' ? 'Validated' : 'Returned', admin_note: note || null, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', ids[i]));
      await logAct(ids[i], d === 'validate' ? 'Validated' : 'Returned to the station', note); } });
    flash(ids.length + ' concern(s) ' + (d === 'validate' ? 'validated' : 'returned') + '.'); route();
  }; });
};

/* ================= HR layout + Excel ================= */
function hrRows(rows) {
  return rows.map(function (c) { return { id: c.id, ref: ref(c.id), group: grpOf(c), company: c.company, name: c.emp_name, station: place(c), date: datesLabel(c.dates), desc: c.final_type || c.type,
    cutoff: md(c.cutoff).replace(' ', '') + ' ' + md(c.cutoff_end).replace(' ', ''), notes: c.details, outcome: c.outcome, amount: c.amount, remarks: c.hr_remarks }; });
}
async function hrExcel(H) {
  await needXLSX();
  var head = ['No.', 'Company', 'Name', H.seg === 'HO' ? 'Department' : 'Station', 'Date(s) of Concern', 'Description of Concern', 'Payroll Cut-Off', 'Notes'];
  if (H.withResult) head = head.concat(['HR Result', 'Amount for Add-Back', 'HR Remarks']);
  function sheet(rows) {
    var aoa = [head].concat(rows.map(function (r, i) { var a = [i + 1, r.company, r.name, r.station, r.date, r.desc, r.cutoff, r.notes]; if (H.withResult) a = a.concat([r.outcome || '', r.amount !== null && r.amount !== '' ? +r.amount : '', r.remarks || '']); return a; }));
    var ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [{ wch: 5 }, { wch: 28 }, { wch: 32 }, { wch: 26 }, { wch: 14 }, { wch: 38 }, { wch: 14 }, { wch: 50 }, { wch: 16 }, { wch: 14 }, { wch: 30 }];
    ws['!autofilter'] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: aoa.length - 1, c: head.length - 1 } }) }; return ws;
  }
  var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, sheet(H.rows), 'All');
  if (H.seg === 'SC') {
    var sum = [['Group', 'Concerns']];
    GROUPS.forEach(function (g) { var r = H.rows.filter(function (x) { return x.group === g; }); sum.push([g, r.length]); if (r.length) XLSX.utils.book_append_sheet(wb, sheet(r), g); });
    sum.push(['Total', H.rows.length], [], ['Group of employees', H.prog], ['Payroll concerns for', H.cutLong]);
    var ws = XLSX.utils.aoa_to_sheet(sum); ws['!cols'] = [{ wch: 22 }, { wch: 26 }]; XLSX.utils.book_append_sheet(wb, ws, 'Summary');
  }
  XLSX.writeFile(wb, ('K-Pay Payroll Concerns ' + H.prog + ' ' + H.cut).replace(/[^\w .-]+/g, '-').replace(/-+/g, '-') + '.xlsx');
}
function sortHR(rows) { var o = { NORTH: 0, SOUTH: 1, VISMIN: 2 }; return rows.sort(function (a, b) { return (o[grpOf(a)] - o[grpOf(b)]) || String(a.company).localeCompare(b.company) || a.emp_name.localeCompare(b.emp_name); }); }

/* ================= Endorse to HR ================= */
PAGES.endorse = async function () {
  var all = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('seg', S.seg).eq('status', 'Validated'); });
  var cuts = {}; all.forEach(function (c) { var k = c.prog + '|' + c.cutoff; cuts[k] = cuts[k] || { prog: c.prog, cutoff: c.cutoff, end: c.cutoff_end, n: 0 }; cuts[k].n++; });
  var keys = Object.keys(cuts).sort(function (a, b) { var o = { CAP: 0, SSCC: 1, HO: 2 }; return (o[cuts[a].prog] - o[cuts[b].prog]) || cuts[a].cutoff.localeCompare(cuts[b].cutoff); });
  var k = S.q.prog + '|' + S.q.cut; if (!cuts[k]) k = keys[0];
  var h = '', rows = [], hr = [], cur = cuts[k];
  if (!cur) h = '<div class="done-box"><div>➜</div><h2>Nothing to endorse yet</h2><p class="muted">Validated concerns show here, by group and payroll cut-off.</p><a class="btn" href="#/validate">Go to Validate →</a></div>';
  else {
    rows = sortHR(all.filter(function (c) { return c.prog === cur.prog && c.cutoff === cur.cutoff; })); hr = hrRows(rows);
    h = '<div class="segtabs">' + keys.map(function (x) { var c = cuts[x]; return '<a href="#/endorse' + qs({ prog: c.prog, cut: c.cutoff }) + '" class="' + (x === k ? 'on' : '') + '">' + e(PROGS[c.prog]) + ' · ' + e(plabel(c.cutoff, c.end)) + ' <small>' + c.n + '</small></a>'; }).join('') + '</div>' +
      '<div class="hero sm"><div><div class="kick light">' + e(PROGS[cur.prog].toUpperCase()) + ' · PAYROLL CONCERNS FOR</div><h2>' + e(plabel(cur.cutoff, cur.end, true)) + '</h2><p>' + rows.length + ' validated concern(s) ready for HR' + (S.seg === 'SC' ? ' · ' + GROUPS.map(function (g) { return g + ' ' + hr.filter(function (r) { return r.group === g; }).length; }).join(' &nbsp; ') : '') + '</p></div></div>' +
      '<div class="steps3"><div class="stp"><span>1</span><div><b>Download the Excel for HR</b><p class="muted small">HR’s layout: No., Company, Name, Station, Date(s), Description, Payroll Cut-Off, Notes' + (S.seg === 'SC' ? ' — one sheet per group' : '') + '.</p><button class="btn" type="button" id="xl">⬇ Excel for HR</button></div></div>' +
      '<div class="stp"><span>2</span><div><b>Send it to HR</b><p class="muted small">Email or upload it the usual way.</p></div></div>' +
      '<div class="stp"><span>3</span><div><b>Mark as endorsed</b><p class="muted small">Moves these concerns to “Endorsed to HR” so stations see it.</p><input class="inp" id="enote" placeholder="Note (optional), e.g. sent to HR ' + e(md(today())) + '"><button class="btn green" type="button" id="done">✓ Done — endorsed to HR</button></div></div></div>' +
      '<div class="card flush"><div class="tw"><table class="t"><thead><tr><th>No.</th>' + (S.seg === 'SC' ? '<th>Group</th>' : '') + '<th>Company</th><th>Name</th><th>' + (S.seg === 'SC' ? 'Station' : 'Department') + '</th><th>Date(s)</th><th>Description of Concern</th><th>Payroll Cut-Off</th><th>Notes</th></tr></thead><tbody>' +
      hr.map(function (r, i) { return '<tr class="rowlink" data-href="#/view?id=' + r.id + '"><td>' + (i + 1) + '</td>' + (S.seg === 'SC' ? '<td><span class="grp g-' + r.group.toLowerCase() + '">' + e(r.group) + '</span></td>' : '') + '<td>' + e(r.company) + '</td><td><b>' + e(r.name) + '</b></td><td>' + e(r.station) + '</td><td>' + e(r.date) + '</td><td>' + e(r.desc) + '</td><td class="nowrap">' + e(r.cutoff) + '</td><td><small class="clip">' + e(String(r.notes).slice(0, 120)) + '</small></td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  var pg = await page('Endorse to HR', SEGMENTS[S.seg], h);
  if (!cur) return;
  $('#xl', pg).onclick = function () { run('Making the Excel…', function () { return hrExcel({ rows: hr, seg: S.seg, prog: PROGS[cur.prog], cut: plabel(cur.cutoff, cur.end), cutLong: plabel(cur.cutoff, cur.end, true) }); }); };
  $('#done', pg).onclick = async function () {
    if (!confirm('Mark these ' + rows.length + ' concern(s) as endorsed to HR?')) return;
    var bid;
    await run('Saving…', async function () {
      var b = must(await sb.from('batches').insert({ seg: S.seg, prog: cur.prog, cutoff: cur.cutoff, rows_count: rows.length, note: $('#enote', pg).value.trim(), created_by: S.me.id }).select('id').single()); bid = b.id;
      var ids = rows.map(function (c) { return c.id; });
      for (var i = 0; i < ids.length; i += 200) must(await sb.from('concerns').update({ status: 'Endorsed', batch_id: bid }).in('id', ids.slice(i, i + 200)));
      var logs = ids.map(function (x) { return { concern_id: x, user_id: S.me.id, who: S.me.name || S.me.email, action: 'Endorsed to HR', note: 'Batch #' + bid + ' · ' + PROGS[cur.prog] + ' cut-off ' + plabel(cur.cutoff, cur.end, true) }; });
      for (var j = 0; j < logs.length; j += 300) must(await sb.from('concern_log').insert(logs.slice(j, j + 300), { defaultToNull: false }));
    });
    flash('<b>✓ ' + rows.length + ' concern(s) endorsed to HR</b> — ' + e(PROGS[cur.prog]) + ' cut-off ' + e(plabel(cur.cutoff, cur.end, true)) + '. Stations now see “Endorsed to HR”. When HR replies, enter the results here.');
    go('batch', { id: bid });
  };
};

/* ================= Endorsed batches ================= */
PAGES.batches = async function () {
  var b = must(await sb.from('batches').select('*').eq('seg', S.seg).order('created_at', { ascending: false })) || [];
  var rows = b.length ? await fetchAll(function () { return sb.from('concerns').select('batch_id,outcome,amount').in('batch_id', b.map(function (x) { return x.id; })); }) : [];
  var tot = { n: 0, done: 0, amt: 0 };
  b.forEach(function (x) { var r = rows.filter(function (c) { return c.batch_id === x.id; }); x.done = r.filter(function (c) { return c.outcome; }).length; x.wa = r.filter(function (c) { return c.outcome === 'With Add-back'; }); x.na = r.filter(function (c) { return c.outcome === 'No Add-back'; }).length; x.cp = r.filter(function (c) { return c.outcome === 'Complete Payment'; }).length; x.amt = x.wa.reduce(function (t, c) { return t + (+c.amount || 0); }, 0); tot.n += x.rows_count; tot.done += x.done; tot.amt += x.amt; });
  var h = '<div class="kpis k4">' + kpi('Batches', b.length) + kpi('Concerns endorsed', tot.n) + kpi('With HR result', tot.done) + kpi('Add-back total', peso(tot.amt)) + '</div>' + (b.length ? '' : '<div class="empty">Nothing endorsed yet.</div>') + '<div class="tlist">' +
    b.map(function (x) { var pct = x.rows_count ? Math.round(x.done / x.rows_count * 100) : 0; return '<a class="card bcard b-' + x.prog.toLowerCase() + '" href="#/batch?id=' + x.id + '"><div class="bc-l"><div class="kick">' + e(PROGS[x.prog]) + ' · PAYROLL CONCERNS FOR</div><h3>' + e(plabelOf(x.prog, x.cutoff, true)) + '</h3><p class="muted small">Batch #' + x.id + ' · endorsed ' + e(dtime(x.created_at)) + (x.note ? ' · ' + e(x.note) : '') + '</p></div><div class="bc-n"><b>' + x.rows_count + '</b><span>concerns</span></div>' +
      '<div class="bc-r"><div class="prog"><i style="width:' + pct + '%"></i></div><small>' + x.done + '/' + x.rows_count + ' HR results in</small><div class="chips-s">' + (x.wa.length ? '<span class="badge oa">' + x.wa.length + ' add-back · ' + peso(x.amt) + '</span>' : '') + (x.na ? '<span class="badge on">' + x.na + ' no add-back</span>' : '') + (x.cp ? '<span class="badge oc">' + x.cp + ' complete</span>' : '') + '</div></div></a>'; }).join('') + '</div>';
  await page('Endorsed to HR', SEGMENTS[S.seg], h);
};
PAGES.batch = async function () {
  var id = +S.q.id, b = must(await sb.from('batches').select('*').eq('id', id).maybeSingle());
  if (!b) { flash('Batch not found.', 'bad'); return go('batches'); }
  if (b.seg !== S.seg) S.seg = b.seg;
  var rows = sortHR(await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('batch_id', id); })), hr = hrRows(rows);
  var h = '<div class="vtop"><p class="muted">Endorsed ' + e(dtime(b.created_at)) + ' · ' + rows.length + ' concern(s)' + (b.note ? ' · ' + e(b.note) : '') + '</p><div class="row"><button class="btn" type="button" id="xl">⬇ Excel for HR</button><a class="btn ghost" href="#/batches">← All batches</a></div></div>' +
    '<div class="alert info">When HR replies, set each concern’s result — <b>With Add-back</b> (with amount), <b>No Add-back</b> (with HR’s remarks) or <b>Complete Payment</b> — then <b>Save results</b>. Stations see the result right away.</div>' +
    '<div class="card flush"><div class="tw"><table class="t otab"><thead><tr><th>No.</th><th>Name</th><th>' + (b.seg === 'SC' ? 'Station' : 'Department') + '</th><th>Date(s)</th><th>Description of Concern</th><th style="min-width:170px">HR result</th><th style="min-width:110px">Amount</th><th style="min-width:180px">HR remarks</th></tr></thead><tbody>' +
    hr.map(function (r, i) { return '<tr data-id="' + r.id + '"><td><a href="#/view?id=' + r.id + '">' + (i + 1) + '</a></td><td><b>' + e(r.name) + '</b><small>' + e(r.ref) + '</small></td><td>' + e(r.station) + (b.seg === 'SC' ? '<small>' + e(r.group) + '</small>' : '') + '</td><td>' + e(r.date) + '</td><td>' + e(r.desc) + '</td>' +
      '<td><select class="inp sm osel"><option value="">— waiting —</option>' + OUTCOMES.map(function (o) { return '<option' + (r.outcome === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></td>' +
      '<td><input class="inp sm oamt" inputmode="decimal" value="' + (r.amount !== null && r.amount !== undefined ? (+r.amount).toFixed(2) : '') + '" placeholder="0.00"></td><td><input class="inp sm orem" value="' + e(r.remarks || '') + '" placeholder="HR remarks"></td></tr>'; }).join('') + '</tbody></table></div></div>' +
    '<div class="actbar"><button class="btn ghost danger" type="button" id="undo">Undo endorsement</button><button class="btn red big" type="button" id="save">Save results</button></div>';
  var pg = await page('Batch #' + id + ' · ' + plabelOf(b.prog, b.cutoff, true), 'Endorsed to HR · ' + PROGS[b.prog], h);
  $$('.otab tbody tr', pg).forEach(function (tr) { var s = $('.osel', tr), a = $('.oamt', tr); function f() { a.disabled = s.value !== 'With Add-back'; tr.className = 'o-' + (s.value || 'none').replace(/\s/g, '').toLowerCase(); } s.onchange = f; f(); });
  $('#xl', pg).onclick = function () { run('Making the Excel…', function () { return hrExcel({ rows: hr, seg: b.seg, prog: PROGS[b.prog], cut: plabelOf(b.prog, b.cutoff), cutLong: plabelOf(b.prog, b.cutoff, true), withResult: true }); }); };
  $('#save', pg).onclick = async function () {
    var n = 0;
    await run('Saving results…', async function () {
      var trs = $$('.otab tbody tr', pg);
      for (var i = 0; i < trs.length; i++) {
        var tr = trs[i], cid = +tr.dataset.id, old = rows.filter(function (c) { return c.id === cid; })[0], out = $('.osel', tr).value, amtv = $('.oamt', tr).value.replace(/[₱,\s]/g, ''), rem = $('.orem', tr).value.trim().slice(0, 255);
        var amt = out === 'With Add-back' && amtv !== '' && !isNaN(+amtv) ? +(+amtv).toFixed(2) : null;
        if (old.outcome === out && (old.amount === null ? null : +old.amount) === amt && (old.hr_remarks || '') === rem) continue;
        must(await sb.from('concerns').update({ outcome: out, amount: amt, hr_remarks: rem }).eq('id', cid));
        await logAct(cid, 'HR result: ' + (out || 'cleared'), ((amt !== null ? peso(amt) + ' ' : '') + rem).trim()); n++;
      }
    });
    flash(n + ' HR result(s) saved. Stations see them on their concerns.'); route();
  };
  $('#undo', pg).onclick = async function () {
    if (rows.some(function (c) { return c.outcome; })) return toast('Clear the HR results first.', true);
    if (!confirm('Undo this endorsement? The concerns go back to Endorse to HR.')) return;
    await run('Undoing…', async function () { must(await sb.from('concerns').update({ status: 'Validated', batch_id: null }).eq('batch_id', id)); for (var i = 0; i < rows.length; i++) await logAct(rows[i].id, 'Endorsement undone'); must(await sb.from('batches').delete().eq('id', id)); });
    flash('Endorsement undone. The concerns are back in Endorse to HR.'); go('endorse', { prog: b.prog, cut: b.cutoff });
  };
};

/* ================= Cut-offs & deadlines ================= */
function toLocalInput(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
PAGES.deadlines = async function () {
  var prog = PROGS[S.q.prog] ? S.q.prog : PROG_OF_SEG[S.seg || 'SC'][0], now = period(prog, today()), list = [];
  for (var i = 3; i >= -6; i--) list.push(pshift(prog, now[0], i));
  var cut = S.q.cut; if (!cut) { var op = openPeriods(prog, 4); cut = op.length ? op[op.length - 1][0] : pshift(prog, now[0], -1)[0]; }
  var pc = period(prog, cut);
  var rows = await fetchAll(function () { return sb.from('concerns').select('prog,cutoff,status,station_id,user_id').eq('prog', prog).neq('status', 'Draft'); });
  var drafts = await fetchAll(function () { return sb.from('concerns').select('station_id,user_id').eq('prog', prog).eq('cutoff', cut).eq('status', 'Draft'); });
  var nc = await fetchAll(function () { return sb.from('no_concern').select('*').eq('prog', prog); });
  var hoUsers = prog === 'HO' ? (must(await sb.from('profiles').select('id,name,email').eq('role', 'ho').eq('active', true).order('name')) || []) : [];
  var key = function (c) { return prog === 'HO' ? 'U' + c.user_id : 'S' + c.station_id; };
  function replied(start) { var w = {}; rows.forEach(function (c) { if (c.cutoff === start) w[key(c)] = 1; }); nc.forEach(function (x) { if (x.cutoff === start && (prog === 'HO' ? x.owner[0] === 'U' : x.owner[0] === 'S')) w[x.owner] = 1; }); return w; }
  var who = (prog === 'HO' ? hoUsers.map(function (u) { return { k: 'U' + u.id, label: u.name || u.email, sub: u.email }; }) : S.stations.filter(function (s) { return s.active; }).map(function (s) { return { k: 'S' + s.id, label: s.name, sub: s.grp }; }));
  who.forEach(function (w) { w.n = rows.filter(function (c) { return c.cutoff === cut && key(c) === w.k; }).length; w.nc = nc.filter(function (x) { return x.cutoff === cut && x.owner === w.k; })[0]; w.dr = drafts.filter(function (c) { return key(c) === w.k; }).length; w.state = w.n ? 'sent' : (w.nc ? 'nc' : 'none'); });
  var rep = who.filter(function (w) { return w.state !== 'none'; }).length, days = S.set['dl_days_' + prog] || '2', tm = S.set['dl_time_' + prog] || '17:00', exEnd = D(now[1]); exEnd.setDate(exEnd.getDate() + (+days)); var t = tm.split(':'); exEnd.setHours(+t[0], +t[1]);
  var sm = semi();
  var h = '<div class="segtabs big">' + Object.keys(PROGS).map(function (k) { return '<a href="#/deadlines?prog=' + k + '" class="' + (prog === k ? 'on' : '') + '">' + e(PROGS[k]) + ' <small>' + (k === 'CAP' ? 'weekly' : 'twice a month') + '</small></a>'; }).join('') + '</div><div class="grid2">' +
    '<div class="card"><h3>Default deadline · ' + e(PROGS[prog]) + '</h3><p class="muted small">Used for every cut-off that has no deadline of its own below.</p><form class="dlrule" id="rule"><input class="inp sm" type="number" name="days" min="0" max="60" value="' + e(days) + '"> <span>day(s) after the cut-off ends, at</span> <input class="inp sm" type="time" name="time" value="' + e(tm) + '"> <button class="btn sm red">Save</button></form>' +
    '<p class="muted small">Example: cut-off ' + e(plabel(now[0], now[1])) + ' → deadline <b>' + e(tshort(exEnd)) + '</b>.</p></div>' +
    (prog !== 'CAP' ? '<div class="card"><h3>Twice-a-month cut-off days</h3><p class="muted small">For SSCC and Head Office. Now: <b>' + e(semiText()) + '</b> of the next month.</p><form class="dlrule" id="semi"><span>From the</span> <input class="inp sm" type="number" name="a" min="1" max="18" value="' + sm[0] + '"> <span>and from the</span> <input class="inp sm" type="number" name="b" min="11" max="28" value="' + sm[1] + '"> <button class="btn sm">Save</button></form></div>'
      : '<div class="card"><h3>CAPAREL weekly cut-off</h3><p class="muted small">Sunday to Saturday, the same as HR’s Attendance Processed. Upload it every week in <a href="#/attupload">Attendance</a> so stations see the HR summary when they raise a concern.</p></div>') + '</div>' +
    '<div class="card flush"><div class="ch pad"><h3>' + e(PROGS[prog]) + ' cut-offs</h3><button class="btn red sm" type="button" id="savedl">Save deadlines</button></div><div class="tw"><table class="t dl"><thead><tr><th>Cut-off</th><th>Deadline to raise &amp; submit</th><th>Status</th><th class="c">Submitted</th><th class="c">Replied</th><th></th></tr></thead><tbody>' +
    list.map(function (pp) {
      var own = S.dl[prog + '|' + pp[0]], dl = deadline(prog, pp[0]), started = pp[0] <= today(), open = started && isOpen(prog, pp[0]), sub = rows.filter(function (c) { return c.cutoff === pp[0]; }).length, rp = Object.keys(replied(pp[0])).length;
      return '<tr class="' + (pp[0] === now[0] ? 'curr ' : '') + (pp[0] === cut ? 'sel' : '') + '"><td><b>' + e(plabel(pp[0], pp[1], true)) + '</b>' + (pp[0] === now[0] ? '<small>this cut-off</small>' : '') + '</td>' +
        '<td><input class="inp sm" type="datetime-local" data-cut="' + pp[0] + '" value="' + (own ? toLocalInput(new Date(own)) : '') + '"><small>' + (own ? 'Set by hand' : 'Default: ' + e(dl ? tshort(dl) : 'none')) + '</small></td>' +
        '<td>' + (!started ? '<span class="badge b-draft">Upcoming</span>' : open ? '<span class="badge b-validated">Open</span><small>' + e(dueText(dl)) + '</small>' : '<span class="badge b-rejected">Closed</span>') + '</td><td class="c" data-l="Submitted ">' + sub + '</td><td class="c" data-l="Replied ">' + rp + '/' + who.length + '</td>' +
        '<td class="nowrap"><a class="btn sm ghost" href="#/deadlines' + qs({ prog: prog, cut: pp[0] }) + '">Who replied</a>' + (own ? ' <button class="btn sm ghost" type="button" data-reset="' + pp[0] + '">Use default</button>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></div><p class="muted small pad">To extend a closed cut-off, type a later date and time, then Save deadlines. Clear a field to go back to the default.</p></div>' +
    '<form class="card dlrule" id="other"><b>Older cut-off?</b> <span>Any date in it</span> <input class="inp sm" type="date" name="day" max="' + today() + '" required> <span>→ open until</span> <input class="inp sm" type="datetime-local" name="until" required> <button class="btn sm">Set deadline</button></form>' +
    '<div class="card" id="who"><div class="ch"><h3>' + (prog === 'HO' ? 'Head-Office users' : 'Stations') + ' · ' + e(plabel(pc[0], pc[1], true)) + '</h3><span class="muted">' + rep + '/' + who.length + ' replied</span></div><div class="prog big"><i style="width:' + (who.length ? Math.round(rep / who.length * 100) : 0) + '%"></i></div>' +
    '<div class="segtabs" id="wtabs"><a href="#" class="on" data-w="none">Not yet <small>' + (who.length - rep) + '</small></a><a href="#" data-w="sent">With concerns <small>' + who.filter(function (w) { return w.state === 'sent'; }).length + '</small></a><a href="#" data-w="nc">No concern <small>' + who.filter(function (w) { return w.state === 'nc'; }).length + '</small></a></div>' +
    '<ul class="wholist">' + who.map(function (w) { return '<li data-k="' + w.state + '"' + (w.state === 'none' ? '' : ' hidden') + '><b>' + e(w.label) + '</b><small>' + e(w.sub) + '</small><span>' + (w.n ? w.n + ' submitted' : w.nc ? 'No concern · ' + e(dtime(w.nc.at)) : w.dr ? '<em>' + w.dr + ' draft(s) not sent</em>' : 'No reply yet') + '</span></li>'; }).join('') + '</ul></div>';
  var pg = await page('Cut-offs & deadlines', 'Set until when concerns can be raised', h);
  async function reload() { await loadBasics(); route(); }
  $('#rule', pg).onsubmit = async function (ev) { ev.preventDefault(); var f = ev.target; await run('Saving…', async function () { must(await sb.from('settings').upsert([{ k: 'dl_days_' + prog, v: String(Math.max(0, Math.min(60, +f.days.value || 0))) }, { k: 'dl_time_' + prog, v: f.time.value || '17:00' }])); }); flash('Default deadline for ' + e(PROGS[prog]) + ' saved.'); reload(); };
  var se = $('#semi', pg); if (se) se.onsubmit = async function (ev) { ev.preventDefault(); var a = +se.a.value, b = +se.b.value; if (a < 1 || b > 28 || b - a < 10) return toast('Use a first day between 1 and 18 and a second day at least 10 days later (max 28).', true); if (!confirm('Change the cut-off days? Concerns already raised keep their cut-off.')) return; await run('Saving…', async function () { must(await sb.from('settings').upsert([{ k: 'semi_a', v: String(a) }, { k: 'semi_b', v: String(b) }])); }); flash('Twice-a-month cut-offs updated.'); reload(); };
  $('#savedl', pg).onclick = async function () {
    await run('Saving…', async function () { var ins = $$('input[data-cut]', pg);
      for (var i = 0; i < ins.length; i++) { var c0 = ins[i].dataset.cut, v = ins[i].value;
        if (!v) { if (S.dl[prog + '|' + c0]) must(await sb.from('deadlines').delete().eq('prog', prog).eq('cutoff', c0)); continue; }
        var iso2 = new Date(v).toISOString(); if (S.dl[prog + '|' + c0] && new Date(S.dl[prog + '|' + c0]).getTime() === new Date(v).getTime()) continue;
        must(await sb.from('deadlines').upsert({ prog: prog, cutoff: c0, deadline: iso2, updated_by: S.me.id })); } });
    flash('Deadlines saved.'); reload();
  };
  $$('[data-reset]', pg).forEach(function (b) { b.onclick = async function () { await run('Saving…', async function () { must(await sb.from('deadlines').delete().eq('prog', prog).eq('cutoff', b.dataset.reset)); }); reload(); }; });
  $('#other', pg).onsubmit = async function (ev) { ev.preventDefault(); var f = ev.target, pp = period(prog, f.day.value), t2 = new Date(f.until.value);
    await run('Saving…', async function () { must(await sb.from('deadlines').upsert({ prog: prog, cutoff: pp[0], deadline: t2.toISOString(), updated_by: S.me.id })); });
    flash('Deadline for ' + e(PROGS[prog]) + ' ' + e(plabel(pp[0], pp[1], true)) + ' set to ' + e(tshort(t2)) + '.'); await loadBasics(); go('deadlines', { prog: prog, cut: pp[0] }); };
  $$('#wtabs a', pg).forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); $$('#wtabs a', pg).forEach(function (x) { x.classList.remove('on'); }); a.classList.add('on'); $$('.wholist li', pg).forEach(function (li) { li.hidden = li.dataset.k !== a.dataset.w; }); }; });
};

/* ================= Attendance processed (upload) ================= */
PAGES.attupload = async function () {
  var weeks = must(await sb.from('att_weeks').select('*').order('week', { ascending: false })) || [];
  var h = '<div class="card upl"><h3>Upload this week’s Attendance Processed</h3><p class="muted">Upload HR’s file (for example <i>Attendance for October 18 – 24, 2026.xlsx</i>). The sheet with <b>Employee, Employee Name, Location, Target Date, Card In, Card Out</b> is read, with all its columns. When a CAPAREL station raises a concern and picks an employee, it sees that employee’s full attendance summary from this file, with the concern dates highlighted. Uploading the same week again replaces it.</p>' +
    '<label class="drop" id="attdrop"><input type="file" id="attfile" accept=".xlsx,.xls,.csv"><span class="di">⬆</span><b>Choose the Excel file</b><small>or drop it here</small></label><div id="attinfo" class="muted small"></div><div class="row"><button class="btn red" id="attgo" type="button" disabled>Upload &amp; publish</button><div class="progress hidden" id="attprog"><i></i></div></div></div>' +
    '<div class="card flush"><div class="tw"><table class="t"><thead><tr><th>Week</th><th class="c">Rows</th><th>Uploaded</th><th>Status</th><th></th></tr></thead><tbody>' +
    (weeks.length ? weeks.map(function (w) { return '<tr><td><b>' + e(plabel(w.week, w.week_end, true)) + '</b><small>' + e(w.file_name) + '</small></td><td class="c">' + (w.rows_count || 0).toLocaleString() + '</td><td>' + e(dtime(w.uploaded_at)) + '</td><td>' + (w.published ? '<span class="badge b-validated">Shown to stations</span>' : '<span class="badge b-draft">Hidden</span>') + '</td><td class="nowrap"><button class="btn sm ghost" data-tg="' + w.week + '" data-p="' + (w.published ? 1 : 0) + '">' + (w.published ? 'Hide' : 'Show') + '</button> <button class="btn sm ghost danger" data-rm="' + w.week + '">Remove</button></td></tr>'; }).join('') : '<tr><td colspan="5" class="empty">No week uploaded yet.</td></tr>') +
    '</tbody></table></div></div><form class="row muted small" id="keepf">Keep the latest <input class="inp sm" style="width:70px" type="number" name="keep" min="4" max="52" value="' + e(S.set.att_keep || 10) + '"> weeks (older weeks are removed to save space). <button class="btn sm ghost">Save</button></form>';
  var pg = await page('Attendance processed', 'CAPAREL · weekly from HR (HDI)', h);
  $$('[data-tg]', pg).forEach(function (b) { b.onclick = async function () { await run('Saving…', async function () { must(await sb.from('att_weeks').update({ published: b.dataset.p !== '1' }).eq('week', b.dataset.tg)); }); route(); }; });
  $$('[data-rm]', pg).forEach(function (b) { b.onclick = async function () { if (!confirm('Remove this week’s attendance?')) return; await run('Removing…', async function () { must(await sb.from('att_weeks').delete().eq('week', b.dataset.rm)); }); route(); }; });
  $('#keepf', pg).onsubmit = async function (ev) { ev.preventDefault(); await run('Saving…', async function () { must(await sb.from('settings').upsert({ k: 'att_keep', v: String(Math.max(4, Math.min(52, +ev.target.keep.value || 10))) })); }); await loadBasics(); flash('Saved.'); route(); };
  var f = $('#attfile', pg), gob = $('#attgo', pg), info = $('#attinfo', pg), bar = $('#attprog', pg), weeksData = null, fname = '', head = null;
  function dt(v, withTime) {
    if (v === '' || v === null || v === undefined) return ''; var c;
    if (typeof v === 'number') { c = XLSX.SSF.parse_date_code(v); if (!c) return ''; } else { var t0 = new Date(String(v)); if (isNaN(t0)) return ''; c = { y: t0.getFullYear(), m: t0.getMonth() + 1, d: t0.getDate(), H: t0.getHours(), M: t0.getMinutes() }; }
    var s0 = c.y + '-' + p2(c.m) + '-' + p2(c.d); return withTime ? s0 + ' ' + p2(c.H) + ':' + p2(c.M) : s0;
  }
  function moj(s) { s = String(s === null || s === undefined ? '' : s).trim(); try { return /Ã|Â/.test(s) ? decodeURIComponent(escape(s)) : s; } catch (x) { return s; } }
  function nice(hd, v, w) {
    var k = String(hd).toLowerCase();
    if (typeof v === 'number' && /date|card|time in|time out/.test(k) && v > 20000) {
      var c = XLSX.SSF.parse_date_code(v); if (!c) return String(w || v); var dd = new Date(c.y, c.m - 1, c.d);
      if (/card|time/.test(k)) { return MON[c.m - 1] + ' ' + c.d + ' · ' + (c.H % 12 || 12) + ':' + p2(c.M) + ' ' + (c.H < 12 ? 'AM' : 'PM'); }
      return (/target/.test(k) ? DAY[dd.getDay()] + ', ' : '') + MON[c.m - 1] + ' ' + c.d + (/hired/.test(k) ? ', ' + c.y : '');
    }
    if (typeof v === 'number') { var tw = String(w === undefined ? '' : w).trim(); return tw !== '' && tw.length < 14 ? tw : String(Math.round(v * 100) / 100); }
    var s1 = moj(w !== undefined && w !== '' ? w : v); return /^null$/i.test(s1) ? '—' : s1.replace(/\s{2,}/g, ' · ');
  }
  function num(v) { return typeof v === 'number' ? Math.round(v * 100) / 100 : (isNaN(parseFloat(v)) ? 0 : Math.round(parseFloat(v) * 100) / 100); }
  async function read(file) {
    fname = file.name; info.textContent = 'Reading ' + file.name + '…'; gob.disabled = true;
    try {
      await needXLSX();
      var wb = XLSX.read(await file.arrayBuffer(), { type: 'array' }), rows = []; head = null;
      wb.SheetNames.forEach(function (sn) {
        if (rows.length) return;
        var ws = wb.Sheets[sn], R = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '', blankrows: false }), T = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '', blankrows: false }), hi = -1, K = {};
        for (var x = 0; x < Math.min(R.length, 15) && hi < 0; x++) { var low = R[x].map(function (v) { return String(v).trim().toLowerCase(); }); if (low.indexOf('employee') >= 0 && low.indexOf('target date') >= 0) { hi = x; low.forEach(function (k, n) { if (k && K[k] === undefined) K[k] = n; }); } }
        if (hi < 0) return; head = R[hi].map(function (v) { return String(v).trim(); });
        var g = function (r, k) { return K[k] !== undefined ? r[K[k]] : ''; };
        for (var y = hi + 1; y < R.length; y++) {
          var r = R[y], t = T[y] || [], d = dt(g(r, 'target date')); if (!d || !g(r, 'employee')) continue;
          var loc = moj(g(r, 'location')), m = loc.match(/^\s*(\d+)/), st = m ? S.stations.filter(function (s) { return s.no === +m[1]; })[0] : null;
          rows.push({ emp_id: String(g(r, 'employee')).trim(), name: moj(g(r, 'employee name')), station_id: st ? st.id : null, location: loc, position: String(g(r, 'position title') || ''), d: d, shift: String(g(r, 'work shift') || ''),
            card_in: dt(g(r, 'card in') !== '' ? g(r, 'card in') : g(r, 'time in'), 1), card_out: dt(g(r, 'card out') !== '' ? g(r, 'card out') : g(r, 'time out'), 1),
            work: num(g(r, 'work')), late: num(g(r, 'late')), ot: num(g(r, 'total ot') || g(r, 'overtime')), nd: num(g(r, 'nightdiff')), ut: num(g(r, 'undertime')),
            present: num(g(r, 'present')), absent: num(g(r, 'absent')), halfday: num(g(r, 'halfday')), paid: String(g(r, 'date paid') || '').trim(), tags: String(g(r, 'tags') || '').replace(/\s+/g, ' ').trim().slice(0, 400),
            raw: head.map(function (hd, n) { return nice(hd, r[n], t[n]); }) });
        }
      });
      if (!rows.length) { info.innerHTML = '<b>No attendance sheet found.</b> The file needs the columns Employee, Employee Name, Location, Target Date, Card In and Card Out.'; return; }
      weeksData = {}; rows.forEach(function (r) { var w = period('CAP', r.d)[0]; (weeksData[w] = weeksData[w] || []).push(r); });
      var ks = Object.keys(weeksData).sort(), nost = rows.filter(function (r) { return !r.station_id; }).length;
      info.innerHTML = '✓ <b>' + rows.length.toLocaleString() + ' rows</b> found for ' + ks.map(function (k) { return 'week ' + plabel(k, addDays(k, 6), true) + ' (' + weeksData[k].length.toLocaleString() + ')'; }).join(', ') + (nost ? ' · ' + nost + ' rows with an unknown station' : '') + '. Click Upload &amp; publish.';
      gob.disabled = false;
    } catch (er) { info.textContent = 'Could not read the file: ' + er.message; }
  }
  f.onchange = function () { if (f.files[0]) read(f.files[0]); };
  var drop = $('#attdrop', pg);
  ['dragover', 'dragenter'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.remove('over'); if (t === 'drop' && ev.dataTransfer.files[0]) read(ev.dataTransfer.files[0]); }); });
  gob.onclick = async function () {
    gob.disabled = true; bar.classList.remove('hidden');
    var ks = Object.keys(weeksData).sort(), total = 0, done = 0; ks.forEach(function (k) { total += weeksData[k].length; });
    try {
      for (var w = 0; w < ks.length; w++) {
        var R = weeksData[ks[w]];
        must(await sb.from('att_weeks').delete().eq('week', ks[w]));
        must(await sb.from('att_weeks').insert({ week: ks[w], week_end: addDays(ks[w], 6), rows_count: R.length, file_name: fname.slice(0, 150), head: head, published: true, uploaded_by: S.me.id }));
        for (var i = 0; i < R.length; i += 500) {
          must(await sb.from('attendance').insert(R.slice(i, i + 500).map(function (r) { return Object.assign({ week: ks[w] }, r); }), { defaultToNull: false }));
          done += Math.min(500, R.length - i); $('i', bar).style.width = Math.round(done / total * 100) + '%'; info.textContent = 'Saving ' + done.toLocaleString() + ' of ' + total.toLocaleString() + '…';
        }
      }
      var keep = Math.max(4, +S.set.att_keep || 10), all = must(await sb.from('att_weeks').select('week').order('week', { ascending: false })) || [];
      for (var j = keep; j < all.length; j++) must(await sb.from('att_weeks').delete().eq('week', all[j].week));
      flash('✓ ' + total.toLocaleString() + ' attendance rows uploaded and shown to the stations.'); route();
    } catch (er) { info.textContent = 'Upload stopped: ' + errText(er) + '. Upload again (the week is replaced, nothing is doubled).'; gob.disabled = false; }
  };
};

/* ================= Users: the admin makes every login ================= */
async function makeLogin(login, pass, role, stationId, name, mustChange) {   // returns 'created' | 'updated'
  var em = loginEmail(login);
  if (!em || em.indexOf('@') < 0) throw new Error('BAD_LOGIN');
  must(await sb.rpc('admin_create_user', { p_email: em, p_pass: pass, p_role: role, p_station: stationId || null, p_name: name || '', p_must: !!mustChange }));
  return 'created';
}
async function changeLogin(prof, login, pass, mustChange) {
  var em = login ? loginEmail(login) : prof.email, did = [];
  if (em !== prof.email) { must(await sb.rpc('admin_set_email', { p_user: prof.id, p_email: em })); did.push('login'); }
  if (pass) { must(await sb.rpc('admin_set_password', { p_user: prof.id, p_pass: pass, p_must: !!mustChange })); did.push('password'); }
  return did;
}
PAGES.users = async function () {
  var tab = S.q.tab === 'ho' ? 'ho' : 'st', roleName = { station: 'Station', ho: 'Head Office', admin: 'Payroll team' };
  var prof = must(await sb.from('profiles').select('*').order('name')) || [];
  var byStation = {}; prof.forEach(function (p) { if (p.role === 'station' && p.station_id) byStation[p.station_id] = p; });
  var stDone = Object.keys(byStation).length, others = prof.filter(function (p) { return p.role !== 'station'; });
  var res = S.userResult; S.userResult = null;
  var h = '<div class="segtabs big"><a href="#/users" class="' + (tab === 'st' ? 'on' : '') + '">Stations <small>' + stDone + '/' + S.stations.length + ' with a login</small></a><a href="#/users?tab=ho" class="' + (tab === 'ho' ? 'on' : '') + '">Head Office &amp; Payroll team <small>' + others.length + '</small></a></div>';
  if (res) h += '<div class="card creds"><h3>Done — ' + res.ok.length + ' saved' + (res.bad.length ? ', ' + res.bad.length + ' not saved' : '') + '</h3>' +
    (res.ok.length ? '<div class="tw"><table class="t"><thead><tr><th>Station / name</th><th>Email or username</th><th>Password</th><th>What changed</th></tr></thead><tbody>' + res.ok.map(function (r) { return '<tr><td><b>' + e(r.name) + '</b></td><td>' + e(r.login) + '</td><td class="mono">' + e(r.pass || '— unchanged —') + '</td><td>' + e(r.what) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="row"><button class="btn" type="button" id="resxl">⬇ Download this list (Excel)</button><span class="muted small">Passwords are shown only now. Send each station its own login and password.</span></p>' : '') +
    (res.bad.length ? '<div class="alert bad"><b>Not saved:</b><ul>' + res.bad.map(function (b) { return '<li>' + e(b) + '</li>'; }).join('') + '</ul></div>' : '') + '</div>';
  if (tab === 'st') {
    h += '<div class="alert info"><b>Only the logins you make here can sign in.</b> Give each station an email (or a simple username like <b>tuy</b>) and a password. Stations can change their password later in <b>Password</b>. Switch a login off to block it at once.</div>' +
      '<details class="card add"' + (stDone ? '' : ' open') + '><summary><b>⬆ Make or update many logins at once (from Excel)</b></summary><div class="form" style="margin-top:10px">' +
      '<p class="muted small">1. Download the template, type the <b>email or username</b> and <b>password</b> for each station. 2. Copy the rows from Excel (all columns) and paste below. Rows without a password only change the email/username of stations that already have a login.</p>' +
      '<div class="row"><button class="btn" type="button" id="tpl">⬇ Template with the 122 stations</button></div>' +
      '<textarea class="inp" id="bulk" rows="7" placeholder="1&#9;01-Marikina - RGI&#9;SOUTH&#9;marikina@company.com&#9;Marikina2026"></textarea>' +
      '<label class="ck"><input type="checkbox" id="bmust" checked> Ask them to change the password at the first sign-in</label><button class="btn red" type="button" id="bulkgo">Make / update logins</button></div></details>' +
      '<div class="filters"><input class="inp" type="search" placeholder="Filter stations…" data-filter="#ust"><select class="inp" id="ushow"><option value="">All stations</option><option value="none">No login yet</option><option value="has">With a login</option><option value="off">Switched off</option></select></div>' +
      '<div class="card flush"><div class="tw"><table class="t ulog" id="ust"><thead><tr><th>No.</th><th>Station</th><th>Email or username</th><th>New password</th><th>Status</th><th></th></tr></thead><tbody>' +
      S.stations.map(function (s) { var p = byStation[s.id], k = !p ? 'none' : (p.active ? 'has' : 'off');
        return '<tr data-k="' + k + '" data-st="' + s.id + '"><td>' + e(s.no) + '</td><td><b>' + e(s.name) + '</b><small>' + e(s.grp) + '</small></td>' +
          '<td><input class="inp sm ul" value="' + e(p ? userLabel(p.email) : '') + '" placeholder="' + e(slugName(s.name)) + ' or email" autocapitalize="none" spellcheck="false"></td>' +
          '<td><span class="pw"><input class="inp sm upw" type="password" placeholder="' + (p ? 'leave blank to keep' : '8+ characters') + '" autocomplete="new-password"><button type="button" class="pw-eye" data-eye2>👁</button></span></td>' +
          '<td>' + (!p ? '<span class="badge b-draft">No login</span>' : p.active ? (p.must_change ? '<span class="badge b-submitted">Must change password</span>' : '<span class="badge b-validated">Active</span>') : '<span class="badge b-rejected">Off</span>') + '</td>' +
          '<td class="nowrap"><button class="btn sm red" data-save>' + (p ? 'Save' : 'Make login') + '</button>' + (p ? ' <button class="btn sm ghost" data-on="' + p.id + '" data-v="' + (p.active ? 0 : 1) + '">' + (p.active ? 'Switch off' : 'Switch on') + '</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  } else {
    h += '<details class="card add" open><summary><b>+ Make a login</b> <span class="muted small">Head-Office user or Payroll team member</span></summary><form class="fgrid" id="addf" style="margin-top:10px">' +
      '<label>Name<input class="inp" name="name" placeholder="Person or department" required></label><label>Email or username<input class="inp" name="login" autocapitalize="none" spellcheck="false" required></label>' +
      '<label>Password (8+ characters)<input class="inp" name="pass" type="text" minlength="8" autocomplete="new-password" required></label><label>Role<select class="inp" name="role"><option value="ho">Head Office</option><option value="admin">Payroll team (admin)</option></select></label>' +
      '<label class="ck span2"><input type="checkbox" name="must" checked> Ask to change the password at the first sign-in</label><div class="span2"><button class="btn red">Make login</button></div></form></details>' +
      '<div class="card flush"><div class="tw"><table class="t ulog"><thead><tr><th>Name</th><th>Email or username</th><th>Role</th><th>New password</th><th>Status</th><th></th></tr></thead><tbody>' +
      others.map(function (p) { var self = p.id === S.me.id; return '<tr data-u="' + p.id + '"><td><b>' + e(p.name || '—') + '</b>' + (self ? '<small>you</small>' : '') + '</td><td><input class="inp sm ul" value="' + e(userLabel(p.email)) + '"></td>' +
        '<td><select class="inp sm" data-role="' + p.id + '"' + (self ? ' disabled' : '') + '>' + ['ho', 'admin', 'station'].map(function (r) { return '<option value="' + r + '"' + (p.role === r ? ' selected' : '') + '>' + roleName[r] + '</option>'; }).join('') + '</select></td>' +
        '<td><span class="pw"><input class="inp sm upw" type="password" placeholder="leave blank to keep" autocomplete="new-password"><button type="button" class="pw-eye" data-eye2>👁</button></span></td>' +
        '<td>' + (p.active ? (p.must_change ? '<span class="badge b-submitted">Must change password</span>' : '<span class="badge b-validated">Active</span>') : '<span class="badge b-rejected">Off</span>') + '</td>' +
        '<td class="nowrap"><button class="btn sm red" data-save>Save</button>' + (self ? '' : ' <button class="btn sm ghost" data-on="' + p.id + '" data-v="' + (p.active ? 0 : 1) + '">' + (p.active ? 'Switch off' : 'Switch on') + '</button>') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  var pg = await page('Users', 'Logins · ' + prof.filter(function (p) { return p.active; }).length + ' active', h);
  $$('[data-eye2]', pg).forEach(function (b) { b.onclick = function () { var i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; }; });
  var sh = $('#ushow', pg); if (sh) sh.onchange = function () { $$('#ust tbody tr', pg).forEach(function (tr) { tr.style.display = !sh.value || tr.dataset.k === sh.value ? '' : 'none'; }); };
  if (res && res.ok.length) $('#resxl', pg).onclick = function () { run('Making the Excel…', async function () { await needXLSX(); var ws = XLSX.utils.json_to_sheet(res.ok.map(function (r) { return { 'Station / name': r.name, 'Email or username': r.login, Password: r.pass || '', 'Sign-in link': location.origin + location.pathname }; })); ws['!cols'] = [{ wch: 30 }, { wch: 30 }, { wch: 16 }, { wch: 48 }]; var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Logins'); XLSX.writeFile(wb, 'K-Pay - logins.xlsx'); }); };
  // one row
  $$('[data-save]', pg).forEach(function (b) { b.onclick = async function () {
    var tr = b.closest('tr'), login = $('.ul', tr).value.trim(), pass = $('.upw', tr).value, out = { ok: [], bad: [] };
    if (pass && pass.length < 8) return toast('The password needs at least 8 characters.', true);
    try {
      await run('Saving…', async function () {
        if (tr.dataset.st) {
          var st = S.stById[+tr.dataset.st], p = byStation[st.id];
          if (!login) throw new Error('BAD_LOGIN');
          if (!p) { if (!pass) throw new Error('SHORT_PASSWORD'); await makeLogin(login, pass, 'station', st.id, st.name, true); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: 'New login' }); }
          else { var d = await changeLogin(p, login, pass, true); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: d.length ? 'Changed: ' + d.join(' and ') : 'Nothing changed' }); }
        } else {
          var u = prof.filter(function (x) { return x.id === tr.dataset.u; })[0], d2 = await changeLogin(u, login, pass, u.id !== S.me.id);
          out.ok.push({ name: u.name, login: userLabel(loginEmail(login)), pass: pass, what: d2.length ? 'Changed: ' + d2.join(' and ') : 'Nothing changed' });
        }
      });
      S.userResult = out; route();
    } catch (er) {}
  }; });
  $$('[data-on]', pg).forEach(function (b) { b.onclick = async function () { await run('Saving…', async function () { must(await sb.from('profiles').update({ active: b.dataset.v === '1' }).eq('id', b.dataset.on)); }); toast(b.dataset.v === '1' ? 'Switched on.' : 'Switched off — this login can no longer sign in.'); route(); }; });
  $$('[data-role]', pg).forEach(function (s) { s.onchange = async function () { await run('Saving…', async function () { must(await sb.from('profiles').update({ role: s.value }).eq('id', s.dataset.role)); }); toast('Saved.'); }; });
  var addf = $('#addf', pg); if (addf) addf.onsubmit = async function (ev) {
    ev.preventDefault(); if (addf.pass.value.length < 8) return toast('The password needs at least 8 characters.', true);
    try { await run('Saving…', async function () { await makeLogin(addf.login.value, addf.pass.value, addf.role.value, null, addf.name.value.trim(), addf.must.checked); });
      S.userResult = { ok: [{ name: addf.name.value.trim(), login: userLabel(loginEmail(addf.login.value)), pass: addf.pass.value, what: 'New login · ' + roleName[addf.role.value] }], bad: [] }; route(); } catch (er) {}
  };
  // template + bulk
  var tpl = $('#tpl', pg); if (tpl) tpl.onclick = function () { run('Making the template…', async function () {
    await needXLSX(); var rows = [['No.', 'Station', 'Group', 'Email or username', 'Password']].concat(S.stations.filter(function (s) { return s.active; }).map(function (s) { var p = byStation[s.id]; return [s.no, s.name, s.grp, p ? userLabel(p.email) : '', '']; }));
    var ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = [{ wch: 6 }, { wch: 30 }, { wch: 10 }, { wch: 34 }, { wch: 18 }]; var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Station logins'); XLSX.writeFile(wb, 'Station logins - template.xlsx'); }); };
  var bg = $('#bulkgo', pg); if (bg) bg.onclick = async function () {
    var lines = $('#bulk', pg).value.split(/\r?\n/).filter(function (l) { return l.trim(); }), must_ = $('#bmust', pg).checked, out = { ok: [], bad: [] };
    if (!lines.length) return toast('Paste the rows from Excel first.', true);
    busy(true, 'Saving logins…', 0);
    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i], cells = (raw.indexOf('\t') >= 0 ? raw.split('\t') : raw.split(',')).map(function (c) { return c.trim(); });
      if (/^no\.?$/i.test(cells[0])) continue;
      while (cells.length > 3 && cells[cells.length - 1] === '' && cells[cells.length - 2] === '') cells.pop();
      var first = cells[0], lead = String(first).match(/^(\d+)/), st = S.stations.filter(function (s) { return s.name.toLowerCase() === String(first).toLowerCase(); })[0] || (lead ? S.stations.filter(function (s) { return s.no === +lead[1]; })[0] : null);
      var pass = cells.length >= 3 ? cells[cells.length - 1] : '', login = cells.length >= 3 ? cells[cells.length - 2] : cells[1];
      busy(true, 'Saving logins ' + (i + 1) + ' of ' + lines.length + '…', i / lines.length);
      if (!st) { out.bad.push(raw.replace(/\t/g, ' · ') + ' — station not found'); continue; }
      if (!login) { out.bad.push(st.name + ' — no email or username'); continue; }
      if (pass && pass.length < 8) { out.bad.push(st.name + ' — password shorter than 8 characters'); continue; }
      try {
        var p = byStation[st.id];
        if (!p) { if (!pass) { out.bad.push(st.name + ' — no password for a new login'); continue; } await makeLogin(login, pass, 'station', st.id, st.name, must_); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: 'New login' }); }
        else { var d = await changeLogin(p, login, pass, must_); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: d.length ? 'Changed: ' + d.join(' and ') : 'Nothing changed' }); }
      } catch (er) { out.bad.push(st.name + ' — ' + errText(er)); }
    }
    busy(false); S.userResult = out; route();
  };
};

/* ================= Stations ================= */
PAGES.stations = async function () {
  var emps = await fetchAll(function () { return sb.from('employees').select('station_id'); }), cnt = {};
  emps.forEach(function (x) { cnt[x.station_id] = (cnt[x.station_id] || 0) + 1; });
  var edit = S.q.edit ? S.stById[+S.q.edit] : null, g = {}; S.stations.filter(function (s) { return s.active; }).forEach(function (s) { g[s.grp] = (g[s.grp] || 0) + 1; });
  var h = '<div class="groups three">' + GROUPS.map(function (k) { return '<div class="gbox g-' + k.toLowerCase() + '"><b>' + k + '</b><strong>' + (g[k] || 0) + '</strong><span>stations</span></div>'; }).join('') + '</div>' +
    '<details class="card add"' + (edit ? ' open' : '') + '><summary><b>' + (edit ? 'Edit ' + e(edit.name) : '+ Add a station') + '</b> <span class="muted small">Then make its login in Users.</span></summary><form class="fgrid" id="stf" style="margin-top:12px">' +
    '<label class="span2">Station name (No.-Name - CODE)<input class="inp" name="name" value="' + e(edit ? edit.name : '') + '" placeholder="e.g. 123-Sample - RGI" required></label><label>Area / Branch<input class="inp" name="area" value="' + e(edit ? edit.area : '') + '"></label><label>Company<input class="inp" name="company" value="' + e(edit ? edit.company : '') + '"></label>' +
    '<label>Group<select class="inp" name="grp">' + GROUPS.map(function (k) { return '<option' + (edit && edit.grp === k ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></label>' + (edit ? '<label class="ck"><input type="checkbox" name="active"' + (edit.active ? ' checked' : '') + '> Active</label>' : '') +
    '<div class="span2 row"><button class="btn red">' + (edit ? 'Save' : 'Add station') + '</button>' + (edit ? '<a class="btn ghost" href="#/stations">Cancel</a>' : '') + '</div></form></details>' +
    '<div class="filters"><input class="inp" type="search" placeholder="Filter stations…" data-filter="#sttab"></div><div class="card flush"><div class="tw"><table class="t" id="sttab"><thead><tr><th>No.</th><th>Station</th><th>Company</th><th>Area</th><th>Group</th><th class="c">Employees</th><th></th></tr></thead><tbody>' +
    S.stations.map(function (s) { return '<tr class="' + (s.active ? '' : 'off') + '"><td>' + e(s.no) + '</td><td><b>' + e(s.name) + '</b>' + (s.active ? '' : ' <span class="badge b-rejected">Off</span>') + '</td><td>' + e(s.company) + '</td><td>' + e(s.area) + '</td><td><span class="grp g-' + s.grp.toLowerCase() + '">' + e(s.grp) + '</span></td><td class="c">' + (cnt[s.id] || 0) + '</td><td><a class="btn sm ghost" href="#/stations?edit=' + s.id + '">Edit</a></td></tr>'; }).join('') + '</tbody></table></div></div>';
  var pg = await page('Stations', 'SSCC & CAPAREL · ' + S.stations.filter(function (s) { return s.active; }).length + ' active', h);
  $('#stf', pg).onsubmit = async function (ev) {
    ev.preventDefault(); var f = ev.target, name = f.name.value.trim(), m = name.match(/^\s*(\d+)/), code = (name.split('-').pop() || '').trim().toUpperCase();
    var row = { name: name, no: m ? +m[1] : null, code: code, company: f.company.value.trim(), area: f.area.value.trim(), grp: f.grp.value, depot: edit ? edit.depot : '', active: edit ? !!f.active.checked : true };
    await run('Saving…', async function () {
      if (edit) must(await sb.from('stations').update(row).eq('id', edit.id));
      else must(await sb.from('stations').insert(row));
    });
    await loadBasics(); flash(edit ? 'Station saved.' : 'Station added. Make its login in <b>Users</b>.'); go('stations');
  };
};

/* ================= Employees (active list) ================= */
PAGES.employees = async function () {
  var all = await fetchAll(function () { return sb.from('employees').select('emp_id,name,position,station_id,seg'); }), q = (S.q.q || '').toLowerCase();
  var by = { CAPAREL: 0, SSCC: 0 }, nost = 0; all.forEach(function (x) { by[x.seg] = (by[x.seg] || 0) + 1; if (!x.station_id) nost++; });
  var list = q ? all.filter(function (x) { return (x.name + ' ' + x.emp_id + ' ' + ((S.stById[x.station_id] || {}).name || '')).toLowerCase().indexOf(q) >= 0; }).slice(0, 200) : [];
  var h = '<div class="kpis k3">' + kpi('Employees in the list', all.length.toLocaleString(), '', '', nost ? nost + ' without a matching station' : '') + kpi('CAPAREL', by.CAPAREL.toLocaleString()) + kpi('SSCC', (by.SSCC || 0).toLocaleString()) + '</div>' +
    '<div class="card"><h3>Update the active list</h3><p class="muted">Upload HR’s “Active as of …” Excel. The sheet with <b>Name, Company, Location, Full Name, Position Title</b> is read; employees in a sheet named <b>SSCC</b> are marked SSCC. This replaces the current list. Concerns already raised are not changed.</p>' +
    '<div class="row"><input class="inp" type="file" id="empfile" accept=".xlsx,.xls,.csv"><button class="btn red" id="empgo" type="button" disabled>Upload &amp; replace</button></div><p class="muted small" id="empmsg"></p></div>' +
    '<form class="filters" id="ef"><input class="inp" type="search" name="q" value="' + e(S.q.q || '') + '" placeholder="Find an employee by name, ID or station…"><button class="btn">Search</button></form>' +
    (q ? '<div class="card flush"><div class="tw"><table class="t"><thead><tr><th>ID</th><th>Name</th><th>Position</th><th>Station</th><th>Group</th></tr></thead><tbody>' + (list.length ? list.map(function (x) { return '<tr><td>' + e(x.emp_id) + '</td><td><b>' + e(x.name) + '</b></td><td>' + e(x.position) + '</td><td>' + e((S.stById[x.station_id] || {}).name || '') + '</td><td>' + e(x.seg) + '</td></tr>'; }).join('') : '<tr><td colspan="5" class="empty">No match.</td></tr>') + '</tbody></table></div></div>' : '');
  var pg = await page('Employees', 'Active list used for the employee dropdown', h);
  $('#ef', pg).onsubmit = function (ev) { ev.preventDefault(); go('employees', { q: ev.target.q.value }); };
  var rows = null, msg = $('#empmsg', pg), gob = $('#empgo', pg);
  $('#empfile', pg).onchange = async function () {
    var file = this.files[0]; if (!file) return; msg.textContent = 'Reading ' + file.name + '…'; await needXLSX();
    var wb = XLSX.read(await file.arrayBuffer(), { type: 'array' }), byId = {}, sscc = {};
    wb.SheetNames.forEach(function (sn) {
      var a = XLSX.utils.sheet_to_json(wb.Sheets[sn], { defval: '' }); if (!a.length) return; var k = Object.keys(a[0]); if (k.indexOf('Full Name') < 0 || k.indexOf('Location') < 0) return;
      a.forEach(function (r) { var id = String(r['Name'] || r['Employee'] || '').trim(); if (!id || !r['Full Name']) return; if (/sscc/i.test(sn)) sscc[id] = 1;
        var loc = String(r['Location'] || '').trim(), m = loc.match(/^\s*(\d+)/), st = m ? S.stations.filter(function (s) { return s.no === +m[1]; })[0] : null;
        byId[id] = { emp_id: id, name: String(r['Full Name']).trim(), position: String(r['Position Title'] || '').trim(), company: String(r['Company'] || '').trim(), location: loc, station_id: st ? st.id : null }; });
    });
    rows = Object.keys(byId).map(function (id) { var r = byId[id]; r.seg = sscc[id] ? 'SSCC' : 'CAPAREL'; return r; });
    msg.textContent = rows.length ? rows.length + ' employees found (' + Object.keys(sscc).length + ' SSCC). Click Upload & replace.' : 'No sheet with the columns Name, Full Name and Location was found.'; gob.disabled = !rows.length;
  };
  gob.onclick = async function () {
    if (!confirm('Replace the employee list with ' + rows.length + ' employees?')) return;
    try {
      busy(true, 'Replacing the list…', 0); must(await sb.from('employees').delete().neq('emp_id', ''));
      for (var i = 0; i < rows.length; i += 500) { busy(true, 'Saving ' + Math.min(i + 500, rows.length) + ' of ' + rows.length + '…', i / rows.length); must(await sb.from('employees').upsert(rows.slice(i, i + 500), { onConflict: 'emp_id', defaultToNull: false })); }
      busy(false); flash('✓ ' + rows.length + ' employees saved.'); route();
    } catch (er) { busy(false); toast(e(errText(er)), true); }
  };
};

/* ================= Settings ================= */
PAGES.settings = async function () {
  var h = '<div class="grid2"><div class="card"><h3>Kinds of concern</h3><p class="muted small">One per line, in the order shown to stations. Removing one hides it from the form; old concerns keep their kind.</p><form class="form" id="tf"><textarea class="inp" name="types" rows="16">' + e(S.types.join('\n')) + '</textarea><button class="btn red">Save</button></form></div>' +
    '<div class="card"><h3>About this portal</h3><dl class="facts one"><div><dt>Stations</dt><dd>' + S.stations.filter(function (s) { return s.active; }).length + ' active</dd></div><div><dt>Payroll week (CAPAREL)</dt><dd>Sunday to Saturday</dd></div><div><dt>SSCC &amp; Head Office</dt><dd>' + e(semiText()) + '</dd></div><div><dt>Attachments</dt><dd>Up to 5 MB · JPG, PNG, WEBP, PDF</dd></div></dl>' +
    '<p class="muted small">Backups: Supabase → Database → Backups (daily on paid plans). On the free plan, export the tables from Table Editor → Export to CSV once a month.</p></div></div>';
  var pg = await page('Settings', 'Payroll team', h);
  $('#tf', pg).onsubmit = async function (ev) {
    ev.preventDefault(); var lines = Array.from(new Set(ev.target.types.value.split(/\r?\n/).map(function (l) { return l.trim().slice(0, 120); }).filter(Boolean)));
    if (!lines.length) return toast('Keep at least one kind of concern.', true);
    await run('Saving…', async function () { must(await sb.from('concern_types').update({ active: false }).neq('id', 0)); must(await sb.from('concern_types').upsert(lines.map(function (l, i) { return { name: l, sort: i, active: true }; }), { onConflict: 'name', defaultToNull: false })); });
    await loadBasics(); flash('Kinds of concern saved (' + lines.length + ').'); route();
  };
};

/* ================= Start ================= */
(async function boot() {
  if (!window.supabase || !CFG.url || /YOUR-PROJECT/.test(CFG.url)) { S.set = {}; return PAGES.login(); }
  sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true } });
  var s = (await sb.auth.getSession()).data.session;
  if (s) await afterLogin(false); else route();
})();
})();
