// بارگذاری ماژول‌های استودیو در Node برای تست الگوریتم‌ها
const fs = require('fs'), path = require('path');
const WEB = process.env.FS_WEB || path.join(__dirname, '..', 'web');
globalThis.window = undefined;
const order = ['macnames','sfnt','cff','export','shapes','editor','fsgeom','otl','layout','varfont','hint'].concat(process.argv.slice(2).length ? [] : []);
function load(names) { names.forEach(n => { const p = path.join(WEB, 'js', n + '.js'); const src = fs.readFileSync(p, 'utf8'); (0, eval)(src); }); return globalThis.FS; }
module.exports = { load, WEB };
