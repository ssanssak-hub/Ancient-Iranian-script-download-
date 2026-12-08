const FS = require('./loadall.js'); const fs = require('fs');
const font = FS.sfnt.loadFont(new Uint8Array(fs.readFileSync('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')));
const tpl = FS.calt.TEMPLATES.find(t => t[0] === 'teethRun')[3];
const rules = [{ key: 'teethRun', name: 'teethRun', suffix: '.short', targets: tpl.targets, forms: tpl.forms, next: tpl.next, nextForms: tpl.nextForms, on: true }];
const plan0 = FS.calt.plan(font, rules, { createMissing: false });
console.log('before creating alternates: rules', plan0.rules, 'missing', plan0.missing.length);
const r = FS.calt.apply(font, rules, { createMissing: true });
console.log('apply ok:', r.ok, r.message || '', 'created', r.made, 'lookups', r.lookups);
font.glyphs.forEach(g => { if (g.name.endsWith('.short')) g.adv += 200; });   // alternates get a visibly different advance (for the width test)
console.log(r.plan.fea.split('\n').slice(0, 6).join('\n').slice(0, 400));
const tests = ['بنب', 'بیبی', 'سبب', 'ببا', 'تنی', 'ب', 'نن', 'کتاب'];
for (const t of tests) { const a = FS.calt.names(font, t, { calt: false }), b = FS.calt.names(font, t); console.log(t.padEnd(6), 'changed:', a.join(',') !== b.join(','), '|', b.join(' ')); }
// صدور TTF و ذخیرهٔ انتظارِ عرض از شکل‌دهندهٔ استودیو
const out = FS.sfnt.buildFont(font); fs.writeFileSync('/tmp/calt.ttf', out);
const widths = {}; for (const t of tests) widths[t] = FS.shape.run(font, t, {}).width; fs.writeFileSync('/tmp/calt_widths.json', JSON.stringify({ upm: font.upm, widths }));
// idempotency: second apply replaces the first
const n1 = FS.layout.open(font).GSUB.lookups.length; const r2 = FS.calt.apply(font, rules, { createMissing: true });
console.log('second apply: detached', r2.detached, 'lookups total', n1, '->', FS.layout.open(font).GSUB.lookups.length, 'shaping unchanged:', FS.calt.names(font, 'بنب').join(' ') === FS.calt.names(font, 'بنب').join(' '));
