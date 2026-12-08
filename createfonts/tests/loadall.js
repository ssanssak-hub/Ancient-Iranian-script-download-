// بارگذاری همهٔ ماژول‌های استودیو به ترتیب index.html (بدون DOM)
const fs = require('fs'), path = require('path');
const WEB = process.env.FS_WEB || path.join(__dirname, '..', 'web');
globalThis.window = undefined;
const html = fs.readFileSync(path.join(WEB, 'index.html'), 'utf8');
const UI_ONLY = /js\/(app|app2|advanced|pro|ultra|ultra2|ultra3|ultra4|ultrakit|ultra5|ultra6|ultra7|hub|preview)\.js$/;
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]).filter(s => !UI_ONLY.test(s));
for (const s of scripts) { try { (0, eval)(fs.readFileSync(path.join(WEB, s), 'utf8')); } catch (e) { console.error('LOAD FAIL', s, e.message); process.exit(1); } }
module.exports = globalThis.FS;
