/* K-Pay · Kaagapay sa Payroll — Payroll Concerns and Resolution Portal (GitHub Pages + Supabase) */
(function () {
'use strict';
var CFG = window.PC_CONFIG || {}, sb = null;
var S = { user: null, me: null, seg: null, prog: null, set: {}, dl: {}, types: [], stations: [], stById: {}, route: '', q: {} };
var PROGS = { CAP: 'CAPAREL', SSCC: 'SSCC', HO: 'Head Office' }, SEGMENTS = { SC: 'SSCC & CAPAREL', HO: 'Head-Office Employees' }, PROG_OF_SEG = { SC: ['CAP', 'SSCC'], HO: ['HO'] };
var ALLPROGS = ['CAP', 'SSCC', 'HO'], DLGROUPS = { CAP: ['CAP'], SH: ['SSCC', 'HO'] }, DLGROUP_NAME = { CAP: 'CAPAREL', SH: 'SSCC & Head-Office Employees' };
function tgrp(prog) { return prog === 'CAP' ? 'CAP' : 'SH'; }
function typesFor(prog) { return (S.typesAll || []).filter(function (t) { return t.active && (t.grp || 'CAP') === tgrp(prog); }).map(function (t) { return t.name; }); }
var GROUPS = ['NORTH', 'SOUTH', 'VISMIN'], STATUSES = ['Draft', 'Submitted', 'Returned', 'Validated', 'Rejected', 'Endorsed'], OUTCOMES = ['With Add-back', 'No Add-back', 'Complete Payment'];
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], DAYL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var ERR = {
  DEADLINE_PASSED: 'The deadline for this cut-off has passed. Ask the Payroll team if it can be extended.',
  EMPLOYEE_NOT_IN_STATION: 'Pick the employee from your station’s list.', LOCKED: 'This concern can no longer be changed.',
  FUTURE_DATE: 'One of the dates has not happened yet.', DATES_IN_TWO_CUTOFFS: 'The dates are in two different cut-offs.',
  NO_STATION: 'Pick the station.', NO_DATES: 'Add at least one date.', BAD_STATUS: 'That change is not allowed.', NOT_ALLOWED: 'You are not allowed to do that.',
  INVITE_INVALID: 'The email or invite code is not right, or the code was already used.', 'Database error saving new user': 'The email or invite code is not right, or the code was already used.',
  'Invalid login credentials': 'Wrong email/username or password.', SHORT_PASSWORD: 'The password needs at least 8 characters.',
  ALREADY_DONE: 'This concern is already done (HR result is in), so it cannot be re-raised.', NOT_EDITABLE: 'This concern can no longer be edited. Re-raise it instead.',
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
function semi() { return [Math.max(1, Math.min(28, +S.set.semi_a || 7)), Math.max(2, Math.min(28, +S.set.semi_b || 22))]; }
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
  var r = await Promise.all([sb.from('settings').select('k,v'), sb.from('deadlines').select('prog,cutoff,deadline'), sb.from('concern_types').select('name,sort,active,grp').order('sort'), fetchAll(function () { return sb.from('stations').select('*').order('no'); })]);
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
var PAGES = {}, ADMIN_PAGES = ['validate', 'endorse', 'batches', 'batch', 'all', 'users', 'stations', 'employees', 'settings', 'deadlines', 'attupload', 'setup'], STATION_PAGES = ['roster', 'att'];
var routing = false;
async function route() {
  if (routing) return; routing = true;
  try {
    var r = parseHash(); S.route = r.page; S.q = r.q;
    if (!S.me) { if (r.page !== 'signup') r.page = 'login'; return await (PAGES[r.page])(); }
    if (S.me.must_change && r.page !== 'password') return go('password');
    if (S.me.role === 'admin' && !S.stations.length && r.page !== 'setup' && r.page !== 'password') return go('setup');
    if (ADMIN_PAGES.indexOf(r.page) >= 0 && S.me.role !== 'admin') return go('home');
    if (STATION_PAGES.indexOf(r.page) >= 0 && S.me.role !== 'station') return go('home');
    if (S.me.role === 'ho') { S.seg = 'HO'; S.prog = 'HO'; if (r.page === 'choose' || r.page === 'home') return go('raise'); }
    else if (S.me.role === 'station') { S.seg = 'SC'; if (!S.prog && ['choose', 'password'].indexOf(r.page) < 0) return go('choose'); }
    else { S.seg = null; S.prog = null; if (r.page === 'choose') return go('home'); }
    if (!PAGES[r.page]) return go('home');
    window.scrollTo(0, 0); document.body.classList.remove('drawer');
    await PAGES[r.page]();
  } catch (er) { console.error(er); toast(e(errText(er)), true); } finally { routing = false; }
}
window.addEventListener('hashchange', route);

/* ---------- layout ---------- */
function navItems() {
  if (S.me.role === 'admin') return [['home', '▦', 'Dashboard'], ['validate', '☰', 'Payroll Concerns'], ['deadlines', '⏱', 'Cut-offs & Deadlines'], ['employees', '👥', 'Active List of Employees'], ['attupload', '🗓', 'HR Attendance Summary'], ['users', '👤', 'Users'], ['stations', '⛽', 'Stations'], ['settings', '⚙', 'Settings']];
  if (S.me.role === 'ho') return [['raise', '+', 'Raise a Concern'], ['mine', '☰', 'My Concerns']];
  return [['home', '⌂', 'Station Overview'], ['roster', '👥', 'Active List of Employees']].concat(S.prog === 'CAP' ? [['att', '🗓', 'HR Attendance Processed']] : []).concat([['raise', '+', 'Raise a Concern'], ['mine', '☰', 'My Concerns']]);
}
function tabsFor() {
  if (S.me.role === 'admin') return [['home', '▦', 'Dashboard'], ['validate', '☰', 'Concerns'], ['deadlines', '⏱', 'Deadlines'], ['menu', '≡', 'Menu']];
  if (S.me.role === 'ho') return [['raise', '+', 'Raise'], ['mine', '☰', 'My Concerns'], ['menu', '≡', 'Menu']];
  return [['home', '⌂', 'Overview'], ['raise', '+', 'Raise'], ['mine', '☰', 'My Concerns'], ['menu', '≡', 'Menu']];
}
var NAV_ALIAS = { endorse: 'validate', batches: 'validate', batch: 'validate', all: 'validate' };
function navOn(k) { var p = NAV_ALIAS[S.route] || S.route; return p === k; }
async function badgeCounts() {
  var c = {};
  try {
    if (S.me.role === 'admin') c.validate = (await sb.from('concerns').select('id', { count: 'exact', head: true }).eq('status', 'Submitted')).count || 0;
    else if (S.prog) c.mine = (await ownerFilter(sb.from('concerns').select('id', { count: 'exact', head: true }).eq('prog', S.prog).in('status', ['Draft', 'Returned']))).count || 0;
  } catch (er) {}
  return c;
}
async function page(title, kicker, html) {
  var counts = await badgeCounts(), p = S.route, root = $('#root');
  document.body.className = ''; document.title = title + ' · K-Pay';
  var fl = (S.flash || []).map(function (f) { return '<div class="alert ' + f[0] + '">' + f[1] + '</div>'; }).join(''); S.flash = [];
  root.innerHTML = '<div class="shell"><aside class="side" id="side"><a class="brand" href="#/home"><img src="psMark.png" alt=""><div><b>K-Pay</b><span>KAAGAPAY SA PAYROLL</span></div></a>' +
    (S.me.role === 'station' && S.prog ? '<a class="segchip" href="#/choose"><small>' + e((S.stById[S.me.station_id] || {}).name || 'Station') + '</small><b>' + e(PROGS[S.prog]) + '</b><span>Switch ⇄</span></a>' : S.me.role === 'ho' ? '<div class="segchip"><small>Working on</small><b>Head-Office Employees</b></div>' : '') +
    '<nav>' + navItems().map(function (n) { return '<a href="#/' + n[0] + '" class="' + (navOn(n[0]) ? 'on' : '') + '"><i>' + n[1] + '</i>' + e(n[2]) + (counts[n[0]] ? '<em>' + counts[n[0]] + '</em>' : '') + '</a>'; }).join('') + '</nav>' +
    '<div class="grow"></div><div class="who"><b>' + e(S.me.name || userLabel(S.me.email)) + '</b><span>' + e(userLabel(S.me.email)) + ' · ' + e(S.me.role === 'admin' ? 'Payroll team' : S.me.role === 'ho' ? 'Head Office' : 'Station') + '</span>' +
    '<div class="row"><a class="btn sm ghost" href="#/password">Password</a><button class="btn sm ghost" id="logout" type="button">Log out</button></div></div></aside>' +
    '<div class="backdrop" id="backdrop"></div><div class="main"><header class="mtop"><button class="ib" id="menu" type="button" aria-label="Menu">☰</button><img src="psMark.png" alt=""><div class="mt-t"><b>' + e(title) + '</b><span>' + e(S.prog ? (S.me.role === 'station' ? PROGS[S.prog] + ' · ' + ((S.stById[S.me.station_id] || {}).name || '') : 'Head-Office Employees') : 'K-Pay') + '</span></div></header>' +
    '<header class="phead"><div>' + (kicker ? '<div class="kick">' + e(kicker) + '</div>' : '') + '<h1>' + e(title) + '</h1></div></header>' +
    '<div class="page" id="pg">' + fl + html + '</div><footer class="foot">K-Pay · Kaagapay sa Payroll · Payroll Concerns and Resolution Portal</footer></div></div>' +
    '<nav class="tabs">' + tabsFor().map(function (t) { return t[0] === 'menu' ? '<button type="button" class="tab" id="tabmenu"><i>' + t[1] + '</i><span>' + t[2] + '</span></button>' : '<a class="tab ' + (navOn(t[0]) ? 'on' : '') + '" href="#/' + t[0] + '"><i>' + t[1] + '</i><span>' + e(t[2]) + '</span>' + (counts[t[0]] ? '<em>' + counts[t[0]] + '</em>' : '') + '</a>'; }).join('') + '</nav>';
  function drawer(o) { document.body.classList.toggle('drawer', o); }
  ['#menu', '#tabmenu'].forEach(function (s) { var b = $(s); if (b) b.onclick = function () { drawer(!document.body.classList.contains('drawer')); }; });
  $('#backdrop').onclick = function () { drawer(false); };
  $$('.side nav a').forEach(function (a) { a.addEventListener('click', function () { drawer(false); }); });
  $('#logout').onclick = async function () { await sb.auth.signOut(); S.me = null; S.seg = null; S.prog = null; try { sessionStorage.removeItem('pc_prog'); } catch (x) {} go('login'); };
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
function rrbadge(c) { return c.reraise_count ? ' <span class="badge rr" title="Re-raised by the ' + (c.seg === 'HO' ? 'user' : 'station') + '">↻ Re-raised' + (c.reraise_count > 1 ? ' ×' + c.reraise_count : '') + '</span>' : ''; }
function isDone(c) { return c.status === 'Endorsed' && !!c.outcome; }
function canEdit(c) { return ['Draft', 'Submitted', 'Returned'].indexOf(c.status) >= 0; }
function itemsOf(c) { var it = Array.isArray(c.items) && c.items.length ? c.items : String(c.dates || '').split(',').filter(Boolean).map(function (d, i) { return { d: d, desc: i ? '' : c.details }; }); return it; }
function concernTable(rows, o) {
  o = o || {};
  if (!rows.length) return '<div class="empty">' + e(o.empty || 'Nothing here yet.') + '</div>';
  var h = '<div class="tw"><table class="t clist"><thead><tr>' + (o.check ? '<th class="c"><input type="checkbox" data-all aria-label="Select all"></th>' : '') +
    '<th>Ref</th><th>Employee</th><th>' + (S.prog === 'HO' ? 'Department' : S.prog ? 'Station' : 'Station / Department') + '</th><th>Date(s)</th><th>Cut-off</th><th>Concern</th><th>Status</th></tr></thead><tbody>';
  rows.forEach(function (c) {
    var type = c.final_type || c.type;
    h += '<tr class="rowlink" data-href="#/view?id=' + c.id + '">' + (o.check ? '<td class="c c-ck" data-stop><input type="checkbox" name="ids" value="' + c.id + '"></td>' : '') +
      '<td class="nowrap c-ref"><a href="#/view?id=' + c.id + '"><b>' + ref(c.id) + '</b></a> ' + (S.prog ? '' : pbadge(c.prog)) + rrbadge(c) + '</td>' +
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
    '<h1 class="lg-name">K-Pay</h1><div class="lg-tag">Kaagapay sa Payroll</div><div class="lg-sub">Payroll Concerns and Resolution Portal</div>' +
    '</div></section><section class="lg-form">' + inner + '</section>';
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
  S.prog = null; try { if (!fresh && S.me.role === 'station') S.prog = sessionStorage.getItem('pc_prog'); } catch (x) {}
  if (S.prog !== 'CAP' && S.prog !== 'SSCC') S.prog = null;
  if (S.me.role === 'ho') { S.seg = 'HO'; S.prog = 'HO'; }
  if (fresh) go(S.me.role === 'admin' ? 'home' : S.me.role === 'ho' ? 'raise' : 'choose'); else route();
}
PAGES.password = async function () {
  var pg = await page('Change password', S.me.must_change ? 'Your password was reset' : 'Account',
    '<div class="card narrow">' + (S.me.must_change ? '<div class="alert warn">The Payroll team gave you a temporary password. Please set your own now.</div>' : '') +
    '<form class="form" id="pf"><label>New password (8+ characters)<input class="inp" type="password" name="n1" minlength="8" autocomplete="new-password" required></label><label>Type it again<input class="inp" type="password" name="n2" minlength="8" autocomplete="new-password" required></label><button class="btn red">Save password</button></form></div>');
  $('#pf', pg).onsubmit = async function (ev) {
    ev.preventDefault(); var f = ev.target; if (f.n1.value !== f.n2.value) return toast('The two passwords do not match.', true);
    await run('Saving…', async function () { must(await sb.auth.updateUser({ password: f.n1.value })); await sb.rpc('clear_must_change'); S.me.must_change = false; });
    flash('Password changed.'); go(S.me.role === 'station' && !S.prog ? 'choose' : 'home');
  };
};

/* ================= Choose (stations only): SSCC or CAPAREL ================= */
PAGES.choose = async function () {
  if (S.me.role !== 'station') return go('home');
  if (S.q.p === 'CAP' || S.q.p === 'SSCC') { S.prog = S.q.p; S.seg = 'SC'; try { sessionStorage.setItem('pc_prog', S.prog); } catch (x) {} return go('home'); }
  var st = S.stById[S.me.station_id] || {}, cnt = {};
  for (var i = 0; i < 2; i++) { var pg0 = ['CAP', 'SSCC'][i]; cnt[pg0] = (await ownerFilter(sb.from('concerns').select('id', { count: 'exact', head: true }).eq('prog', pg0).not('status', 'in', '(Endorsed,Rejected)'))).count || 0; }
  function due(pg) { var op = openPeriods(pg, 3), x = op.length ? op[op.length - 1] : null; return x ? '<i>⏱ ' + e(plabel(x[0], x[1])) + ' · ' + e(dueText(deadline(pg, x[0]))) + '</i>' : '<i>No cut-off open right now</i>'; }
  await page('Choose the employee group', 'Hello, ' + (st.name || S.me.name || ''),
    '<p class="lead">Which payroll concerns are you working on? You can switch anytime from the menu.</p><div class="choose">' +
    '<a class="ch-card cap" href="#/choose?p=CAP"><div class="ch-top"><div class="ch-ic">⛽</div><div><div class="ch-k">' + e(st.name || 'STATION') + '</div><h2>CAPAREL</h2></div></div>' +
    '<div class="ch-progs"><div class="cp p-cap"><b>CAPAREL</b><span>Cashiers, pump attendants, relievers</span><em>Weekly cut-off · Sunday – Saturday</em>' + due('CAP') + '</div></div>' +
    '<div class="ch-f"><span><b>' + cnt.CAP + '</b> open concern(s)</span><b>Continue →</b></div></a>' +
    '<a class="ch-card sscc" href="#/choose?p=SSCC"><div class="ch-top"><div class="ch-ic">🧾</div><div><div class="ch-k">' + e(st.name || 'STATION') + '</div><h2>SSCC</h2></div></div>' +
    '<div class="ch-progs"><div class="cp p-sscc"><b>SSCC</b><span>Station supervisors &amp; cashier controllers</span><em>Cut-off ' + e(semiText()) + '</em>' + due('SSCC') + '</div></div>' +
    '<div class="ch-f"><span><b>' + cnt.SSCC + '</b> open concern(s)</span><b>Continue →</b></div></a></div>');
};

/* ================= First-time setup (admin): load stations, employees, kinds of concern, invites ================= */
PAGES.setup = async function () {
  var n = S.stations.length;
  var pg = await page('Set up the portal', 'First time',
    '<div class="card"><h3>Load the starting data</h3><p class="muted">This adds the <b>122 stations</b>, the <b>active employee list (as of Nov 3)</b>, then you make each station\u2019s login in Users. Do it once.</p>' +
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
      busy(false); await loadBasics(); flash('✓ Starting data loaded. Next: make the station logins below — type each station’s email (or username) and password, or paste them all from Excel.'); go('users');
    } catch (er) { busy(false); toast(e(errText(er)), true); }
  };
};

/* ================= Home ================= */
var LISTCOLS = 'id,seg,prog,user_id,station_id,department,emp_id,emp_name,position,company,concern_date,dates,items,cutoff,cutoff_end,type,final_type,details,status,outcome,amount,hr_remarks,submitted_at,reviewed_at,created_at,updated_at,batch_id,reraise_count,reraised_at,admin_note';
async function myConcerns(extra) { return fetchAll(function () { var q = ownerFilter(sb.from('concerns').select(LISTCOLS)); if (S.prog) q = q.eq('prog', S.prog); return extra ? extra(q) : q.order('id', { ascending: false }); }); }
PAGES.home = async function () { return S.me.role === 'admin' ? adminHome() : S.me.role === 'ho' ? go('raise') : stationHome(); };

function attFlags(r) {
  var f = [], rest = /rest day/i.test(r.shift) || /rest day/i.test(r.tags);
  if (!r.card_in && !r.card_out) { if (!rest) f.push(['f-absent', 'No logs']); } else if (!r.card_in || !r.card_out) f.push(['f-absent', !r.card_in ? 'No time in' : 'No time out']);
  if (+r.absent > 0) f.push(['f-absent', 'Absent']); if (+r.halfday > 0) f.push(['f-late', 'Halfday']);
  if (+r.late > 0) f.push(['f-late', 'Late ' + (+(+r.late).toFixed(2)) + 'h']); if (+r.ut > 0) f.push(['f-late', 'Undertime ' + (+(+r.ut).toFixed(2)) + 'h']);
  if (r.paid && r.paid.toUpperCase() !== 'OK') f.push(['f-paid', 'Not paid: ' + r.paid]);
  return f;
}
function modal(title, inner) {   // small pop-up; returns the <dialog>
  var d = document.createElement('dialog'); d.className = 'kmodal';
  d.innerHTML = '<form method="dialog" class="km-x"><button aria-label="Close">×</button></form><h3>' + e(title) + '</h3>' + inner;
  document.body.appendChild(d); d.addEventListener('close', function () { d.remove(); }); d.showModal(); return d;
}
function reraise(c) {
  return new Promise(function (ok) {
    var d = modal('Re-raise ' + ref(c.id), '<p class="muted small">The Payroll team will see that this concern was raised again' + (['Returned', 'Rejected', 'Draft'].indexOf(c.status) >= 0 ? ', and it goes back to <b>To be validated</b>' : '') + '. Add a short note on what is still not paid.</p>' +
      '<form class="form" id="rrf"><label>Note<textarea class="inp" name="note" rows="3" placeholder="e.g. Still not paid in the Nov 15 payroll. Please check again." required></textarea></label><div class="btnrow"><button class="btn red">↻ Re-raise</button><button class="btn ghost" type="button" value="x" id="rrc">Cancel</button></div></form>');
    $('#rrc', d).onclick = function () { d.close(); ok(false); };
    $('#rrf', d).onsubmit = async function (ev) {
      ev.preventDefault(); var note = ev.target.note.value.trim(); if (note.length < 3) return toast('Write a short note.', true);
      try { await run('Re-raising…', async function () { must(await sb.rpc('reraise_concern', { p_id: c.id, p_note: note })); }); d.close(); toast('✓ ' + ref(c.id) + ' re-raised. The Payroll team will see it.'); ok(true); } catch (er) {}
    };
  });
}

/* ----- Station Overview ----- */
async function stationHome() {
  var pg0 = S.prog, st = S.stById[S.me.station_id] || {}, rows = await myConcerns();
  var nc = must(await sb.from('no_concern').select('*').eq('owner', ownerKey()).eq('prog', pg0)) || [];
  var nEmp = (await sb.from('employees').select('emp_id', { count: 'exact', head: true }).eq('station_id', S.me.station_id).eq('seg', pg0 === 'CAP' ? 'CAPAREL' : 'SSCC')).count || 0;
  var lastWk = pg0 === 'CAP' ? (must(await sb.from('att_weeks').select('week,week_end').eq('published', true).order('week', { ascending: false }).limit(1)) || [])[0] : null;
  var cnt = {}; rows.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var open = rows.filter(function (c) { return !isDone(c) && c.status !== 'Rejected'; }).length, ret = rows.filter(function (c) { return c.status === 'Returned'; });
  var h = ret.length ? '<div class="alert warn row-al"><span><b>' + ret.length + ' concern(s) were returned to you.</b> Read the Payroll team’s note, edit and submit again.</span><a class="btn sm" href="#/mine?status=Returned">Fix now →</a></div>' : '';
  var ops = openPeriods(pg0, 4);
  h += '<section class="ov-hero p-' + pg0.toLowerCase() + '"><div><div class="kick">' + e(st.name || '') + ' · ' + e(st.grp || '') + '</div><h2>' + e(PROGS[pg0]) + '</h2><p>' + e(progDesc(pg0)) + '</p></div><div class="ov-cuts">';
  if (!ops.length) { var nx = pshift(pg0, period(pg0, today())[0], 1); h += '<div class="ov-cut closed"><small>NO CUT-OFF OPEN</small><b>Next: ' + e(plabel(nx[0], nx[1], true)) + '</b><span>The Payroll team sets the deadlines.</span></div>'; }
  ops.forEach(function (pp) {
    var mine = rows.filter(function (c) { return c.cutoff === pp[0]; }).length, dec = nc.filter(function (x) { return x.cutoff === pp[0]; })[0], dl = deadline(pg0, pp[0]), soon = dl && dl.getTime() - Date.now() < 86400e3;
    h += '<div class="ov-cut ' + (soon ? 'soon' : '') + '"><small>CUT-OFF</small><b>' + e(plabel(pp[0], pp[1], true)) + '</b><span class="due">⏱ ' + e(dueText(dl)) + '</span>' +
      (dec ? '<span class="decl">✓ No concern this cut-off · <button class="linkbtn" data-undo-nc="' + pp[0] + '">Undo</button></span>' : mine ? '<span class="okline">✓ ' + mine + ' concern(s) raised</span>' : '<button class="btn sm ghost light" data-nc="' + pp[0] + '">No concern this cut-off</button>') + '</div>';
  });
  h += '</div></section><div class="mods">' +
    '<a class="mod m-emp" href="#/roster"><i>👥</i><b>Active List of Employees</b><span>' + nEmp + ' ' + e(PROGS[pg0]) + ' employee(s) of your station</span></a>' +
    (pg0 === 'CAP' ? '<a class="mod m-att" href="#/att"><i>🗓</i><b>HR Attendance Processed</b><span>' + (lastWk ? 'Latest: ' + e(plabel(lastWk.week, lastWk.week_end, true)) : 'Not uploaded yet') + '</span></a>' : '') +
    '<a class="mod m-raise" href="#/raise"><i>＋</i><b>Raise a Concern</b><span>Pick the employee, add the dates and describe the concern</span></a>' +
    '<a class="mod m-mine" href="#/mine"><i>☰</i><b>My Concerns</b><span>' + open + ' open · ' + (cnt.Endorsed || 0) + ' endorsed to HR</span></a></div>' +
    '<div class="kpis k5">' + kpi('To be validated', cnt.Submitted || 0, 'k-sub', '#/mine?status=Submitted') + kpi('Returned · fix', cnt.Returned || 0, 'k-ret', '#/mine?status=Returned') +
    kpi('Validated', cnt.Validated || 0, 'k-val', '#/mine?status=Validated') + kpi('Endorsed to HR', cnt.Endorsed || 0, 'k-end', '#/mine?status=Endorsed') + kpi('Done · HR result', rows.filter(isDone).length, 'k-don', '#/mine?status=Done') + '</div>' +
    '<div class="card"><div class="ch"><h3>Latest concerns</h3><a class="btn sm ghost" href="#/mine">See all →</a></div>' + concernTable(rows.slice(0, 6), { empty: 'No concerns yet. Tap “Raise a Concern” to start.' }) + '</div>';
  var pgEl = await page('Station Overview', (st.name || '') + ' · ' + PROGS[pg0], h);
  $$('[data-nc]', pgEl).forEach(function (b) { b.onclick = async function () {
    if (!confirm('Tell the Payroll team there is no ' + PROGS[pg0] + ' concern for ' + plabelOf(pg0, b.dataset.nc) + '?')) return;
    await run('Saving…', async function () { must(await sb.from('no_concern').insert({ prog: pg0, cutoff: b.dataset.nc, owner: ownerKey(), user_id: S.me.id })); });
    flash('✓ Noted: no ' + e(PROGS[pg0]) + ' concern for ' + e(plabelOf(pg0, b.dataset.nc, true)) + '. Thank you!'); route(); }; });
  $$('[data-undo-nc]', pgEl).forEach(function (b) { b.onclick = async function () { await run('Saving…', async function () { must(await sb.from('no_concern').delete().eq('prog', pg0).eq('cutoff', b.dataset.undoNc).eq('owner', ownerKey())); }); route(); }; });
}

/* ----- Admin Dashboard ----- */
async function adminHome() {
  var rows = await fetchAll(function () { return sb.from('concerns').select('id,prog,seg,cutoff,status,station_id,user_id,updated_at,outcome,amount,reraise_count'); });
  var nc = await fetchAll(function () { return sb.from('no_concern').select('prog,cutoff,owner'); });
  var nho = (await sb.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'ho').eq('active', true)).count || 0;
  var nst = S.stations.filter(function (s) { return s.active; }).length;
  var cnt = {}; rows.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var ym = today().slice(0, 7), endM = rows.filter(function (c) { return c.status === 'Endorsed' && String(c.updated_at).slice(0, 7) === ym; });
  var rr = rows.filter(function (c) { return c.reraise_count && !isDone(c) && c.status !== 'Rejected'; }).length, waitHR = rows.filter(function (c) { return c.status === 'Endorsed' && !c.outcome; }).length;
  var addb = rows.filter(function (c) { return c.outcome === 'With Add-back' && String(c.updated_at).slice(0, 7) === ym; }).reduce(function (t, c) { return t + (+c.amount || 0); }, 0);
  var h = '<div class="kpis k5">' + kpi('To be validated', cnt.Submitted || 0, 'k-sub', '#/validate') + kpi('To be endorsed to HR', cnt.Validated || 0, 'k-val', '#/endorse') +
    kpi('Endorsed · waiting for HR', waitHR, 'k-end', '#/batches') + kpi('Re-raised · open', rr, 'k-ret', '#/all?rr=1') + kpi('Add-back this month', peso(addb), 'k-don', '#/batches') + '</div><div class="lanes three">';
  ALLPROGS.forEach(function (pg) {
    var cur = openPeriods(pg, 4), show = cur.length ? cur : [pshift(pg, period(pg, today())[0], -1)];
    h += '<section class="lane l-' + pg.toLowerCase() + '"><header class="lane-h"><div>' + pbadge(pg) + '<h2>' + e(pg === 'HO' ? 'Head-Office Employees' : PROGS[pg]) + '</h2><p>' + e(progDesc(pg)) + '</p></div><a class="btn sm ghost" href="#/deadlines?g=' + tgrp(pg) + '">Deadlines</a></header>';
    show.forEach(function (pp) {
      var dl = deadline(pg, pp[0]), open = isOpen(pg, pp[0]), inCut = rows.filter(function (c) { return c.prog === pg && c.cutoff === pp[0] && c.status !== 'Draft'; });
      var tov = inCut.filter(function (c) { return c.status === 'Submitted'; }).length, who = {};
      inCut.forEach(function (c) { who[pg === 'HO' ? 'U' + c.user_id : 'S' + c.station_id] = 1; });
      nc.forEach(function (x) { if (x.prog === pg && x.cutoff === pp[0]) who[x.owner] = 1; });
      var resp = Object.keys(who).length, tot = Math.max(pg === 'HO' ? nho : nst, 1), pct = Math.min(100, Math.round(resp / tot * 100));
      h += '<div class="cut ' + (open ? 'open' : 'closed') + '"><div class="cut-h"><div><small>' + (open ? 'OPEN FOR CONCERNS' : 'CLOSED') + '</small><b>' + e(plabel(pp[0], pp[1], true)) + '</b></div><span class="due ' + (open ? '' : 'over') + '">⏱ ' + e(dueText(dl)) + '</span></div>' +
        '<div class="cut-m"><div><b>' + inCut.length + '</b><span>raised</span></div><div><b class="' + (tov ? 'hot' : '') + '">' + tov + '</b><span>to validate</span></div><div><b>' + resp + '/' + tot + '</b><span>' + (pg === 'HO' ? 'HO users' : 'stations') + ' replied</span></div></div>' +
        '<div class="prog"><i style="width:' + pct + '%"></i></div><div class="row"><a class="btn sm" href="#/validate' + qs({ prog: pg, cut: pp[0] }) + '">Validate →</a><a class="btn sm ghost" href="#/deadlines' + qs({ g: tgrp(pg), cut: pp[0] }) + '">Who hasn’t replied</a></div></div>';
    });
    h += '</section>';
  });
  h += '</div>';
  var g = {}; rows.filter(function (c) { return c.seg === 'SC' && (c.status === 'Submitted' || c.status === 'Validated'); }).forEach(function (c) { var k = (S.stById[c.station_id] || {}).grp || ''; g[k] = g[k] || { n: 0, s: 0 }; g[k].n++; if (c.status === 'Submitted') g[k].s++; });
  h += '<div class="card"><h3>Stations waiting in Validate and Endorse, by group</h3><div class="groups three">' + GROUPS.map(function (k) { var r = g[k] || { n: 0, s: 0 }; return '<a class="gbox g-' + k.toLowerCase() + '" href="#/validate?grp=' + k + '"><b>' + k + '</b><strong>' + r.n + '</strong><span>' + r.s + ' to validate · ' + (r.n - r.s) + ' to endorse</span></a>'; }).join('') + '</div></div>';
  var latest = must(await sb.from('concerns').select(LISTCOLS).neq('status', 'Draft').order('submitted_at', { ascending: false, nullsFirst: false }).limit(8));
  h += '<div class="card"><div class="ch"><h3>Latest raised</h3><a class="btn sm ghost" href="#/all">See all →</a></div>' + concernTable(latest, { empty: 'Nothing raised yet.' }) + '</div>';
  await page('Dashboard', 'Payroll team · CAPAREL · SSCC · Head Office', h);
}

/* ================= My Concerns (station / Head Office) ================= */
var MYTABS = [['', 'All'], ['Submitted', 'To be validated'], ['Returned', 'Returned'], ['Validated', 'Validated'], ['Endorsed', 'Endorsed to HR'], ['Done', 'Done · HR result'], ['Rejected', 'Rejected']];
function inTab(c, t) { if (!t) return true; if (t === 'Done') return isDone(c); if (t === 'Endorsed') return c.status === 'Endorsed' && !c.outcome; return c.status === t; }
PAGES.mine = async function () {
  var q = S.q, tab = MYTABS.some(function (t) { return t[0] === q.status; }) ? q.status : '', text = (q.q || '').toLowerCase();
  var base = await myConcerns(), cnt = {}; MYTABS.forEach(function (t) { cnt[t[0]] = base.filter(function (c) { return inTab(c, t[0]); }).length; });
  var rows = base.filter(function (c) { if (!inTab(c, tab)) return false; if (text && [c.emp_name, c.emp_id, c.details, ref(c.id), c.type, c.department].join(' ').toLowerCase().indexOf(text) < 0) return false; return true; });
  var h = '<p class="muted">Every payroll concern you raised and where it is now. Not yet done? You can <b>edit</b> it (until it is validated) or <b>re-raise</b> it. Every edit is kept in the concern’s history.</p>' +
    '<div class="segtabs">' + MYTABS.map(function (t) { return '<a href="#/mine' + qs({ status: t[0], q: q.q }) + '" class="' + (tab === t[0] ? 'on' : '') + '">' + e(t[1]) + ' <small>' + cnt[t[0]] + '</small></a>'; }).join('') + '</div>' +
    '<form class="filters" id="ff"><input class="inp" type="search" name="q" value="' + e(q.q || '') + '" placeholder="Search name, ID, PC number, description…"><button class="btn">Search</button><a class="btn red" href="#/raise">+ Raise a Concern</a></form>';
  if (!rows.length) h += '<div class="empty">' + (base.length ? 'No concern matches.' : 'No concerns yet. Tap “+ Raise a Concern”.') + '</div>';
  else h += '<div class="card flush"><div class="tw"><table class="t clist mine"><thead><tr><th>Ref</th><th>Employee</th><th>Date(s) &amp; description</th><th>Kind of concern</th><th>Cut-off</th><th>Status</th><th></th></tr></thead><tbody>' +
    rows.map(function (c) {
      var it = itemsOf(c);
      return '<tr><td class="nowrap"><a href="#/view?id=' + c.id + '"><b>' + ref(c.id) + '</b></a>' + rrbadge(c) + '</td><td><b>' + e(c.emp_name) + '</b><small>' + e([c.emp_id, c.department || c.position].filter(Boolean).join(' · ')) + '</small></td>' +
        '<td><ul class="dlist">' + it.slice(0, 4).map(function (x) { return '<li><b>' + e(md(x.d)) + '</b> ' + e(String(x.desc || '').slice(0, 70)) + '</li>'; }).join('') + (it.length > 4 ? '<li class="muted">+' + (it.length - 4) + ' more</li>' : '') + '</ul></td>' +
        '<td>' + e(c.final_type || c.type) + '</td><td class="nowrap">' + e(cperiod(c)) + '</td><td class="nowrap">' + badge(c.status) + (c.outcome ? '<br>' + obadge(c.outcome) + (c.outcome === 'With Add-back' && c.amount !== null ? ' <b>' + peso(c.amount) + '</b>' : '') : '') + '</td>' +
        '<td class="nowrap acts"><a class="btn sm ghost" href="#/view?id=' + c.id + '">View</a>' + (canEdit(c) ? ' <a class="btn sm" href="#/raise?id=' + c.id + '">✎ Edit</a>' : '') + (!isDone(c) ? ' <button class="btn sm amber" type="button" data-rr="' + c.id + '">↻ Re-raise</button>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></div></div><p class="muted small">' + rows.length + ' shown.</p>';
  var pgEl = await page('My Concerns', S.me.role === 'ho' ? 'Head-Office Employees' : ((S.stById[S.me.station_id] || {}).name || '') + ' · ' + PROGS[S.prog], h);
  $('#ff', pgEl).onsubmit = function (ev) { ev.preventDefault(); go('mine', { status: tab, q: ev.target.q.value }); };
  $$('[data-rr]', pgEl).forEach(function (b) { b.onclick = async function () { var c = base.filter(function (x) { return x.id === +b.dataset.rr; })[0]; if (await reraise(c)) route(); }; });
};

/* ================= All concerns (Payroll team) ================= */
PAGES.all = async function () {
  var q = S.q, status = STATUSES.indexOf(q.status) >= 0 ? q.status : '', prog = ALLPROGS.indexOf(q.prog) >= 0 ? q.prog : '', grp = q.grp || '', text = (q.q || '').toLowerCase(), rr = q.rr === '1';
  var base = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).neq('status', 'Draft').order('cutoff', { ascending: false }).order('id', { ascending: false }); });
  var inProg = base.filter(function (c) { return (!prog || c.prog === prog) && (!rr || (c.reraise_count && !isDone(c))); }), cnt = {}; inProg.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var rows = inProg.filter(function (c) {
    if (status && c.status !== status) return false; if (grp && grpOf(c) !== grp) return false;
    if (text && [c.emp_name, c.emp_id, c.details, place(c), ref(c.id), c.type].join(' ').toLowerCase().indexOf(text) < 0) return false; return true;
  });
  var cur = { status: status, prog: prog, grp: grp, q: q.q || '', rr: rr ? 1 : '' };
  function link(k, v) { var o = Object.assign({}, cur); o[k] = v; return '#/all' + qs(o); }
  var h = concernsTabs('all') + '<div class="segtabs big"><a href="' + link('prog', '') + '" class="' + (!prog ? 'on' : '') + '">All groups</a>' + ALLPROGS.map(function (pg) { return '<a href="' + link('prog', pg) + '" class="' + (prog === pg ? 'on' : '') + '">' + e(PROGS[pg]) + '</a>'; }).join('') + '</div>' +
    '<div class="segtabs"><a href="' + link('status', '') + '" class="' + (!status ? 'on' : '') + '">All</a>' + STATUSES.filter(function (s) { return s !== 'Draft'; }).map(function (s) { return '<a href="' + link('status', s) + '" class="' + (status === s ? 'on' : '') + '">' + e(s === 'Endorsed' ? 'Endorsed to HR' : s) + ' <small>' + (cnt[s] || 0) + '</small></a>'; }).join('') + '<a href="' + link('rr', rr ? '' : 1) + '" class="' + (rr ? 'on' : '') + '">↻ Re-raised only</a></div>' +
    '<form class="filters" id="ff"><input class="inp" type="search" name="q" value="' + e(q.q || '') + '" placeholder="Search name, ID, PC number, station, department…"><select class="inp" name="grp"><option value="">All station groups</option>' + GROUPS.map(function (g) { return '<option' + (grp === g ? ' selected' : '') + '>' + g + '</option>'; }).join('') + '</select><button class="btn">Search</button></form>' +
    '<div class="card flush">' + concernTable(rows.slice(0, 1000), { empty: 'No concern matches.' }) + '</div><p class="muted small">' + rows.length + ' shown' + (rows.length > 1000 ? ' (first 1,000)' : '') + '.</p>';
  var pgEl = await page('Payroll Concerns', 'All concerns', h);
  $('#ff', pgEl).onsubmit = function (ev) { ev.preventDefault(); go('all', Object.assign({}, cur, { q: ev.target.q.value, grp: ev.target.grp.value })); };
  $('#ff select', pgEl).onchange = function () { $('#ff', pgEl).requestSubmit(); };
};
function concernsTabs(on) {
  return '<div class="ctabs"><a href="#/validate" class="' + (on === 'validate' ? 'on' : '') + '"><i>✓</i>To be Validated</a><a href="#/endorse" class="' + (on === 'endorse' ? 'on' : '') + '"><i>➜</i>To be Endorsed to HR</a><a href="#/batches" class="' + (on === 'batches' ? 'on' : '') + '"><i>▤</i>Endorsed · HR results</a><a href="#/all" class="' + (on === 'all' ? 'on' : '') + '"><i>☰</i>All</a></div>';
}
async function submitDrafts() {   // older drafts (from before v2) can still be sent
  var n = 0;
  await run('Submitting…', async function () { var dr = await myConcerns(function (q) { return q.eq('status', 'Draft'); }); for (var i = 0; i < dr.length; i++) { var r = await sb.from('concerns').update({ status: 'Submitted' }).eq('id', dr[i].id); if (!r.error) { await logAct(dr[i].id, 'Submitted'); n++; } } });
  if (n) flash('✓ ' + n + ' concern(s) submitted.');
}

/* ================= Station: Active List of Employees ================= */
PAGES.roster = async function () {
  var seg = S.prog === 'CAP' ? 'CAPAREL' : 'SSCC', st = S.stById[S.me.station_id] || {};
  var list = await fetchAll(function () { return sb.from('employees').select('emp_id,name,position,company,seg').eq('station_id', S.me.station_id).eq('seg', seg).order('name'); });
  var open = await myConcerns(function (q) { return q.not('status', 'in', '(Endorsed,Rejected)'); }), by = {}; open.forEach(function (c) { by[c.emp_id] = (by[c.emp_id] || 0) + 1; });
  var h = '<p class="muted">The ' + e(PROGS[S.prog]) + ' employees of <b>' + e(st.name || '') + '</b> from HR’s latest active list. Tap <b>Raise</b> to raise a concern for one of them.</p>' +
    '<div class="filters"><input class="inp" type="search" placeholder="Search name, ID or position…" data-filter="#rost"><span class="muted small">' + list.length + ' employee(s)</span></div>' +
    (list.length ? '<div class="card flush"><div class="tw"><table class="t" id="rost"><thead><tr><th>#</th><th>Employee ID</th><th>Name</th><th>Position</th><th>Company</th><th class="c">Open concerns</th><th></th></tr></thead><tbody>' +
      list.map(function (x, i) { return '<tr><td>' + (i + 1) + '</td><td class="mono">' + e(x.emp_id) + '</td><td><b>' + e(x.name) + '</b></td><td>' + e(x.position) + '</td><td>' + e(x.company) + '</td><td class="c">' + (by[x.emp_id] ? '<a href="#/mine?q=' + encodeURIComponent(x.emp_id) + '">' + by[x.emp_id] + '</a>' : '—') + '</td><td><a class="btn sm red" href="#/raise?emp=' + encodeURIComponent(x.emp_id) + '">+ Raise</a></td></tr>'; }).join('') + '</tbody></table></div></div>'
      : '<div class="empty">No ' + e(PROGS[S.prog]) + ' employee is listed for your station. Ask the Payroll team to update the active list.</div>');
  await page('Active List of Employees', (st.name || '') + ' · ' + PROGS[S.prog], h);
};

/* ================= Station: HR Attendance Processed (CAPAREL) ================= */
PAGES.att = async function () {
  if (S.prog !== 'CAP') return go('home');
  var weeks = must(await sb.from('att_weeks').select('week,week_end,file_name').eq('published', true).order('week', { ascending: false })) || [];
  var wk = weeks.filter(function (w) { return w.week === S.q.w; })[0] || weeks[0], st = S.stById[S.me.station_id] || {}, text = (S.q.q || '').toLowerCase();
  var rows = wk ? await fetchAll(function () { return sb.from('attendance').select('emp_id,name,position,d,shift,card_in,card_out,work,late,ot,nd,ut,present,absent,halfday,paid,tags').eq('station_id', S.me.station_id).eq('week', wk.week).order('name').order('d'); }) : [];
  if (text) rows = rows.filter(function (r) { return (r.name + ' ' + r.emp_id).toLowerCase().indexOf(text) >= 0; });
  var people = {}; rows.forEach(function (r) { (people[r.emp_id] = people[r.emp_id] || { name: r.name, pos: r.position, rows: [] }).rows.push(r); });
  var h = '<p class="muted">HR’s Attendance Processed for the CAPAREL of <b>' + e(st.name || '') + '</b>. Days that may need a concern are flagged. Tap <b>+ Raise</b> on a day to raise a concern with that date.</p>';
  if (!weeks.length) h += '<div class="empty">The Payroll team has not uploaded any HR Attendance Processed yet.</div>';
  else {
    h += '<form class="filters" id="af"><select class="inp" name="w">' + weeks.map(function (w) { return '<option value="' + w.week + '"' + (w.week === wk.week ? ' selected' : '') + '>Week ' + e(plabel(w.week, w.week_end, true)) + '</option>'; }).join('') + '</select><input class="inp" type="search" name="q" value="' + e(S.q.q || '') + '" placeholder="Search a CAPAREL by name or ID…"><button class="btn">Search</button></form>';
    var ks = Object.keys(people);
    if (!ks.length) h += '<div class="empty">' + (text ? 'No CAPAREL matches “' + e(S.q.q) + '” in this week.' : 'No attendance rows for your station in this week.') + '</div>';
    ks.forEach(function (k) {
      var P = people[k], tot = { work: 0, late: 0, ot: 0, ut: 0, absent: 0 }; P.rows.forEach(function (r) { for (var t in tot) tot[t] += +r[t] || 0; });
      h += '<div class="card flush attp"><div class="ch pad"><div><b>' + e(P.name) + '</b> <span class="muted small">' + e(k) + ' · ' + e(P.pos) + '</span></div><div class="row"><span class="muted small">Work ' + (Math.round(tot.work * 100) / 100) + 'h · Late ' + (Math.round(tot.late * 100) / 100) + 'h · OT ' + (Math.round(tot.ot * 100) / 100) + 'h · Absent ' + tot.absent + '</span><a class="btn sm" href="#/raise?emp=' + encodeURIComponent(k) + '">+ Raise</a></div></div><div class="tw"><table class="t as-t"><thead><tr><th>Date</th><th>Shift</th><th>Card in</th><th>Card out</th><th>Work</th><th>Late</th><th>OT</th><th>ND</th><th>UT</th><th>Paid</th><th>Check</th><th></th></tr></thead><tbody>' +
        P.rows.map(function (r) { var f = attFlags(r), x = D(r.d); return '<tr class="' + (f.length ? 'check' : '') + '"><td class="nowrap"><b>' + DAY[x.getDay()] + ', ' + e(md(r.d)) + '</b></td><td>' + e(r.shift) + '</td><td>' + e(String(r.card_in).slice(11)) + '</td><td>' + e(String(r.card_out).slice(11)) + '</td><td>' + (+r.work) + '</td><td>' + (+r.late) + '</td><td>' + (+r.ot) + '</td><td>' + (+r.nd) + '</td><td>' + (+r.ut) + '</td><td>' + e(r.paid) + '</td><td class="flags">' + (f.length ? f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') : '<span class="fl f-ok">OK</span>') + '</td><td>' + (r.d <= today() ? '<a class="btn sm ghost" href="#/raise?emp=' + encodeURIComponent(k) + '&dates=' + r.d + '">+ Raise</a>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    });
  }
  var pg = await page('HR Attendance Processed', (st.name || '') + ' · CAPAREL', h);
  var af = $('#af', pg); if (af) { af.onsubmit = function (ev) { ev.preventDefault(); go('att', { w: af.w.value, q: af.q.value }); }; af.w.onchange = function () { af.requestSubmit(); }; }
};

/* ================= Raise a Concern (and edit) ================= */
PAGES.raise = async function () {
  if (S.me.role === 'admin') return go('validate');
  var id = +S.q.id || 0, edit = null;
  if (id) {
    edit = must(await sb.from('concerns').select('*').eq('id', id).maybeSingle());
    if (!edit) { flash('Concern not found.', 'bad'); return go('mine'); }
    if (!canEdit(edit)) { flash(ERR.NOT_EDITABLE, 'bad'); return go('view', { id: id }); }
    if (edit.prog !== S.prog && S.me.role === 'station') { S.prog = edit.prog; try { sessionStorage.setItem('pc_prog', S.prog); } catch (x) {} }
  }
  var prog = edit ? edit.prog : S.prog, isSC = prog !== 'HO', types = typesFor(prog);
  if (edit && types.indexOf(edit.type) < 0) types = [edit.type].concat(types);
  var V = { department: edit ? edit.department : '', emp_id: edit ? edit.emp_id : (S.q.emp || ''), emp_name: edit ? edit.emp_name : '', position: edit ? edit.position : '', type: edit ? edit.type : '' };
  var ITEMS = edit ? itemsOf(edit).map(function (x) { return { d: x.d, desc: x.desc || '' }; }) : String(S.q.dates || '').split(',').filter(Boolean).map(function (d) { return { d: d, desc: '' }; });
  if (!ITEMS.length) ITEMS.push({ d: '', desc: '' });
  var depts = [];
  if (!isSC) { var dd = must(await sb.from('concerns').select('department').eq('seg', 'HO').neq('department', '').limit(1000)) || []; depts = Array.from(new Set(dd.map(function (x) { return x.department; }))).sort(); }
  var ol = openPeriods(prog), st = S.stById[S.me.station_id] || {};
  var h = (edit && edit.status === 'Returned' ? '<div class="alert warn"><b>Returned by the Payroll team:</b> ' + e(edit.admin_note || '') + '</div>' : '') +
    (edit ? '<div class="alert info">You are editing <b>' + ref(edit.id) + '</b>. What you change is saved in its history so the Payroll team can see the before and after.</div>' : '') +
    '<div id="rerr"></div><form class="raise" id="raise">' +
    '<div class="card"><div class="step-h"><span>1</span><div><h3>' + (isSC ? PROGS[prog] + ' employee' : 'Department and employee') + '</h3>' + (isSC ? '<p class="muted small">' + e(st.name || '') + '</p>' : '') + '</div></div><div class="fgrid">';
  if (isSC) h += '<label class="span2">Employee<select class="inp" name="emp_id" id="emp_sel" required><option value="">Loading your station’s employees…</option></select><small class="hint" id="emp_hint"></small></label>';
  else h += '<label class="span2">Department<input class="inp" name="department" list="depts" value="' + e(V.department) + '" placeholder="e.g. Accounting, HR, Operations" required></label><datalist id="depts">' + depts.map(function (d) { return '<option value="' + e(d) + '">'; }).join('') + '</datalist>' +
    '<label class="span2">Employee full name<input class="inp" name="emp_name" value="' + e(V.emp_name) + '" placeholder="Last name, First name Middle name" required></label>' +
    '<label>Employee ID<input class="inp" name="emp_id" value="' + e(V.emp_id) + '" inputmode="numeric" placeholder="e.g. 2026001234"></label><label>Position<input class="inp" name="position" value="' + e(V.position) + '" placeholder="e.g. Accounting Staff"></label>';
  h += '</div></div>' +
    '<div class="card"><div class="step-h"><span>2</span><div><h3>Kind of concern</h3></div></div><select class="inp" name="type" id="type" required><option value="">Pick the tagging…</option>' + types.map(function (t, i) { return '<option value="' + e(t) + '"' + (V.type === t ? ' selected' : '') + '>' + (i + 1) + '. ' + e(t) + '</option>'; }).join('') + '</select><small class="hint" id="type_hint"></small></div>' +
    '<div class="card"><div class="step-h"><span>3</span><div><h3>Date and Description of Concern</h3><p class="muted small">One line per date. Add as many dates as needed — dates from an earlier cut-off are allowed.</p></div></div>' +
    '<div class="drows" id="drows"></div><div class="row"><button type="button" class="btn" id="addrow">+ Add date</button><span class="muted small" id="cutinfo"></span></div></div>' +
    (prog === 'CAP' ? '<div class="card attsum hidden" id="attpanel"></div>' : '') +
    '<div class="actbar"><a class="btn ghost" href="' + (edit ? '#/view?id=' + edit.id : '#/mine') + '">Cancel</a><button class="btn red big" type="submit">' + (edit ? (edit.status === 'Returned' ? 'Save & submit again →' : 'Save changes') : 'Submit concern →') + '</button></div></form>';
  var pg = await page(edit ? 'Edit ' + ref(edit.id) : 'Raise a Concern', isSC ? (st.name || '') + ' · ' + PROGS[prog] : 'Head-Office Employees', h);
  var form = $('#raise', pg), sel = $('#emp_sel', pg), panel = $('#attpanel', pg), box = $('#drows', pg), list = [], ATT = null, browse = '';

  // ----- date + description rows
  function sync() { $$('.drow', box).forEach(function (r, i) { ITEMS[i] = { d: $('input[type=date]', r).value, desc: $('textarea', r).value }; }); }
  function dates() { return ITEMS.map(function (x) { return x.d; }).filter(Boolean).sort(); }
  function drawRows(focus) {
    box.innerHTML = ITEMS.map(function (x, i) {
      var dd = x.d ? D(x.d) : null;
      return '<div class="drow"><div class="dr-n">' + (i + 1) + '</div><label class="dr-d">Date<input class="inp" type="date" max="' + today() + '" value="' + e(x.d) + '" required><small>' + (dd ? DAYL[dd.getDay()] + (prog === 'CAP' ? ' · week ' + e(plabelOf('CAP', period('CAP', x.d)[0])) : '') : '&nbsp;') + '</small></label>' +
        '<label class="dr-t">Description of Concern<textarea class="inp" rows="2" placeholder="' + e(descHint()) + '" required>' + e(x.desc) + '</textarea></label>' +
        '<button type="button" class="dr-x" data-rm="' + i + '" title="Remove this date" aria-label="Remove this date"' + (ITEMS.length < 2 ? ' disabled' : '') + '>×</button></div>';
    }).join('');
    if (focus !== undefined) { var t = $$('.drow', box)[focus]; if (t) $(focus === 'd' ? 'input' : 'textarea', t).focus(); }
    info(); drawAtt();
  }
  function descHint() { var t = $('#type', pg) ? $('#type', pg).value : ''; return /delivery/i.test(t) ? 'Delivery made on this date, e.g. Delivered 2 drums to Station 61, not paid.' : 'What happened on this date? e.g. Time in 6:03 AM, no time out. Schedule 6 AM – 2 PM. 8 hrs unpaid.'; }
  function info() {
    var ds = dates(), el = $('#cutinfo', pg); if (!ds.length) { el.textContent = ''; return; }
    var last = period(prog, ds[ds.length - 1]), cuts = {}; ds.forEach(function (d) { cuts[period(prog, d)[0]] = 1; });
    var open = isOpen(prog, last[0]) || (edit && edit.status === 'Returned');
    el.innerHTML = 'Goes to the <b>' + e(PROGS[prog]) + ' cut-off ' + e(plabel(last[0], last[1], true)) + '</b> · ' + (open ? '⏱ ' + e(dueText(deadline(prog, last[0]))) : '<b class="bad">deadline passed</b>') + (Object.keys(cuts).length > 1 ? ' · dates from ' + Object.keys(cuts).length + ' cut-offs' : '');
  }
  box.addEventListener('input', function () { sync(); info(); });
  box.addEventListener('change', function (ev) { if (ev.target.type === 'date') { sync(); drawRows(); } });
  box.addEventListener('click', function (ev) { var b = ev.target.closest('[data-rm]'); if (!b) return; sync(); ITEMS.splice(+b.dataset.rm, 1); if (!ITEMS.length) ITEMS.push({ d: '', desc: '' }); drawRows(); });
  $('#addrow', pg).onclick = function () { sync(); ITEMS.push({ d: '', desc: '' }); drawRows(ITEMS.length - 1); var r = $$('.drow', box)[ITEMS.length - 1]; if (r) $('input', r).focus(); };
  $('#type', pg).onchange = function () { var t = this.value; $('#type_hint', pg).textContent = /delivery/i.test(t) ? 'Unpaid Delivery Allowance: add one line for every delivery date.' : ''; $$('.drow textarea', box).forEach(function (x) { x.placeholder = descHint(); }); };
  function addDate(d) { sync(); if (dates().indexOf(d) >= 0) { toast(md(d) + ' is already in the list.'); return; } var empty = ITEMS.filter(function (x) { return !x.d; })[0]; if (empty) empty.d = d; else ITEMS.push({ d: d, desc: '' }); drawRows(ITEMS.findIndex(function (x) { return x.d === d; })); }

  // ----- employee dropdown
  async function loadEmps() {
    var r = await Promise.all([fetchAll(function () { return sb.from('employees').select('emp_id,name,position,seg').eq('station_id', S.me.station_id).eq('seg', prog === 'CAP' ? 'CAPAREL' : 'SSCC').order('name'); }),
      prog === 'CAP' ? fetchAll(function () { return sb.from('attendance').select('emp_id,name,position').eq('station_id', S.me.station_id); }) : Promise.resolve([])]);
    var m = {}; r[0].forEach(function (x) { m[x.emp_id] = { id: x.emp_id, name: x.name, pos: x.position }; });
    r[1].forEach(function (x) { if (!m[x.emp_id]) m[x.emp_id] = { id: x.emp_id, name: x.name, pos: x.position }; m[x.emp_id].hdi = 1; });
    if (edit && edit.emp_id && !m[edit.emp_id]) m[edit.emp_id] = { id: edit.emp_id, name: edit.emp_name, pos: edit.position };
    list = Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    sel.innerHTML = '<option value="">' + (list.length ? 'Pick the ' + PROGS[prog] + ' employee… (' + list.length + ')' : 'No ' + PROGS[prog] + ' employee found for your station') + '</option>' +
      list.map(function (x) { return '<option value="' + e(x.id) + '"' + (x.id === V.emp_id ? ' selected' : '') + '>' + e(x.name) + ' — ' + e(x.id) + (x.pos ? ' · ' + e(x.pos) : '') + (x.hdi ? '  ✓ HR attendance' : '') + '</option>'; }).join('');
    $('#emp_hint', pg).textContent = prog === 'CAP' ? 'From your station’s Active List. “✓ HR attendance” = HR’s summary is uploaded; it shows under the dates.' : 'SSCC employees of your station from the Active List.';
    pick();
  }
  function pick() { if (prog === 'CAP' && sel.value) loadAtt(sel.value); else if (panel) { panel.classList.add('hidden'); ATT = null; } }

  // ----- HR attendance summary (all weeks that have a date of the concern)
  var INFO = ['company', 'employee', 'biometrics id', 'employee name', 'location', 'position title', 'date hired'], SUMK = ['work', 'late', 'ot', 'nd', 'ut', 'present', 'absent', 'halfday'];
  var SUML = { work: 'Work hrs', late: 'Late hrs', ot: 'OT hrs', nd: 'Night diff hrs', ut: 'Undertime hrs', present: 'Present', absent: 'Absent', halfday: 'Halfday' };
  var FB = { 'target date': 'd', 'work shift': 'shift', 'card in': 'card_in', 'card out': 'card_out', work: 'work', late: 'late', 'total ot': 'ot', nightdiff: 'nd', undertime: 'ut', present: 'present', absent: 'absent', halfday: 'halfday', 'date paid': 'paid', tags: 'tags' };
  async function loadAtt(emp) {
    panel.classList.remove('hidden'); panel.innerHTML = '<p class="muted pad">Loading the HR attendance summary…</p>';
    var rows = must(await sb.from('attendance').select('*').eq('emp_id', emp).order('d').limit(600)) || [];
    var wk = {}; rows.forEach(function (r) { (wk[r.week] = wk[r.week] || []).push(r); });
    var ws = Object.keys(wk).sort().reverse(), meta = ws.length ? (must(await sb.from('att_weeks').select('week,week_end,head,file_name').in('week', ws)) || []) : [];
    var raised = {}; (must(await sb.from('concerns').select('id,dates,status').eq('emp_id', emp).eq('prog', 'CAP').neq('status', 'Rejected')) || []).forEach(function (c) { if (edit && c.id === edit.id) return; String(c.dates).split(',').forEach(function (d) { raised[d] = c; }); });
    ATT = { weeks: ws.map(function (w) { var m = meta.filter(function (x) { return x.week === w; })[0] || {}; return { week: w, end: m.week_end || addDays(w, 6), head: m.head || [], file: m.file_name || '', rows: wk[w] }; }), raised: raised, name: (list.filter(function (x) { return x.id === emp; })[0] || {}).name || '' };
    browse = ''; drawAtt();
  }
  function weekTable(W, ds) {
    var head = W.head.length ? W.head : ['Target Date', 'Work Shift', 'Card In', 'Card Out', 'Work', 'Late', 'Total OT', 'Nightdiff', 'Undertime', 'Present', 'Absent', 'Halfday', 'Date Paid', 'Tags'];
    var useRaw = W.head.length && W.rows[0].raw && W.rows[0].raw.length, low = head.map(function (x) { return String(x).toLowerCase(); }), dayIdx = [];
    low.forEach(function (x, n) { if (INFO.indexOf(x) < 0) dayIdx.push(n); });
    var tdi = low.indexOf('target date'); if (tdi >= 0 && dayIdx.indexOf(tdi) > 0) { dayIdx.splice(dayIdx.indexOf(tdi), 1); dayIdx.unshift(tdi); }
    function cell(r, n) { return useRaw ? r.raw[n] : r[FB[low[n]]]; }
    var tot = {}; SUMK.forEach(function (k) { tot[k] = 0; }); W.rows.forEach(function (r) { SUMK.forEach(function (k) { tot[k] += +r[k] || 0; }); });
    var inC = W.rows.filter(function (r) { return ds.indexOf(r.d) >= 0; }).length;
    return '<div class="as-week"><div class="as-wh"><b>Week ' + e(plabel(W.week, W.end, true)) + '</b>' + (inC ? '<span class="pill hot">' + inC + ' date(s) in this concern</span>' : '') + (W.file ? '<small class="muted">' + e(W.file) + '</small>' : '') + '</div>' +
      '<div class="tw as-tw"><table class="t as-t"><thead><tr><th></th>' + dayIdx.map(function (n) { return '<th>' + e(head[n]) + '</th>'; }).join('') + '<th>Check</th></tr></thead><tbody>' +
      W.rows.map(function (r) {
        var on = ds.indexOf(r.d) >= 0, rz = ATT.raised[r.d], fut = r.d > today(), f = attFlags(r), rest = /rest day/i.test(r.shift);
        return '<tr data-d="' + r.d + '" class="' + (on ? 'on ' : '') + (f.length ? 'check ' : '') + (rest ? 'rest ' : '') + (fut ? 'no' : 'can') + '"><td class="c">' + (on ? '<span class="tick">✓</span>' : (fut ? '' : '<span class="add">+</span>')) + '</td>' +
          dayIdx.map(function (n) { return '<td' + (low[n] === 'tags' ? ' class="tg"' : '') + '>' + e(cell(r, n)) + '</td>'; }).join('') + '<td class="flags">' + f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') +
          (rz ? '<span class="fl f-raised">' + ref(rz.id) + ' · ' + e(rz.status) + '</span>' : '') + (!f.length && !rz ? '<span class="fl f-ok">' + (rest ? 'Rest day' : 'OK') + '</span>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div><div class="as-tot">' + SUMK.map(function (k) { var v = Math.round(tot[k] * 100) / 100; return '<div class="' + (k === 'absent' && v ? 'bad' : (k === 'late' || k === 'ut') && v ? 'warn' : '') + '"><b>' + v + '</b><span>' + SUML[k] + '</span></div>'; }).join('') + '</div></div>';
  }
  function drawAtt() {
    if (!ATT || !panel) return;
    var ds = dates(), x = '<div class="as-h"><div><div class="kick">HR ATTENDANCE SUMMARY · CAPAREL</div><h3>' + e(ATT.name) + '</h3><p class="muted small">Tap a day to add it to the concern. Highlighted days are in the concern — from every cut-off you added.</p></div>';
    if (!ATT.weeks.length) { panel.innerHTML = x + '</div><p class="muted small">No HR Attendance Processed has been uploaded for this employee yet. You can still raise the concern.</p>'; return; }
    var show = ATT.weeks.filter(function (W) { return ds.some(function (d) { return d >= W.week && d <= W.end; }); });
    if (browse) { var bw = ATT.weeks.filter(function (W) { return W.week === browse; })[0]; if (bw && show.indexOf(bw) < 0) show.push(bw); }
    if (!show.length) show = [ATT.weeks[0]];
    show.sort(function (a, b) { return a.week.localeCompare(b.week); });
    x += '<label class="as-pick">Show another week<select class="inp sm" id="wkpick"><option value="">—</option>' + ATT.weeks.map(function (W) { return '<option value="' + W.week + '"' + (W.week === browse ? ' selected' : '') + '>' + e(plabel(W.week, W.end, true)) + '</option>'; }).join('') + '</select></label></div>';
    var miss = ds.filter(function (d) { return !ATT.weeks.some(function (W) { return d >= W.week && d <= W.end; }); });
    if (miss.length) x += '<div class="alert warn small">No HR attendance uploaded for: ' + e(miss.map(md).join(', ')) + '.</div>';
    panel.innerHTML = x + show.map(function (W) { return weekTable(W, ds); }).join('');
    $('#wkpick', panel).onchange = function () { browse = this.value; drawAtt(); };
  }
  if (panel) panel.addEventListener('click', function (ev) { var tr = ev.target.closest('tr.can'); if (!tr) return; var d = tr.dataset.d; sync(); if (dates().indexOf(d) >= 0) { ITEMS = ITEMS.filter(function (z) { return z.d !== d; }); if (!ITEMS.length) ITEMS.push({ d: '', desc: '' }); drawRows(); } else addDate(d); });
  if (sel) { sel.addEventListener('change', pick); loadEmps(); }
  drawRows(); $('#type', pg).onchange();

  // ----- save
  form.onsubmit = async function (ev) {
    ev.preventDefault(); sync();
    var f = form, errs = [], emp = null, ds = dates(), items = ITEMS.filter(function (x) { return x.d || x.desc.trim(); });
    if (isSC) { emp = list.filter(function (x) { return x.id === sel.value; })[0]; if (!emp) errs.push('Pick the employee from the list.'); }
    else { if (!f.department.value.trim()) errs.push('Type the department.'); if (f.emp_name.value.trim().length < 3) errs.push('Type the employee’s full name.'); }
    if (!f.type.value) errs.push('Pick the kind of concern.');
    if (!items.length) errs.push('Add at least one date of concern.');
    items.forEach(function (x, i) { if (!x.d) errs.push('Line ' + (i + 1) + ': pick the date.'); else if (x.d > today()) errs.push('Line ' + (i + 1) + ': ' + md(x.d) + ' has not happened yet.'); if (x.desc.trim().length < 3) errs.push('Line ' + (i + 1) + ': write the description of concern.'); });
    if (ds.length !== new Set(ds).size) errs.push('The same date is listed twice. Keep one line per date.');
    if (ds.length) { var last = period(prog, ds[ds.length - 1]); if (!isOpen(prog, last[0]) && !(edit && edit.status === 'Returned')) errs.push('The deadline for the ' + PROGS[prog] + ' cut-off ' + plabel(last[0], last[1], true) + ' has passed. Ask the Payroll team if it can be extended.'); }
    var base = { seg: isSC ? 'SC' : 'HO', prog: prog, station_id: isSC ? S.me.station_id : null, department: isSC ? '' : f.department.value.trim(), emp_id: isSC ? (emp ? emp.id : '') : f.emp_id.value.trim(),
      emp_name: isSC ? (emp ? emp.name : '') : f.emp_name.value.trim(), position: isSC ? ((emp && emp.pos) || '') : f.position.value.trim(), type: f.type.value };
    if (!errs.length) {
      var same = must(await sb.from('concerns').select('id,dates').eq('prog', prog).eq('type', base.type).neq('status', 'Rejected').eq(base.emp_id ? 'emp_id' : 'emp_name', base.emp_id || base.emp_name)) || [];
      ds.forEach(function (d) { var hit = same.filter(function (c) { return (!edit || c.id !== edit.id) && String(c.dates).split(',').indexOf(d) >= 0; })[0]; if (hit) errs.push(md(d) + ' is already raised for this employee and kind of concern in ' + ref(hit.id) + '. Re-raise ' + ref(hit.id) + ' instead, or remove the date.'); });
    }
    if (errs.length) { $('#rerr', pg).innerHTML = '<div class="alert bad"><b>Please fix:</b><ul>' + errs.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul></div>'; window.scrollTo(0, 0); return; }
    items = items.map(function (x) { return { d: x.d, desc: x.desc.trim() }; }).sort(function (a, b) { return a.d.localeCompare(b.d); });
    var lastP = period(prog, ds[ds.length - 1]);
    var row = Object.assign({}, base, { items: items, dates: ds.join(','), concern_date: ds[0], cutoff: lastP[0], cutoff_end: lastP[1],
      details: items.map(function (x) { return md(x.d) + ': ' + x.desc; }).join('\n'), company: isSC ? (st.company || '') : 'Head Office', status: 'Submitted' });
    var cid;
    try {
      busy(true, 'Saving…');
      if (isSC) { var ec = must(await sb.from('employees').select('company').eq('emp_id', base.emp_id).maybeSingle()); if (ec && ec.company) row.company = ec.company; }
      if (edit) { must(await sb.from('concerns').update(row).eq('id', edit.id)); cid = edit.id; if (edit.status !== 'Submitted') await logAct(cid, edit.status === 'Returned' ? 'Fixed and submitted again' : 'Submitted'); }
      else { cid = must(await sb.from('concerns').insert(row).select('id').single()).id; await logAct(cid, 'Raised and submitted'); }
    } catch (er) { busy(false); $('#rerr', pg).innerHTML = '<div class="alert bad">' + e(errText(er)) + '</div>'; window.scrollTo(0, 0); return; }
    busy(false);
    flash(edit ? '✓ ' + ref(cid) + ' saved. Your changes are in its history.' : '✓ Submitted to the Payroll team: <b>' + ref(cid) + '</b> · ' + items.length + ' date(s). <a href="#/raise">Raise another →</a>');
    go('view', { id: cid });
  };
};

/* ================= One concern ================= */
function diffBlock(ch) {   // the "blueprint" of an edit: what changed, before → after
  if (!ch) return '';
  return '<div class="diff">' + Object.keys(ch).map(function (k) {
    var a = String(ch[k].from || '—'), b = String(ch[k].to || '—');
    if (k === 'Dates and descriptions') {
      var A = a.split('\n'), B = b.split('\n');
      return '<div class="df"><b>' + e(k) + '</b><div class="df-2"><div class="df-o"><small>Before</small>' + A.map(function (l) { return '<p class="' + (B.indexOf(l) < 0 ? 'gone' : '') + '">' + e(l) + '</p>'; }).join('') + '</div><div class="df-n"><small>After</small>' + B.map(function (l) { return '<p class="' + (A.indexOf(l) < 0 ? 'new' : '') + '">' + e(l) + '</p>'; }).join('') + '</div></div></div>';
    }
    return '<div class="df"><b>' + e(k) + '</b><div class="df-1"><span class="gone">' + e(a) + '</span> → <span class="new">' + e(b) + '</span></div></div>';
  }).join('') + '</div>';
}
PAGES.view = async function () {
  var id = +S.q.id, admin = S.me.role === 'admin';
  var c = must(await sb.from('concerns').select('*').eq('id', id).maybeSingle());
  if (!c) { flash('Concern not found.', 'bad'); return go(admin ? 'validate' : 'mine'); }
  if (!admin && S.me.role === 'station' && c.prog !== S.prog) { S.prog = c.prog; try { sessionStorage.setItem('pc_prog', S.prog); } catch (x) {} }
  var mine = c.user_id === S.me.id || (S.me.role === 'station' && c.station_id === S.me.station_id), ds = String(c.dates).split(',').filter(Boolean), it = itemsOf(c);
  var log = must(await sb.from('concern_log').select('*').eq('concern_id', id).order('id')) || [];
  var att = c.prog === 'CAP' && c.emp_id ? (must(await sb.from('attendance').select('*').eq('emp_id', c.emp_id).in('d', ds).order('d')) || []) : [];
  var head = []; if (att.length) { var w = must(await sb.from('att_weeks').select('head').eq('week', att[att.length - 1].week).maybeSingle()); head = (w && w.head) || []; }
  var dupes = [];
  if (admin) {
    var same = must(await sb.from('concerns').select('id,dates,status').eq('prog', c.prog).neq('id', id).neq('status', 'Rejected').eq(c.emp_id ? 'emp_id' : 'emp_name', c.emp_id || c.emp_name)) || [];
    dupes = same.filter(function (x) { return String(x.dates).split(',').some(function (d) { return ds.indexOf(d) >= 0; }); });
  }
  var queue = admin ? ((await sb.from('concerns').select('id', { count: 'exact', head: true }).eq('status', 'Submitted')).count || 0) : 0;
  var cuts = {}; ds.forEach(function (d) { cuts[period(c.prog, d)[0]] = 1; });
  var h = '<div class="vtop"><div>' + badge(c.status) + ' ' + obadge(c.outcome) + rrbadge(c) + '</div><div class="row">' + (admin && S.q.q ? '<span class="muted small">' + queue + ' left to validate</span>' : '') + '<a class="btn sm ghost" href="javascript:history.back()">← Back</a></div></div><div class="vgrid"><div>' +
    '<div class="card"><div class="emp"><div class="av">' + e((c.emp_name || '?')[0].toUpperCase()) + '</div><div><h2>' + e(c.emp_name) + '</h2><p class="muted">' + e([c.emp_id ? 'ID ' + c.emp_id : '', c.position].filter(Boolean).join(' · ')) + '</p></div></div><dl class="facts">' +
    '<div><dt>' + (c.seg === 'SC' ? 'Station' : 'Department') + '</dt><dd>' + e(place(c)) + '</dd></div><div><dt>Company</dt><dd>' + e(c.company) + '</dd></div>' +
    '<div><dt>Payroll cut-off</dt><dd>' + pbadge(c.prog) + ' ' + e(cperiod(c, true)) + (Object.keys(cuts).length > 1 ? '<small>dates from ' + Object.keys(cuts).length + ' cut-offs</small>' : '') + '</dd></div><div><dt>Raised</dt><dd>' + e(c.submitted_at ? dtime(c.submitted_at) : 'Not yet submitted') + '</dd></div>' +
    '<div class="wide"><dt>Kind of concern</dt><dd><b>' + e(c.final_type || c.type) + '</b>' + (c.final_type && c.final_type !== c.type ? '<br><small class="chg">Raised as “' + e(c.type) + '” — corrected by the Payroll team</small>' : '') + '</dd></div></dl>' +
    '<div class="tw"><table class="t ditems"><thead><tr><th>#</th><th>Date</th><th>Description of Concern</th></tr></thead><tbody>' + it.map(function (x, i) { var d = D(x.d); return '<tr><td>' + (i + 1) + '</td><td class="nowrap"><b>' + DAY[d.getDay()] + ', ' + e(mdy(x.d)) + '</b></td><td>' + e(x.desc || '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  if (att.length) {
    var skip = ['company', 'employee', 'biometrics id', 'employee name', 'location', 'position title', 'date hired'], cols = [];
    head.forEach(function (x, n) { if (skip.indexOf(String(x).toLowerCase()) < 0) cols.push(n); });
    h += '<div class="card attsum"><div class="as-h"><div><div class="kick">HR ATTENDANCE SUMMARY</div><h3>Dates of this concern</h3></div></div><div class="tw as-tw"><table class="t as-t"><thead><tr>' +
      (cols.length ? cols.map(function (n) { return '<th>' + e(head[n]) + '</th>'; }).join('') : '<th>Date</th><th>Shift</th><th>In</th><th>Out</th><th>Work</th><th>Late</th><th>OT</th><th>Tags</th>') + '<th>Check</th></tr></thead><tbody>' +
      att.map(function (a) { var f = attFlags(a); return '<tr class="on">' + (cols.length && a.raw ? cols.map(function (n) { return '<td' + (String(head[n]).toLowerCase() === 'tags' ? ' class="tg"' : '') + '>' + e(a.raw[n]) + '</td>'; }).join('') : '<td>' + e(a.d) + '</td><td>' + e(a.shift) + '</td><td>' + e(a.card_in) + '</td><td>' + e(a.card_out) + '</td><td>' + (+a.work) + '</td><td>' + (+a.late) + '</td><td>' + (+a.ot) + '</td><td class="tg">' + e(a.tags) + '</td>') + '<td class="flags">' + (f.length ? f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') : '<span class="fl f-ok">OK</span>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      (att.length < ds.length ? '<p class="muted small">No HR attendance uploaded for: ' + e(ds.filter(function (d) { return !att.some(function (a) { return a.d === d; }); }).map(md).join(', ')) + '.</p>' : '') + '</div>';
  } else if (c.prog === 'CAP') h += '<p class="muted small">No HR attendance uploaded for these dates yet.</p>';
  if (c.admin_note && ['Returned', 'Rejected', 'Validated', 'Endorsed'].indexOf(c.status) >= 0) h += '<div class="alert ' + (c.status === 'Returned' ? 'warn' : c.status === 'Rejected' ? 'bad' : 'ok') + '"><b>Note from the Payroll team:</b><br>' + e(c.admin_note).replace(/\n/g, '<br>') + '</div>';
  if (c.outcome && !admin) h += '<div class="card outcome"><h3>HR result</h3><p>' + obadge(c.outcome) + (c.amount !== null && c.outcome === 'With Add-back' ? ' <b class="amt">' + peso(c.amount) + '</b>' : '') + '</p>' + (c.hr_remarks ? '<p class="muted">HR remarks: ' + e(c.hr_remarks) + '</p>' : '') + '</div>';
  h += '</div><div>';
  if (admin && ['Submitted', 'Returned', 'Rejected'].indexOf(c.status) >= 0) {
    var tl = typesFor(c.prog); if (tl.indexOf(c.type) < 0) tl = [c.type].concat(tl);
    h += '<div class="card act"><h3>Validate this concern</h3>' + (c.reraise_count ? '<div class="alert warn small">↻ Re-raised ' + c.reraise_count + ' time(s) — see the note in the history.</div>' : '') + (dupes.length ? '<div class="alert warn small">Same employee and date also in: ' + dupes.map(function (d) { return '<a href="#/view?id=' + d.id + '">' + ref(d.id) + '</a> (' + e(d.status) + ')'; }).join(' ') + '</div>' : '') +
      '<form class="form" id="af"><label>Tagging (correct it if needed)<select class="inp" name="final_type">' + tl.map(function (t) { return '<option' + ((c.final_type || c.type) === t ? ' selected' : '') + '>' + e(t) + '</option>'; }).join('') + '</select></label>' +
      '<label>Note (optional for Validate, needed for Return / Reject)<textarea class="inp" name="note" rows="3" placeholder="e.g. Checked in HDI: only one log 6:03 AM. Please file OB."></textarea></label>' +
      '<div class="btnrow"><button class="btn green" type="button" data-do="validate">✓ Validate</button>' + (c.status === 'Submitted' ? '<button class="btn amber" type="button" data-do="return">↩ Return</button><button class="btn ghost danger" type="button" data-do="reject">✕ Reject</button>' : '') + '</div><p class="muted small">After you choose, the next concern to validate opens.</p></form></div>';
  } else if (admin && c.status === 'Validated') {
    h += '<div class="card act"><h3>Validated</h3><p class="muted">Waiting to be endorsed to HR for the ' + e(PROGS[c.prog]) + ' cut-off ' + e(cperiod(c, true)) + '.</p><div class="btnrow"><a class="btn" href="#/endorse' + qs({ prog: c.prog, cut: c.cutoff }) + '">Go to Endorse to HR</a><button class="btn ghost" type="button" data-do="reopen">Undo validation</button></div></div>';
  } else if (admin && c.status === 'Endorsed') {
    h += '<div class="card act"><h3>HR result</h3><p class="muted small">Update it when HR replies. The ' + (c.seg === 'HO' ? 'user' : 'station') + ' sees it right away.</p><form class="form" id="hf"><label>Result<select class="inp" name="out"><option value="">— waiting for HR —</option>' + OUTCOMES.map(function (o) { return '<option' + (c.outcome === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label>' +
      '<label>Amount for add-back<input class="inp" name="amt" inputmode="decimal" value="' + (c.amount !== null ? (+c.amount).toFixed(2) : '') + '" placeholder="0.00"></label><label>HR remarks<input class="inp" name="rem" value="' + e(c.hr_remarks || '') + '" placeholder="e.g. Paid on Dec 15 payroll"></label><button class="btn red">Save HR result</button>' + (c.batch_id ? ' <a class="btn ghost" href="#/batch?id=' + c.batch_id + '">Open the batch</a>' : '') + '</form></div>';
  }
  if (mine && !admin) {
    var acts = (canEdit(c) ? '<a class="btn" href="#/raise?id=' + id + '">✎ Edit' + (c.status === 'Returned' ? ' &amp; submit again' : '') + '</a>' : '') + (!isDone(c) ? '<button class="btn amber" type="button" data-do="reraise">↻ Re-raise</button>' : '');
    h += '<div class="card act"><h3>' + (isDone(c) ? 'Done' : c.status === 'Returned' ? 'Fix and submit again' : 'Not yet done') + '</h3><p class="muted small">' + (isDone(c) ? 'HR has given the result for this concern.' : canEdit(c) ? 'You can still edit it until the Payroll team validates it. Every edit is kept in the history below.' : 'It can no longer be edited, but you can re-raise it if it is still not paid.') + '</p>' + (acts ? '<div class="btnrow">' + acts + '</div>' : '') + '</div>';
  }
  h += '<div class="card"><h3>History</h3><ol class="tline"><li><b>Created</b><span>' + e(dtime(c.created_at)) + '</span></li>' + log.map(function (l) { return '<li class="tl-' + e(l.action.split(' ')[0].toLowerCase()) + '"><b>' + e(l.action) + '</b><span>' + e(dtime(l.at)) + ' · ' + e(l.who) + '</span>' + (l.note ? '<p>' + e(l.note).replace(/\n/g, '<br>') + '</p>' : '') + diffBlock(l.changes) + '</li>'; }).join('') + '</ol></div></div></div>';
  var pg = await page(ref(id), PROGS[c.prog] + ' · ' + place(c), h);
  async function nextSub() { var n = must(await sb.from('concerns').select('id').eq('status', 'Submitted').neq('id', id).order('prog').order('cutoff').order('id').limit(1)); return n && n[0] ? n[0].id : null; }
  var hf = $('#hf', pg); if (hf) hf.onsubmit = async function (ev) {
    ev.preventDefault(); var out = hf.out.value, av = hf.amt.value.replace(/[₱,\s]/g, ''), amt = out === 'With Add-back' && av !== '' && !isNaN(+av) ? +(+av).toFixed(2) : null, rem = hf.rem.value.trim().slice(0, 255);
    if (out === 'With Add-back' && amt === null) return toast('Type the add-back amount.', true);
    await run('Saving…', async function () { must(await sb.from('concerns').update({ outcome: out, amount: amt, hr_remarks: rem }).eq('id', id)); await logAct(id, 'HR result: ' + (out || 'cleared'), ((amt !== null ? peso(amt) + ' ' : '') + rem).trim()); });
    flash('HR result saved for ' + ref(id) + '.'); route();
  };
  $$('[data-do]', pg).forEach(function (b) { b.onclick = async function () {
    var d = b.dataset.do, f = $('#af', pg), note = f ? f.note.value.trim() : '';
    try {
      if (d === 'reraise') { if (await reraise(c)) route(); return; }
      if (d === 'validate') { var ft = f.final_type.value; await run('Saving…', async function () { must(await sb.from('concerns').update({ status: 'Validated', final_type: ft === c.type ? '' : ft, admin_note: note || null, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', id)); await logAct(id, 'Validated', ((ft !== c.type ? 'Tagging corrected to: ' + ft + '. ' : '') + note).trim()); }); flash(ref(id) + ' validated.'); var n = await nextSub(); return n ? go('view', { id: n, q: 1 }) : go('validate'); }
      if (d === 'return' || d === 'reject') {
        if (note.length < 3) return toast('Write a note so the ' + (c.seg === 'HO' ? 'user' : 'station') + ' knows what to fix.', true);
        if (d === 'reject' && !confirm('Reject this concern? The ' + (c.seg === 'HO' ? 'user' : 'station') + ' will see your note.')) return;
        var st = d === 'return' ? 'Returned' : 'Rejected';
        await run('Saving…', async function () { must(await sb.from('concerns').update({ status: st, admin_note: note, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', id)); await logAct(id, st === 'Returned' ? 'Returned' : 'Rejected', note); });
        flash(ref(id) + ' ' + st.toLowerCase() + '.'); var n2 = await nextSub(); return n2 ? go('view', { id: n2, q: 1 }) : go('validate');
      }
      if (d === 'reopen') { await run('Saving…', async function () { must(await sb.from('concerns').update({ status: 'Submitted', final_type: '' }).eq('id', id)); await logAct(id, 'Moved back to “to be validated”'); }); return route(); }
    } catch (er) {}
  }; });
};

/* ================= Validate ================= */
PAGES.validate = async function () {
  var progs = ALLPROGS, prog = progs.indexOf(S.q.prog) >= 0 ? S.q.prog : '', cut = S.q.cut || '', grp = S.q.grp || '', text = (S.q.q || '').toLowerCase();
  var all = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('status', 'Submitted'); });
  var pn = {}; all.forEach(function (c) { pn[c.prog] = (pn[c.prog] || 0) + 1; });
  var inP = all.filter(function (c) { return !prog || c.prog === prog; }), cuts = {};
  inP.forEach(function (c) { var k = c.prog + '|' + c.cutoff; cuts[k] = cuts[k] || { prog: c.prog, cutoff: c.cutoff, end: c.cutoff_end, n: 0 }; cuts[k].n++; });
  var rows = inP.filter(function (c) {
    if (cut && c.cutoff !== cut) return false; if (grp && grpOf(c) !== grp) return false;
    if (text && [c.emp_name, place(c), c.details, c.department].join(' ').toLowerCase().indexOf(text) < 0) return false; return true;
  }).sort(function (a, b) { return a.prog.localeCompare(b.prog) || a.cutoff.localeCompare(b.cutoff) || ((S.stById[a.station_id] || {}).no || 0) - ((S.stById[b.station_id] || {}).no || 0) || a.emp_name.localeCompare(b.emp_name); });
  var h = concernsTabs('validate');
  if (progs.length > 1) h += '<div class="segtabs big"><a href="#/validate" class="' + (!prog ? 'on' : '') + '">All <small>' + all.length + '</small></a>' + progs.map(function (pg) { return '<a href="#/validate?prog=' + pg + '" class="' + (prog === pg ? 'on' : '') + '">' + e(PROGS[pg]) + ' <small>' + (pn[pg] || 0) + '</small></a>'; }).join('') + '</div>';
  if (!all.length) h += '<div class="done-box"><div>✓</div><h2>All caught up</h2><p class="muted">No concern is waiting to be validated.</p><a class="btn" href="#/endorse">Go to Endorse to HR →</a></div>';
  else {
    h += '<div class="segtabs"><a href="#/validate' + qs({ prog: prog }) + '" class="' + (!cut ? 'on' : '') + '">All cut-offs <small>' + inP.length + '</small></a>' + Object.keys(cuts).sort().map(function (k) { var x = cuts[k]; return '<a href="#/validate' + qs({ prog: x.prog, cut: x.cutoff }) + '" class="' + (cut === x.cutoff && prog === x.prog ? 'on' : '') + '">' + (progs.length > 1 ? e(PROGS[x.prog]) + ' · ' : '') + e(plabel(x.cutoff, x.end)) + ' <small>' + x.n + '</small></a>'; }).join('') + '</div>' +
      '<form class="filters" id="vf"><input class="inp" type="search" name="q" value="' + e(S.q.q || '') + '" placeholder="Search employee, station, department, description…">' +
      (prog !== 'HO' ? '<select class="inp" name="grp"><option value="">All groups</option>' + GROUPS.map(function (g) { return '<option value="' + g + '"' + (grp === g ? ' selected' : '') + '>' + g + ' (' + inP.filter(function (c) { return grpOf(c) === g; }).length + ')</option>'; }).join('') + '</select>' : '') +
      '<button class="btn">Filter</button>' + (rows.length ? '<a class="btn red" href="#/view?id=' + rows[0].id + '&q=1">Start one by one →</a>' : '') + '</form>' +
      '<div class="bulkbar" id="bulkbar"><span><b id="selN">0</b> selected</span><input class="inp" id="bnote" placeholder="Note (needed to return)"><button class="btn green sm" type="button" data-b="validate">✓ Validate selected</button><button class="btn amber sm" type="button" data-b="return">↩ Return selected</button></div>' +
      '<div class="card flush">' + concernTable(rows, { check: 1, empty: 'No concern matches the filter.' }) + '</div><p class="muted small">Tip: open a concern to correct its tagging, see the HR attendance and read the history (with every edit). Tick several to validate them at once.</p>';
  }
  var pg = await page('Payroll Concerns', 'To be Validated', h);
  var vf = $('#vf', pg); if (vf) { vf.onsubmit = function (ev) { ev.preventDefault(); go('validate', { prog: prog, cut: cut, q: vf.q.value, grp: vf.grp ? vf.grp.value : '' }); }; if (vf.grp) vf.grp.onchange = function () { vf.requestSubmit(); }; }
  $$('[data-b]', pg).forEach(function (b) { b.onclick = async function () {
    var ids = $$('input[name="ids"]:checked', pg).map(function (x) { return +x.value; }), note = $('#bnote', pg).value.trim(), d = b.dataset.b;
    if (d === 'return' && note.length < 3) return toast('Write a note when returning.', true);
    if (d === 'return' && !confirm('Return the selected concerns?')) return;
    await run('Saving ' + ids.length + '…', async function () { for (var i = 0; i < ids.length; i++) {
      must(await sb.from('concerns').update({ status: d === 'validate' ? 'Validated' : 'Returned', admin_note: note || null, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', ids[i]));
      await logAct(ids[i], d === 'validate' ? 'Validated' : 'Returned', note); } });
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
  var all = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('status', 'Validated'); });
  var cuts = {}; all.forEach(function (c) { var k = c.prog + '|' + c.cutoff; cuts[k] = cuts[k] || { prog: c.prog, cutoff: c.cutoff, end: c.cutoff_end, n: 0 }; cuts[k].n++; });
  var keys = Object.keys(cuts).sort(function (a, b) { var o = { CAP: 0, SSCC: 1, HO: 2 }; return (o[cuts[a].prog] - o[cuts[b].prog]) || cuts[a].cutoff.localeCompare(cuts[b].cutoff); });
  var k = S.q.prog + '|' + S.q.cut; if (!cuts[k]) k = keys[0];
  var h = concernsTabs('endorse'), rows = [], hr = [], cur = cuts[k], SG = cur ? (cur.prog === 'HO' ? 'HO' : 'SC') : 'SC';
  if (!cur) h += '<div class="done-box"><div>➜</div><h2>Nothing to endorse yet</h2><p class="muted">Validated concerns show here, by group and payroll cut-off.</p><a class="btn" href="#/validate">Go to Validate →</a></div>';
  else {
    rows = sortHR(all.filter(function (c) { return c.prog === cur.prog && c.cutoff === cur.cutoff; })); hr = hrRows(rows);
    h += '<div class="segtabs">' + keys.map(function (x) { var c = cuts[x]; return '<a href="#/endorse' + qs({ prog: c.prog, cut: c.cutoff }) + '" class="' + (x === k ? 'on' : '') + '">' + e(PROGS[c.prog]) + ' · ' + e(plabel(c.cutoff, c.end)) + ' <small>' + c.n + '</small></a>'; }).join('') + '</div>' +
      '<div class="hero sm"><div><div class="kick light">' + e(PROGS[cur.prog].toUpperCase()) + ' · PAYROLL CONCERNS FOR</div><h2>' + e(plabel(cur.cutoff, cur.end, true)) + '</h2><p>' + rows.length + ' validated concern(s) ready for HR' + (SG === 'SC' ? ' · ' + GROUPS.map(function (g) { return g + ' ' + hr.filter(function (r) { return r.group === g; }).length; }).join(' &nbsp; ') : '') + '</p></div></div>' +
      '<div class="steps3"><div class="stp"><span>1</span><div><b>Download the Excel for HR</b><p class="muted small">HR’s layout: No., Company, Name, Station, Date(s), Description, Payroll Cut-Off, Notes' + (SG === 'SC' ? ' — one sheet per group' : '') + '.</p><button class="btn" type="button" id="xl">⬇ Excel for HR</button></div></div>' +
      '<div class="stp"><span>2</span><div><b>Send it to HR</b><p class="muted small">Email or upload it the usual way.</p></div></div>' +
      '<div class="stp"><span>3</span><div><b>Mark as endorsed</b><p class="muted small">Moves these concerns to “Endorsed to HR” so stations see it.</p><input class="inp" id="enote" placeholder="Note (optional), e.g. sent to HR ' + e(md(today())) + '"><button class="btn green" type="button" id="done">✓ Done — endorsed to HR</button></div></div></div>' +
      '<div class="card flush"><div class="tw"><table class="t"><thead><tr><th>No.</th>' + (SG === 'SC' ? '<th>Group</th>' : '') + '<th>Company</th><th>Name</th><th>' + (SG === 'SC' ? 'Station' : 'Department') + '</th><th>Date(s)</th><th>Description of Concern</th><th>Payroll Cut-Off</th><th>Notes</th></tr></thead><tbody>' +
      hr.map(function (r, i) { return '<tr class="rowlink" data-href="#/view?id=' + r.id + '"><td>' + (i + 1) + '</td>' + (SG === 'SC' ? '<td><span class="grp g-' + r.group.toLowerCase() + '">' + e(r.group) + '</span></td>' : '') + '<td>' + e(r.company) + '</td><td><b>' + e(r.name) + '</b></td><td>' + e(r.station) + '</td><td>' + e(r.date) + '</td><td>' + e(r.desc) + '</td><td class="nowrap">' + e(r.cutoff) + '</td><td><small class="clip">' + e(String(r.notes).slice(0, 120)) + '</small></td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  var pg = await page('Payroll Concerns', 'To be Endorsed to HR', h);
  if (!cur) return;
  $('#xl', pg).onclick = function () { run('Making the Excel…', function () { return hrExcel({ rows: hr, seg: SG, prog: PROGS[cur.prog], cut: plabel(cur.cutoff, cur.end), cutLong: plabel(cur.cutoff, cur.end, true) }); }); };
  $('#done', pg).onclick = async function () {
    if (!confirm('Mark these ' + rows.length + ' concern(s) as endorsed to HR?')) return;
    var bid;
    await run('Saving…', async function () {
      var b = must(await sb.from('batches').insert({ seg: SG, prog: cur.prog, cutoff: cur.cutoff, rows_count: rows.length, note: $('#enote', pg).value.trim(), created_by: S.me.id }).select('id').single()); bid = b.id;
      var ids = rows.map(function (c) { return c.id; });
      for (var i = 0; i < ids.length; i += 200) must(await sb.from('concerns').update({ status: 'Endorsed', batch_id: bid }).in('id', ids.slice(i, i + 200)));
      var logs = ids.map(function (x) { return { concern_id: x, user_id: S.me.id, who: S.me.name || S.me.email, action: 'Endorsed to HR', note: 'Batch #' + bid + ' · ' + PROGS[cur.prog] + ' cut-off ' + plabel(cur.cutoff, cur.end, true) }; });
      for (var j = 0; j < logs.length; j += 300) must(await sb.from('concern_log').insert(logs.slice(j, j + 300), { defaultToNull: false }));
    });
    flash('<b>✓ ' + rows.length + ' concern(s) endorsed to HR</b> — ' + e(PROGS[cur.prog]) + ' cut-off ' + e(plabel(cur.cutoff, cur.end, true)) + '. They now see “Endorsed to HR”. When HR replies, enter the results here.');
    go('batch', { id: bid });
  };
};

/* ================= Endorsed batches ================= */
PAGES.batches = async function () {
  var b = must(await sb.from('batches').select('*').order('created_at', { ascending: false })) || [];
  var rows = b.length ? await fetchAll(function () { return sb.from('concerns').select('batch_id,outcome,amount').in('batch_id', b.map(function (x) { return x.id; })); }) : [];
  var tot = { n: 0, done: 0, amt: 0 };
  b.forEach(function (x) { var r = rows.filter(function (c) { return c.batch_id === x.id; }); x.done = r.filter(function (c) { return c.outcome; }).length; x.wa = r.filter(function (c) { return c.outcome === 'With Add-back'; }); x.na = r.filter(function (c) { return c.outcome === 'No Add-back'; }).length; x.cp = r.filter(function (c) { return c.outcome === 'Complete Payment'; }).length; x.amt = x.wa.reduce(function (t, c) { return t + (+c.amount || 0); }, 0); tot.n += x.rows_count; tot.done += x.done; tot.amt += x.amt; });
  var h = concernsTabs('batches') + '<div class="kpis k4">' + kpi('Batches', b.length) + kpi('Concerns endorsed', tot.n) + kpi('With HR result', tot.done) + kpi('Add-back total', peso(tot.amt)) + '</div>' + (b.length ? '' : '<div class="empty">Nothing endorsed yet.</div>') + '<div class="tlist">' +
    b.map(function (x) { var pct = x.rows_count ? Math.round(x.done / x.rows_count * 100) : 0; return '<a class="card bcard b-' + x.prog.toLowerCase() + '" href="#/batch?id=' + x.id + '"><div class="bc-l"><div class="kick">' + e(PROGS[x.prog]) + ' · PAYROLL CONCERNS FOR</div><h3>' + e(plabelOf(x.prog, x.cutoff, true)) + '</h3><p class="muted small">Batch #' + x.id + ' · endorsed ' + e(dtime(x.created_at)) + (x.note ? ' · ' + e(x.note) : '') + '</p></div><div class="bc-n"><b>' + x.rows_count + '</b><span>concerns</span></div>' +
      '<div class="bc-r"><div class="prog"><i style="width:' + pct + '%"></i></div><small>' + x.done + '/' + x.rows_count + ' HR results in</small><div class="chips-s">' + (x.wa.length ? '<span class="badge oa">' + x.wa.length + ' add-back · ' + peso(x.amt) + '</span>' : '') + (x.na ? '<span class="badge on">' + x.na + ' no add-back</span>' : '') + (x.cp ? '<span class="badge oc">' + x.cp + ' complete</span>' : '') + '</div></div></a>'; }).join('') + '</div>';
  await page('Payroll Concerns', 'Endorsed to HR · update the HR results (add-back)', h);
};
PAGES.batch = async function () {
  var id = +S.q.id, b = must(await sb.from('batches').select('*').eq('id', id).maybeSingle());
  if (!b) { flash('Batch not found.', 'bad'); return go('batches'); }
  var rows = sortHR(await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('batch_id', id); })), hr = hrRows(rows);
  var h = concernsTabs('batches') + '<div class="vtop"><p class="muted">Endorsed ' + e(dtime(b.created_at)) + ' · ' + rows.length + ' concern(s)' + (b.note ? ' · ' + e(b.note) : '') + '</p><div class="row"><button class="btn" type="button" id="xl">⬇ Excel for HR</button><a class="btn ghost" href="#/batches">← All batches</a></div></div>' +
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
  var g = DLGROUPS[S.q.g] ? S.q.g : (S.q.prog && S.q.prog !== 'CAP' ? 'SH' : 'CAP'), progs = DLGROUPS[g], prog = progs[0], now = period(prog, today()), list = [];
  for (var i = 3; i >= -6; i--) list.push(pshift(prog, now[0], i));
  var cut = S.q.cut; if (!cut) { var op = openPeriods(prog, 4); cut = op.length ? op[op.length - 1][0] : pshift(prog, now[0], -1)[0]; }
  var pc = period(prog, cut);
  var rows = await fetchAll(function () { return sb.from('concerns').select('prog,cutoff,status,station_id,user_id').in('prog', progs).neq('status', 'Draft'); });
  var nc = await fetchAll(function () { return sb.from('no_concern').select('*').in('prog', progs); });
  var hoUsers = g === 'SH' ? (must(await sb.from('profiles').select('id,name,email').eq('role', 'ho').eq('active', true).order('name')) || []) : [];
  var key = function (c) { return c.prog === 'HO' ? 'U' + c.user_id : 'S' + c.station_id; };
  function replied(start) { var w = {}; rows.forEach(function (c) { if (c.cutoff === start) w[key(c)] = 1; }); nc.forEach(function (x) { if (x.cutoff === start) w[x.owner] = 1; }); return w; }
  var who = S.stations.filter(function (s) { return s.active; }).map(function (s) { return { k: 'S' + s.id, label: s.name, sub: (g === 'SH' ? 'SSCC · ' : '') + s.grp }; }).concat(hoUsers.map(function (u) { return { k: 'U' + u.id, label: u.name || userLabel(u.email), sub: 'Head Office · ' + userLabel(u.email) }; }));
  who.forEach(function (w) { w.n = rows.filter(function (c) { return c.cutoff === cut && key(c) === w.k; }).length; w.nc = nc.filter(function (x) { return x.cutoff === cut && x.owner === w.k; })[0]; w.state = w.n ? 'sent' : (w.nc ? 'nc' : 'none'); });
  var rep = who.filter(function (w) { return w.state !== 'none'; }).length, days = S.set['dl_days_' + prog] || '2', tm = S.set['dl_time_' + prog] || '17:00', exEnd = D(now[1]); exEnd.setDate(exEnd.getDate() + (+days)); var t = tm.split(':'); exEnd.setHours(+t[0], +t[1]);
  var sm = semi();
  var h = '<div class="segtabs big"><a href="#/deadlines?g=CAP" class="' + (g === 'CAP' ? 'on' : '') + '">CAPAREL <small>weekly · Sun – Sat</small></a><a href="#/deadlines?g=SH" class="' + (g === 'SH' ? 'on' : '') + '">SSCC &amp; Head-Office Employees <small>' + e(semiText()) + '</small></a></div><div class="grid2">' +
    '<div class="card"><h3>Default deadline · ' + e(DLGROUP_NAME[g]) + '</h3><p class="muted small">Used for every cut-off that has no deadline of its own below.</p><form class="dlrule" id="rule"><input class="inp sm" type="number" name="days" min="0" max="60" value="' + e(days) + '"> <span>day(s) after the cut-off ends, at</span> <input class="inp sm" type="time" name="time" value="' + e(tm) + '"> <button class="btn sm red">Save</button></form>' +
    '<p class="muted small">Example: cut-off ' + e(plabel(now[0], now[1])) + ' → deadline <b>' + e(tshort(exEnd)) + '</b>.</p></div>' +
    (g === 'SH' ? '<div class="card"><h3>Twice-a-month cut-off days</h3><p class="muted small">For SSCC and Head-Office Employees. Now: <b>' + e(semiText()) + '</b> of the next month.</p><form class="dlrule" id="semi"><span>From the</span> <input class="inp sm" type="number" name="a" min="1" max="18" value="' + sm[0] + '"> <span>and from the</span> <input class="inp sm" type="number" name="b" min="11" max="28" value="' + sm[1] + '"> <button class="btn sm">Save</button></form></div>'
      : '<div class="card"><h3>CAPAREL weekly cut-off</h3><p class="muted small">Sunday to Saturday, the same as HR’s Attendance Processed. Upload it every week in <a href="#/attupload">HR Attendance Summary</a> so stations see it when they raise a concern.</p></div>') + '</div>' +
    '<div class="card flush"><div class="ch pad"><h3>' + e(DLGROUP_NAME[g]) + ' cut-offs</h3><button class="btn red sm" type="button" id="savedl">Save deadlines</button></div><div class="tw"><table class="t dl"><thead><tr><th>Cut-off</th><th>Deadline to raise</th><th>Status</th><th class="c">Raised</th><th class="c">Replied</th><th></th></tr></thead><tbody>' +
    list.map(function (pp) {
      var own = S.dl[prog + '|' + pp[0]], dl = deadline(prog, pp[0]), started = pp[0] <= today(), open = started && isOpen(prog, pp[0]), sub = rows.filter(function (c) { return c.cutoff === pp[0]; }).length, rp = Object.keys(replied(pp[0])).length;
      return '<tr class="' + (pp[0] === now[0] ? 'curr ' : '') + (pp[0] === cut ? 'sel' : '') + '"><td><b>' + e(plabel(pp[0], pp[1], true)) + '</b>' + (pp[0] === now[0] ? '<small>this cut-off</small>' : '') + '</td>' +
        '<td><input class="inp sm" type="datetime-local" data-cut="' + pp[0] + '" value="' + (own ? toLocalInput(new Date(own)) : '') + '"><small>' + (own ? 'Set by you' : 'Default: ' + e(dl ? tshort(dl) : 'none')) + '</small></td>' +
        '<td>' + (!started ? '<span class="badge b-draft">Upcoming</span>' : open ? '<span class="badge b-validated">Open</span><small>' + e(dueText(dl)) + '</small>' : '<span class="badge b-rejected">Closed</span>') + '</td><td class="c" data-l="Raised ">' + sub + '</td><td class="c" data-l="Replied ">' + rp + '/' + who.length + '</td>' +
        '<td class="nowrap"><a class="btn sm ghost" href="#/deadlines' + qs({ g: g, cut: pp[0] }) + '">Who replied</a>' + (own ? ' <button class="btn sm ghost" type="button" data-reset="' + pp[0] + '">Use default</button>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></div><p class="muted small pad">To extend a closed cut-off, type a later date and time, then Save deadlines. Clear a field to go back to the default.' + (g === 'SH' ? ' The same deadline applies to SSCC and Head-Office Employees.' : '') + '</p></div>' +
    '<form class="card dlrule" id="other"><b>Older cut-off?</b> <span>Any date in it</span> <input class="inp sm" type="date" name="day" max="' + today() + '" required> <span>→ open until</span> <input class="inp sm" type="datetime-local" name="until" required> <button class="btn sm">Set deadline</button></form>' +
    '<div class="card" id="who"><div class="ch"><h3>Who replied · ' + e(plabel(pc[0], pc[1], true)) + '</h3><span class="muted">' + rep + '/' + who.length + ' replied</span></div><div class="prog big"><i style="width:' + (who.length ? Math.round(rep / who.length * 100) : 0) + '%"></i></div>' +
    '<div class="segtabs" id="wtabs"><a href="#" class="on" data-w="none">Not yet <small>' + (who.length - rep) + '</small></a><a href="#" data-w="sent">With concerns <small>' + who.filter(function (w) { return w.state === 'sent'; }).length + '</small></a><a href="#" data-w="nc">No concern <small>' + who.filter(function (w) { return w.state === 'nc'; }).length + '</small></a></div>' +
    '<ul class="wholist">' + who.map(function (w) { return '<li data-k="' + w.state + '"' + (w.state === 'none' ? '' : ' hidden') + '><b>' + e(w.label) + '</b><small>' + e(w.sub) + '</small><span>' + (w.n ? w.n + ' raised' : w.nc ? 'No concern · ' + e(dtime(w.nc.at)) : 'No reply yet') + '</span></li>'; }).join('') + '</ul></div>';
  var pg = await page('Cut-offs & Deadlines', 'You set until when concerns can be raised', h);
  async function reload() { await loadBasics(); route(); }
  $('#rule', pg).onsubmit = async function (ev) { ev.preventDefault(); var f = ev.target, up = []; progs.forEach(function (p0) { up.push({ k: 'dl_days_' + p0, v: String(Math.max(0, Math.min(60, +f.days.value || 0))) }, { k: 'dl_time_' + p0, v: f.time.value || '17:00' }); }); await run('Saving…', async function () { must(await sb.from('settings').upsert(up)); }); flash('Default deadline for ' + e(DLGROUP_NAME[g]) + ' saved.'); reload(); };
  var se = $('#semi', pg); if (se) se.onsubmit = async function (ev) { ev.preventDefault(); var a = +se.a.value, b = +se.b.value; if (a < 1 || b > 28 || b - a < 10) return toast('Use a first day between 1 and 18 and a second day at least 10 days later (max 28).', true); if (!confirm('Change the cut-off days? Concerns already raised keep their cut-off.')) return; await run('Saving…', async function () { must(await sb.from('settings').upsert([{ k: 'semi_a', v: String(a) }, { k: 'semi_b', v: String(b) }])); }); flash('Twice-a-month cut-offs updated.'); reload(); };
  $('#savedl', pg).onclick = async function () {
    await run('Saving…', async function () { var ins = $$('input[data-cut]', pg);
      for (var i = 0; i < ins.length; i++) { var c0 = ins[i].dataset.cut, v = ins[i].value, had = S.dl[prog + '|' + c0];
        if (!v) { if (had) must(await sb.from('deadlines').delete().in('prog', progs).eq('cutoff', c0)); continue; }
        if (had && new Date(had).getTime() === new Date(v).getTime()) continue;
        must(await sb.from('deadlines').upsert(progs.map(function (p0) { return { prog: p0, cutoff: c0, deadline: new Date(v).toISOString(), updated_by: S.me.id }; }))); } });
    flash('Deadlines saved.'); reload();
  };
  $$('[data-reset]', pg).forEach(function (b) { b.onclick = async function () { await run('Saving…', async function () { must(await sb.from('deadlines').delete().in('prog', progs).eq('cutoff', b.dataset.reset)); }); reload(); }; });
  $('#other', pg).onsubmit = async function (ev) { ev.preventDefault(); var f = ev.target, pp = period(prog, f.day.value), t2 = new Date(f.until.value);
    await run('Saving…', async function () { must(await sb.from('deadlines').upsert(progs.map(function (p0) { return { prog: p0, cutoff: pp[0], deadline: t2.toISOString(), updated_by: S.me.id }; }))); });
    flash('Deadline for ' + e(DLGROUP_NAME[g]) + ' ' + e(plabel(pp[0], pp[1], true)) + ' set to ' + e(tshort(t2)) + '.'); await loadBasics(); go('deadlines', { g: g, cut: pp[0] }); };
  $$('#wtabs a', pg).forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); $$('#wtabs a', pg).forEach(function (x) { x.classList.remove('on'); }); a.classList.add('on'); $$('.wholist li', pg).forEach(function (li) { li.hidden = li.dataset.k !== a.dataset.w; }); }; });
};

/* ================= Attendance processed (upload) ================= */
PAGES.attupload = async function () {
  var weeks = must(await sb.from('att_weeks').select('*').order('week', { ascending: false })) || [], sq = (S.q.q || '').trim(), found = [];
  if (sq) { var pat = '%' + sq.replace(/[%,()]/g, ' ').trim() + '%'; found = must(await sb.from('attendance').select('emp_id,name,station_id,location,d,week,shift,card_in,card_out,work,late,ot,nd,ut,absent,halfday,paid,tags').or('name.ilike.' + pat + ',emp_id.ilike.' + pat).order('name').order('d', { ascending: false }).limit(400)) || []; }
  var srch = '<div class="card"><h3>🔍 Search a CAPAREL</h3><form class="filters" id="asf" style="margin:0"><input class="inp" type="search" name="q" value="' + e(sq) + '" placeholder="Type a name or employee ID…"><button class="btn">Search</button>' + (sq ? '<a class="btn ghost" href="#/attupload">Clear</a>' : '') + '</form>';
  if (sq) {
    var ppl = {}; found.forEach(function (r) { (ppl[r.emp_id] = ppl[r.emp_id] || { name: r.name, st: r.station_id, loc: r.location, rows: [] }).rows.push(r); });
    var ks = Object.keys(ppl);
    srch += !ks.length ? '<p class="muted">No CAPAREL matches “' + e(sq) + '” in the uploaded weeks.</p>' : ks.map(function (k) { var P = ppl[k]; return '<div class="attp"><div class="ch"><div><b>' + e(P.name) + '</b> <span class="muted small">' + e(k) + ' · ' + e((S.stById[P.st] || {}).name || P.loc) + '</span></div><span class="muted small">' + P.rows.length + ' day(s)</span></div><div class="tw"><table class="t as-t"><thead><tr><th>Date</th><th>Week</th><th>Shift</th><th>Card in</th><th>Card out</th><th>Work</th><th>Late</th><th>OT</th><th>UT</th><th>Paid</th><th>Check</th></tr></thead><tbody>' +
      P.rows.map(function (r) { var f = attFlags(r), x = D(r.d); return '<tr class="' + (f.length ? 'check' : '') + '"><td class="nowrap"><b>' + DAY[x.getDay()] + ', ' + e(md(r.d)) + '</b></td><td class="nowrap">' + e(plabelOf('CAP', r.week)) + '</td><td>' + e(r.shift) + '</td><td>' + e(String(r.card_in).slice(11)) + '</td><td>' + e(String(r.card_out).slice(11)) + '</td><td>' + (+r.work) + '</td><td>' + (+r.late) + '</td><td>' + (+r.ot) + '</td><td>' + (+r.ut) + '</td><td>' + e(r.paid) + '</td><td class="flags">' + (f.length ? f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') : '<span class="fl f-ok">OK</span>') + '</td></tr>'; }).join('') + '</tbody></table></div></div>'; }).join('') + (found.length >= 400 ? '<p class="muted small">Showing the first 400 days. Type more of the name to narrow it.</p>' : '');
  }
  srch += '</div>';
  var h = srch + '<div class="card upl"><h3>Import this week’s HR Attendance Summary Processed</h3><p class="muted">Upload HR’s file (for example <i>Attendance for October 18 – 24, 2026.xlsx</i>). The sheet with <b>Employee, Employee Name, Location, Target Date, Card In, Card Out</b> is read, with all its columns. When a CAPAREL station raises a concern and picks an employee, it sees that employee’s full attendance summary from this file, with the concern dates highlighted. Uploading the same week again replaces it.</p>' +
    '<label class="drop" id="attdrop"><input type="file" id="attfile" accept=".xlsx,.xls,.csv"><span class="di">⬆</span><b>Choose the Excel file</b><small>or drop it here</small></label><div id="attinfo" class="muted small"></div><div class="row"><button class="btn red" id="attgo" type="button" disabled>Upload &amp; publish</button><div class="progress hidden" id="attprog"><i></i></div></div></div>' +
    '<div class="card flush"><div class="tw"><table class="t"><thead><tr><th>Week</th><th class="c">Rows</th><th>Uploaded</th><th>Status</th><th></th></tr></thead><tbody>' +
    (weeks.length ? weeks.map(function (w) { return '<tr><td><b>' + e(plabel(w.week, w.week_end, true)) + '</b><small>' + e(w.file_name) + '</small></td><td class="c">' + (w.rows_count || 0).toLocaleString() + '</td><td>' + e(dtime(w.uploaded_at)) + '</td><td>' + (w.published ? '<span class="badge b-validated">Shown to stations</span>' : '<span class="badge b-draft">Hidden</span>') + '</td><td class="nowrap"><button class="btn sm ghost" data-tg="' + w.week + '" data-p="' + (w.published ? 1 : 0) + '">' + (w.published ? 'Hide' : 'Show') + '</button> <button class="btn sm ghost danger" data-rm="' + w.week + '">Remove</button></td></tr>'; }).join('') : '<tr><td colspan="5" class="empty">No week uploaded yet.</td></tr>') +
    '</tbody></table></div></div><form class="row muted small" id="keepf">Keep the latest <input class="inp sm" style="width:70px" type="number" name="keep" min="4" max="52" value="' + e(S.set.att_keep || 10) + '"> weeks (older weeks are removed to save space). <button class="btn sm ghost">Save</button></form>';
  var pg = await page('HR Attendance Summary Processed', 'CAPAREL · weekly from HR (HDI)', h);
  $('#asf', pg).onsubmit = function (ev) { ev.preventDefault(); go('attupload', { q: ev.target.q.value }); };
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
  var h = '<div class="segtabs big"><a href="#/users" class="' + (tab === 'st' ? 'on' : '') + '">Stations <small>' + stDone + '/' + S.stations.length + ' with a login</small></a><a href="#/users?tab=ho" class="' + (tab === 'ho' ? 'on' : '') + '">Head-Office Employees <small>' + others.filter(function (p) { return p.role === 'ho'; }).length + '</small></a></div>';
  if (res) h += '<div class="card creds"><h3>Done — ' + res.ok.length + ' saved' + (res.bad.length ? ', ' + res.bad.length + ' not saved' : '') + '</h3>' +
    (res.ok.length ? '<div class="tw"><table class="t"><thead><tr><th>Station / name</th><th>Email or username</th><th>Password</th><th>What changed</th></tr></thead><tbody>' + res.ok.map(function (r) { return '<tr><td><b>' + e(r.name) + '</b></td><td>' + e(r.login) + '</td><td class="mono">' + e(r.pass || '— unchanged —') + '</td><td>' + e(r.what) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="row"><button class="btn" type="button" id="resxl">⬇ Download this list (Excel)</button><span class="muted small">Passwords are shown only now. Send each station its own login and password.</span></p>' : '') +
    (res.bad.length ? '<div class="alert bad"><b>Not saved:</b><ul>' + res.bad.map(function (b) { return '<li>' + e(b) + '</li>'; }).join('') + '</ul></div>' : '') + '</div>';
  if (tab === 'st') {
    h += '<div class="row spread"><div class="alert info" style="flex:1;margin:0"><b>Only the logins you make here can sign in.</b> Give each station an email (or a simple username like <b>tuy</b>) and a password. Switch a login off to block it at once.</div><button class="btn red" type="button" id="addst">+ Add user</button></div>' +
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
    h += '<div class="row spread"><p class="muted" style="margin:0">Head-Office users raise concerns for Head-Office Employees. Payroll team members (admins) are listed here too.</p><button class="btn red" type="button" id="addho">+ Add user</button></div><details class="card add" id="hoadd"><summary><b>+ Make a login</b> <span class="muted small">Head-Office user or Payroll team member</span></summary><form class="fgrid" id="addf" style="margin-top:10px">' +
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
  var pg = await page('Users', 'Stations or Head-Office Employees · ' + prof.filter(function (p) { return p.active; }).length + ' active logins', h);
  var ah = $('#addho', pg); if (ah) ah.onclick = function () { var d = $('#hoadd', pg); d.open = true; d.scrollIntoView({ behavior: 'smooth' }); $('input[name=name]', d).focus(); };
  var as = $('#addst', pg); if (as) as.onclick = function () {
    var free = S.stations.filter(function (x) { return x.active && !byStation[x.id]; });
    var d = modal('Add a station user', '<form class="form" id="nsf"><label>Station<select class="inp" name="st"><option value="">Pick the station…</option>' + free.map(function (x) { return '<option value="' + x.id + '">' + e(x.name) + ' · ' + e(x.grp) + '</option>'; }).join('') + '<option value="new">＋ A new station (not in the list)</option></select></label>' +
      '<div class="fgrid hidden" id="nsnew"><label class="span2">New station name (No.-Name - CODE)<input class="inp" name="sname" placeholder="e.g. 123-Sample - RGI"></label><label>Company<input class="inp" name="scomp"></label><label>Group<select class="inp" name="sgrp">' + GROUPS.map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></label></div>' +
      '<label>Email or username<input class="inp" name="login" autocapitalize="none" spellcheck="false" required></label><label>Password (8+ characters)<input class="inp" name="pass" type="text" minlength="8" autocomplete="new-password" required></label>' +
      '<label class="ck"><input type="checkbox" name="must" checked> Ask to change the password at the first sign-in</label><div class="btnrow"><button class="btn red">Make login</button></div></form>');
    var f = $('#nsf', d);
    f.st.onchange = function () { $('#nsnew', d).classList.toggle('hidden', f.st.value !== 'new'); var x = S.stById[+f.st.value]; if (x && !f.login.value) f.login.value = slugName(x.name); };
    f.onsubmit = async function (ev) {
      ev.preventDefault(); if (!f.st.value) return toast('Pick the station.', true); if (f.pass.value.length < 8) return toast('The password needs at least 8 characters.', true);
      try {
        await run('Saving…', async function () {
          var sid = +f.st.value, sname;
          if (f.st.value === 'new') { var nm = f.sname.value.trim(), m = nm.match(/^\s*(\d+)/); if (nm.length < 3) throw new Error('Type the new station name.'); var ns = must(await sb.from('stations').insert({ name: nm, no: m ? +m[1] : null, code: (nm.split('-').pop() || '').trim().toUpperCase(), company: f.scomp.value.trim(), grp: f.sgrp.value, area: '', depot: '', active: true }).select('id').single()); sid = ns.id; sname = nm; await loadBasics(); }
          else sname = S.stById[sid].name;
          await makeLogin(f.login.value, f.pass.value, 'station', sid, sname, f.must.checked);
          S.userResult = { ok: [{ name: sname, login: userLabel(loginEmail(f.login.value)), pass: f.pass.value, what: 'New login' }], bad: [] };
        });
        d.close(); route();
      } catch (er) {}
    };
  };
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
  var all = await fetchAll(function () { return sb.from('employees').select('emp_id,name,position,company,station_id,seg').order('name'); }), q = (S.q.q || '').toLowerCase(), fs = S.q.seg || '', fst = S.q.st || '';
  var by = { CAPAREL: 0, SSCC: 0 }, nost = 0; all.forEach(function (x) { by[x.seg] = (by[x.seg] || 0) + 1; if (!x.station_id) nost++; });
  var list = all.filter(function (x) { return (!fs || x.seg === fs) && (!fst || String(x.station_id) === fst) && (!q || (x.name + ' ' + x.emp_id + ' ' + x.position + ' ' + ((S.stById[x.station_id] || {}).name || '')).toLowerCase().indexOf(q) >= 0); });
  var h = '<div class="kpis k3">' + kpi('Employees in the list', all.length.toLocaleString(), '', '', nost ? nost + ' without a matching station' : '') + kpi('CAPAREL', by.CAPAREL.toLocaleString()) + kpi('SSCC', (by.SSCC || 0).toLocaleString()) + '</div>' +
    '<div class="card"><h3>Update the active list</h3><p class="muted">Upload HR’s “Active as of …” Excel. The sheet with <b>Name, Company, Location, Full Name, Position Title</b> is read; employees in a sheet named <b>SSCC</b> are marked SSCC. This replaces the current list. Concerns already raised are not changed.</p>' +
    '<div class="row"><input class="inp" type="file" id="empfile" accept=".xlsx,.xls,.csv"><button class="btn red" id="empgo" type="button" disabled>Upload &amp; replace</button></div><p class="muted small" id="empmsg"></p></div>' +
    '<form class="filters" id="ef"><input class="inp" type="search" name="q" value="' + e(S.q.q || '') + '" placeholder="Find an employee by name, ID, position or station…"><select class="inp" name="seg"><option value="">CAPAREL &amp; SSCC</option><option' + (fs === 'CAPAREL' ? ' selected' : '') + '>CAPAREL</option><option' + (fs === 'SSCC' ? ' selected' : '') + '>SSCC</option></select>' +
    '<select class="inp" name="st"><option value="">All stations</option>' + S.stations.map(function (x) { return '<option value="' + x.id + '"' + (fst === String(x.id) ? ' selected' : '') + '>' + e(x.name) + '</option>'; }).join('') + '</select><button class="btn">Search</button></form>' +
    '<div class="card flush"><div class="tw"><table class="t"><thead><tr><th>#</th><th>Employee ID</th><th>Name</th><th>Position</th><th>Company</th><th>Station</th><th>Group</th></tr></thead><tbody>' + (list.length ? list.slice(0, 500).map(function (x, i) { return '<tr><td>' + (i + 1) + '</td><td class="mono">' + e(x.emp_id) + '</td><td><b>' + e(x.name) + '</b></td><td>' + e(x.position) + '</td><td>' + e(x.company) + '</td><td>' + e((S.stById[x.station_id] || {}).name || '') + '</td><td>' + pbadge(x.seg === 'SSCC' ? 'SSCC' : 'CAP') + '</td></tr>'; }).join('') : '<tr><td colspan="7" class="empty">No match.</td></tr>') + '</tbody></table></div></div><p class="muted small">' + list.length.toLocaleString() + ' employee(s)' + (list.length > 500 ? ' · first 500 shown, search to narrow' : '') + '.</p>';
  var pg = await page('Active List of Employees', 'Records of employees · used for the stations’ employee dropdown', h);
  $('#ef', pg).onsubmit = function (ev) { ev.preventDefault(); var f = ev.target; go('employees', { q: f.q.value, seg: f.seg.value, st: f.st.value }); };
  $$('#ef select', pg).forEach(function (x) { x.onchange = function () { $('#ef', pg).requestSubmit(); }; });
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
  var h = '<div class="grid2"><div class="card"><h3>Tagging · kinds of concern</h3><p class="muted small">One per line, in the order shown in the Raise form. Removing one hides it; old concerns keep their tagging.</p><form class="form" id="tf">' +
    '<label>CAPAREL<textarea class="inp" name="cap" rows="13">' + e(typesFor('CAP').join('\n')) + '</textarea></label><label>SSCC &amp; Head-Office Employees<textarea class="inp" name="sh" rows="5">' + e(typesFor('SSCC').join('\n')) + '</textarea></label><button class="btn red">Save</button></form></div>' +
    '<div class="card"><h3>About K-Pay</h3><dl class="facts one"><div><dt>Stations</dt><dd>' + S.stations.filter(function (s) { return s.active; }).length + ' active</dd></div><div><dt>CAPAREL cut-off</dt><dd>Weekly · Sunday to Saturday</dd></div><div><dt>SSCC &amp; Head Office cut-off</dt><dd>' + e(semiText()) + '</dd></div></dl>' +
    '<p class="muted small">Backups: on the free plan, export the tables from Supabase → Table Editor → Export to CSV once a month.</p></div></div>';
  var pg = await page('Settings', 'Payroll team', h);
  $('#tf', pg).onsubmit = async function (ev) {
    ev.preventDefault();
    function lines(v) { return Array.from(new Set(v.split(/\r?\n/).map(function (l) { return l.trim().slice(0, 120); }).filter(Boolean))); }
    var cap = lines(ev.target.cap.value), sh = lines(ev.target.sh.value);
    if (!cap.length || !sh.length) return toast('Keep at least one kind of concern in each list.', true);
    var clash = cap.filter(function (x) { return sh.indexOf(x) >= 0; }); if (clash.length) return toast('Use a different name in each list: ' + e(clash.join(', ')), true);
    await run('Saving…', async function () { must(await sb.from('concern_types').update({ active: false }).neq('id', 0));
      must(await sb.from('concern_types').upsert(cap.map(function (l, i) { return { name: l, sort: i + 1, active: true, grp: 'CAP' }; }).concat(sh.map(function (l, i) { return { name: l, sort: 100 + i, active: true, grp: 'SH' }; })), { onConflict: 'name', defaultToNull: false })); });
    await loadBasics(); flash('Tagging saved.'); route();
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
