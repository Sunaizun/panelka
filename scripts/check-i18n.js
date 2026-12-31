// Finds interface text with no translation. Russian is the complete reference;
// other languages may be partly done, so their gaps are listed but do not fail.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');
const files = fs.readdirSync(path.join(root, 'i18n')).filter((f) => f.endsWith('.js') && f !== 'index.js');
const code = ['index.js', ...files].map((f) => read('i18n', f)).join('\n');
const I18N = vm.runInNewContext(`${code}\n;I18N`);

const used = new Set();
for (const f of fs.readdirSync(path.join(root, 'js'))) {
  for (const m of read('js', f).matchAll(/\btr\(\s*'([^']+)'/g)) used.add(m[1]);
}
const html = read('index.html');
for (const m of html.matchAll(/ data-t>([^<]+)</g)) used.add(m[1]);
for (const [tag] of html.matchAll(/<[^>]+ data-ta>/g)) {
  for (const m of tag.matchAll(/(?:aria-label|title|placeholder)="([^"]+)"/g)) used.add(m[1]);
}

let failed = false;
const reference = Object.keys(I18N.ru);
for (const [code, dict] of Object.entries(I18N)) {
  if (code === 'en') continue;
  const wanted = new Set([...used, ...reference]);
  const missing = [...wanted].filter((k) => !(k in dict));
  const broken = Object.keys(dict).filter(
    (k) => k.includes('{n}') && !JSON.stringify(dict[k]).includes('{n}'),
  );
  console.log(`${code}: ${wanted.size - missing.length} of ${wanted.size} translated`);
  for (const k of missing) console.log(`  missing: ${k}`);
  for (const k of broken) console.log(`  lost {n}: ${k}`);
  if (broken.length || (code === 'ru' && missing.length)) failed = true;
}
process.exit(failed ? 1 : 0);
