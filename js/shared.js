/* ---- pages ---- */
const MOODS = ['Any', 'Warm', 'Funny', 'Tense', 'Strange'],
  KINDS = ['Manga', 'Manhwa', 'Manhua', 'Comic'];
let mood = 'Any';
const chN = (s) => tr('{n} chapters', { n: s.chapters.length });
const prog = (s) => st.prog[s.id],
  part = (s) => {
    const p = prog(s);
    return p
      ? Math.round(((p.done.length + (p.done.includes(p.ch) ? 0 : p.at || 0)) / s.chapters.length) * 100)
      : 0;
  };
const nextCh = (s) => {
  const p = prog(s);
  if (!p) return 1;
  if (!p.done.includes(p.ch)) return p.ch;
  return p.ch < s.chapters.length ? p.ch + 1 : 1;
};
const card = (s, go) =>
  `<a class="card" href="#${go ? `r-${s.id}-${nextCh(s)}` : 't-' + s.id}">${cover(s)}<b>${esc(s.title)}</b><small>${go ? tr('Chapter {n}', { n: nextCh(s) }) : `${tr(s.format)}, ${chN(s)}`}</small>${prog(s) ? `<span class="bar" role="img" aria-label="${tr('{n}% read', { n: part(s) })}"><i style="width:${part(s)}%"></i></span>` : ''}</a>`;
const chips = (n, list, on) =>
  list
    .map((x) => `<button class="c" data-a="${n}" data-v="${x}" aria-pressed="${x === on}">${tr(x)}</button>`)
    .join('');
const going = () => STORIES.filter((s) => prog(s) && part(s) < 100).sort((a, b) => prog(b).t - prog(a).t);
const lights = () => {
  $('moods').innerHTML = chips('mood', MOODS, mood);
  document
    .querySelectorAll('#block [data-id]')
    .forEach((c) => c.classList.toggle('off', mood !== 'Any' && !get(c.dataset.id).mood.includes(mood)));
};
const WAY = {
  Manga: ['Right to left, page by page', 'M150 37H56M74 21L56 37L74 53'],
  Manhwa: ['One long strip, scrolled down', 'M100 8V64M84 48L100 64L116 48'],
  Manhua: ['In colour, scrolled down', 'M100 8V64M84 48L100 64L116 48'],
  Comic: ['Left to right, page by page', 'M50 37H144M126 21L144 37L126 53'],
};
