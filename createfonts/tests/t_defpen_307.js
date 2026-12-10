/* منطق حافظهٔ قلم و قلم پیش‌فرض (بخش ۳.۰.۷ از app.js) با DOM ساختگی — node tests/t_defpen_307.js */
var fs = require('fs'), path = require('path'), vm = require('vm');
var src = fs.readFileSync(path.join(__dirname, '..', 'web', 'js', 'app.js'), 'utf8');
var a = src.indexOf('/* ---------- ۳.۰.۷: حافظهٔ قلم'), b = src.indexOf('function penButton(id, name)'); if (a < 0 || b < 0) { console.log('FAIL block not found'); process.exit(1); }
var block = src.slice(a, b), bad = 0; function chk(n, ok, x) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!ok) bad++; }
function mk(store, free, buttons) {
  var els = {}, timers = [], toasts = [], picked = [];
  function el(id) { return els[id] || (els[id] = { id: id, hidden: false, value: '', options: [], innerHTML: '', onclick: null, onchange: null, insertAdjacentHTML: function (w, h) { this.after = h; ['penRecent', 'pdMode', 'pdFixed', 'pdFixedBox', 'pdSetCur', 'pdForget'].forEach(function (i) { el(i); }); els.pdFixed.options = (h.match(/<option value="([^"]+)">/g) || []).map(function (m) { return { value: m.slice(15, -2) }; }).filter(function (o) { return buttons.indexOf(o.value) >= 0 || true; }); }, querySelector: function (sel) { var m = /data-t="([^"]+)"/.exec(sel); return m && buttons.indexOf(m[1]) >= 0 ? {} : null; }, querySelectorAll: function () { return []; } }); }
  var ed = { tool: 'select', isFree: function (t) { return free.indexOf(t) >= 0; }, brush: {} };
  var ctx = { ed: ed, $: el, T: function (a) { return a; }, toast: function (m) { toasts.push(m); }, penNames: {}, drawTools: buttons.map(function (k) { return [k, '', k, k]; }), lsGet: function (k) { return store[k] == null ? null : JSON.parse(JSON.stringify(store[k])); }, lsSet: function (k, v) { store[k] = JSON.parse(JSON.stringify(v)); }, savePrefs: function () { }, setTimeout: function (f) { timers.push(f); }, picked: picked, pickTool: function (n) { ed.tool = n; picked.push(n); ctx.notePen(n); } };
  vm.createContext(ctx); vm.runInContext(block + '\n;this.notePen=notePen;this.defaultPen=defaultPen;this.dp=dp;this.validPen=validPen;', ctx);
  return { ctx: ctx, ed: ed, els: els, timers: timers, toasts: toasts, picked: picked };
}
var pens = ['calli', 'leaf', 'petal', 'shell', 'pencil'], btns = pens.concat(['select']);
/* ۱) نخستین اجرا: قلمی در حافظه نیست، ابزار انتخاب می‌ماند */
var store = {}, w = mk(store, pens, pens); w.timers.forEach(function (f) { f(); });
chk('first run: no pen remembered -> stays on Select', w.picked.length === 0 && w.ed.tool === 'select');
/* ۲) استفاده از چند قلم: آخرین و فهرست اخیر ذخیره می‌شود */
w.ctx.pickTool('leaf'); w.ctx.pickTool('petal'); w.ctx.pickTool('leaf');
chk('last used remembered', store['fs.penDefault'].last === 'leaf' && store['fs.penDefault'].recent.join() === 'leaf,petal', JSON.stringify(store['fs.penDefault']));
/* ۳) باز کردن دوباره ویرایشگر: آخرین قلم خودکار انتخاب می‌شود */
var w2 = mk(store, pens, pens); w2.timers.forEach(function (f) { f(); }); chk('reopen: last pen auto-selected', w2.ed.tool === 'leaf');
chk('recent chips rendered', !w2.els.penRecent.hidden && /data-rc="petal"/.test(w2.els.penRecent.innerHTML));
/* ۴) قلم ثابت */
w2.els.pdFixed.value = 'shell'; w2.els.pdFixed.onchange(); w2.els.pdMode.value = 'fixed'; w2.els.pdMode.onchange();
var w3 = mk(store, pens, pens); w3.timers.forEach(function (f) { f(); }); chk('fixed pen wins over last used', store['fs.penDefault'].mode === 'fixed' && w3.ed.tool === 'shell');
/* ۵) غیرفعال */
w3.els.pdMode.value = 'off'; w3.els.pdMode.onchange(); var w4 = mk(store, pens, pens); w4.timers.forEach(function (f) { f(); }); chk('disabled: stays on Select', w4.ed.tool === 'select');
/* ۶) «قلم فعلی را پیش‌فرض کن» */
w4.ctx.pickTool('calli'); w4.els.pdSetCur.onclick(); chk('make current pen the default -> fixed', store['fs.penDefault'].mode === 'fixed' && store['fs.penDefault'].fixed === 'calli');
w4.ed.tool = 'select'; w4.els.pdSetCur.onclick(); chk('Select tool cannot become default', store['fs.penDefault'].fixed === 'calli' && /ابتدا/.test(w4.toasts[w4.toasts.length - 1]));
/* ۷) قلم حذف‌شده (دکمه ندارد) نادیده گرفته می‌شود */
store['fs.penDefault'] = { mode: 'last', last: 'cp_gone', recent: ['cp_gone', 'leaf'] }; var w5 = mk(store, pens.concat(['cp_gone']), pens); w5.timers.forEach(function (f) { f(); });
chk('deleted custom pen ignored', w5.ed.tool === 'select' && w5.els.penRecent.innerHTML.indexOf('cp_gone') < 0 && w5.els.penRecent.innerHTML.indexOf('leaf') >= 0);
/* ۸) انتخاب دستی کاربر قبل از تایمر محترم شمرده می‌شود */
store['fs.penDefault'] = { mode: 'last', last: 'leaf', recent: ['leaf'] }; var w6 = mk(store, pens, pens); w6.ed.tool = 'hand'; w6.timers.forEach(function (f) { f(); }); chk('user already chose a tool -> not overridden', w6.ed.tool === 'hand');
/* ۹) پاک‌کردن حافظه */
var w7 = mk(store, pens, pens); w7.els.pdForget.onclick(); chk('clear memory', store['fs.penDefault'].last == null && store['fs.penDefault'].recent.length === 0);
/* ۱۰) داده‌های خراب در localStorage */
store['fs.penDefault'] = { mode: 'weird', recent: 'x' }; var w8 = mk(store, pens, pens); chk('corrupt data falls back to last-used mode', w8.ctx.dp.mode === 'last' && Array.isArray(w8.ctx.dp.recent));
console.log(bad ? 'FAILED ' + bad : 'ALL PASS'); process.exit(bad ? 1 : 0);
