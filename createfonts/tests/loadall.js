// بارگذاری ماژول‌های خالص استودیو در Node (بدون DOM): shapes + editor (+ cubic) برای تست‌های الگوریتمی
const fs = require('fs'), path = require('path');
const WEB = process.env.FS_WEB || path.join(__dirname, '..', 'web');
for (const f of ['macnames', 'sfnt', 'cff', 'export', 'shapes', 'editor', 'cubic']) {
  try { (0, eval)(fs.readFileSync(path.join(WEB, 'js', f + '.js'), 'utf8')); } catch (e) { if (f === 'shapes' || f === 'editor') throw e; }
}
module.exports = globalThis.FS;
