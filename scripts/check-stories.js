// Checks every title and collection for mistakes that would break the site.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = path.join(__dirname, '..', 'stories');
const html = fs.readFileSync(path.join(dir, '..', 'index.html'), 'utf8');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'index.js');
const code = ['index.js', ...files].map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
const { STORIES, COLLECTIONS } = vm.runInNewContext(`${code}\n;({ STORIES, COLLECTIONS })`);

const errors = [];
const check = (ok, message) => ok || errors.push(message);
const ids = STORIES.map((s) => s.id);

for (const f of files) check(html.includes(`stories/${f}`), `${f}: no script tag in index.html`);
check(new Set(ids).size === ids.length, 'Two titles share an id');
for (const s of STORIES) {
  check(/^[a-z0-9]+$/.test(s.id), `${s.id}: ids may only use a-z and 0-9`);
  check(['Manga', 'Manhwa', 'Manhua', 'Comic'].includes(s.format), `${s.id}: unknown format`);
  check(['Ongoing', 'Complete'].includes(s.status), `${s.id}: unknown status`);
  check(s.chapters.length > 0, `${s.id}: has no chapters`);
  for (const c of s.chapters) {
    check((c.pages || c.panels || []).length > 0, `${s.id} chapter ${c.n}: has no pages`);
    for (const p of c.panels || []) {
      check(p.split('|').length === 3, `${s.id} chapter ${c.n}: bad panel "${p}"`);
    }
  }
}
for (const c of COLLECTIONS) {
  for (const id of c.ids) check(ids.includes(id), `Collection ${c.id}: unknown title "${id}"`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${STORIES.length} titles and ${COLLECTIONS.length} collections are fine`);
