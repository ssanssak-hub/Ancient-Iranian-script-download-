/* منطق محض سازمان‌دهی قلم‌ها (۳.۰.۹): دسته‌بندی، جستجو، حافظهٔ تنظیمات هر قلم — node tests/t_penorg_309.js */
var vm = require('vm'), fs = require('fs'), path = require('path'), bad = 0;
function chk(n, ok, x) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!ok) bad++; }
var ctx = { console: console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'web', 'js', 'penorg.js'), 'utf8'), ctx);
var P = ctx.FS.penorg;
/* همهٔ ۴۰ ابزار برنامه در دسته‌ای قرار می‌گیرند و هر قلم دقیقاً در یک دسته است */
var app = fs.readFileSync(path.join(__dirname, '..', 'web', 'js', 'app.js'), 'utf8'), i = app.indexOf('var drawTools'), seg = app.slice(i, app.indexOf('FS.shapes.customList()', i));
var ids = []; seg.replace(/\['([a-z_0-9]+)', '[^']*', '[^']*'/g, function (m, id) { ids.push(id); });
chk('app registers 40 pen/tools', ids.length === 40, ids.length);
var seen = {}, dup = []; P.CATS.forEach(function (c) { (c[4] || []).forEach(function (id) { if (seen[id]) dup.push(id); seen[id] = c[0]; }); });
chk('no pen listed in two categories', dup.length === 0, dup.join());
var missing = ids.filter(function (id) { return !seen[id]; }); chk('every app pen belongs to a category', missing.length === 0, missing.join());
var ghost = Object.keys(seen).filter(function (id) { return ids.indexOf(id) < 0; }); chk('no category lists an unknown pen', ghost.length === 0, ghost.join());
chk('custom pens go to custom', P.catOf('cp_1234') === 'custom' && P.catOf('leaf') === 'nature' && P.catOf('mystery') === 'tools');
/* جستجو */
chk('matches by id', P.matches('leaf', 'قلم برگ', 'LEAF'));
chk('matches Persian label', P.matches('petal', 'قلم گلبرگ', 'گلبرگ'));
chk('ignores ZWNJ and Arabic ya/kaf', P.matches('nastaliq', 'قلم نستعلیق', 'نستعليق') && P.matches('kufic', 'قلم کوفی', 'كوفي'));
chk('ZWNJ-insensitive', P.matches('shell', 'قلم‌موی مرکب', 'قلمموی'));
chk('empty query matches all', P.matches('x', 'y', '  '));
chk('non-match', !P.matches('leaf', 'قلم برگ', 'zzz'));
/* حافظهٔ تنظیمات هر قلم */
var store = {}, brush = { size: 80, smooth: 2 }, s = P.makeSettings(store, brush, 2);
s.save('calli'); brush.size = 30; brush.smooth = 5; s.save('leaf');
chk('apply restores per pen', s.apply('calli') && brush.size === 80 && brush.smooth === 2);
chk('apply other pen', s.apply('leaf') && brush.size === 30 && brush.smooth === 5);
chk('unknown pen keeps current settings', s.apply('river') === false && brush.size === 30 && brush.smooth === 5);
brush.size = undefined; s.save('wave'); brush.size = 55; s.apply('wave'); chk('default size (undefined) round-trips', brush.size === undefined);
chk('store is JSON-safe', JSON.stringify(JSON.parse(JSON.stringify(store))) === JSON.stringify(store));
chk('reset forgets a pen', s.reset('leaf') === true && s.apply('leaf') === false && s.reset('leaf') === false);
console.log(bad ? 'FAILED ' + bad : 'ALL PASS'); process.exit(bad ? 1 : 0);
