const GEN = () =>
  Object.entries(STORIES.flatMap((s) => s.genre).reduce((a, g) => ((a[g] = (a[g] || 0) + 1), a), {})).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );
const setCard = (c) => {
  const l = c.ids.map(get).filter(Boolean);
  return `<a class="set" href="#c-${c.id}"><span class="fan">${l.slice(0, 3).map(cover).join('')}</span><h3>${esc(c.name)}</h3><p>${tr('{n} titles', { n: l.length })}. ${esc(c.about)}</p></a>`;
};
let tab = '';
const shelf = () => {
  const g = going(),
    T = {
      ...(g.length ? { 'Continue reading': g.map((s) => card(s, 1)) } : {}),
      'Latest chapters': [...STORIES]
        .sort((a, b) => b.chapters.length - a.chapters.length)
        .map((s) => {
          const c = s.chapters.at(-1);
          return `<a class="card" href="#r-${s.id}-${c.n}">${cover(s)}<b>${esc(s.title)}</b><small>${tr('Chapter {n}', { n: c.n })}: ${esc(c.name)}</small></a>`;
        }),
      'Complete stories': STORIES.filter((s) => s.status === 'Complete').map((s) => card(s)),
    };
  if (!T[tab]) tab = Object.keys(T)[0];
  $('tabs').innerHTML = Object.keys(T)
    .map(
      (k) => `<button role="tab" data-a="tab" data-v="${k}" aria-selected="${k === tab}">${tr(k)}</button>`,
    )
    .join('');
  $('shelf').innerHTML = T[tab].join('');
  $('shelf').scrollLeft = 0;
};
const collections = (id) => {
  const c = SETS.find((x) => x.id === id);
  $('v-collections').innerHTML = c
    ? `<a href="#collections">${tr('All collections')}</a><h1 style="font-size:clamp(30px,4vw,46px);margin:14px 0 10px">${esc(c.name)}</h1><p>${esc(c.about)}</p><div style="margin-top:26px">${c.ids.map(get).filter(Boolean).map(row).join('')}</div>`
    : `<h1 style="font-size:clamp(30px,4vw,46px)">${tr('Collections')}</h1><div class="sets">${SETS.map(setCard).join('')}</div>`;
};
const row = (s) =>
  `<div class="li"><a href="#t-${s.id}" tabindex="-1" aria-hidden="true">${cover(s)}</a><div><h3><a href="#t-${s.id}">${esc(s.title)}</a></h3><small>${tr(s.format)}, ${tr(s.status).toLowerCase()}, ${chN(s)}</small><p>${esc(s.about)}</p><small>${s.genre.map((x) => esc(tr(x))).join(', ')}</small></div><a class="b f" href="#r-${s.id}-${nextCh(s)}">${prog(s) && part(s) < 100 ? tr('Continue') : tr('Read')}</a></div>`;
const match = (q) => (s) =>
  [s.title, ...[s.format, ...s.genre, ...s.mood].flatMap((x) => [x, tr(x)])]
    .join(' ')
    .toLowerCase()
    .includes(q);
const home = () => {
  const cells = STORIES.slice(0, 8).map(
    (s) =>
      `<a class="cell" data-id="${s.id}" href="#t-${s.id}"><span class="win">${s.cast ? art(s, s.scene, Object.keys(s.cast).length > 1 ? 'A.B.' : 'A.', 450, 'w' + s.id) : cover(s)}</span><span class="sill"></span><b>${esc(s.title)}</b><small>${tr(s.format)}</small></a>`,
  );
  cells.splice(
    7,
    0,
    `<button class="cell door" data-a="rand"><span class="win"><i></i></span><span class="sill"></span><b>${tr('Surprise me')}</b><small>${tr('Opens a random story')}</small></button>`,
  );
  $('block').innerHTML = cells.join('');
  lights();
  shelf();
  $('sets').innerHTML = SETS.map(setCard).join('');
  $('gen').innerHTML = GEN()
    .map(
      ([g, n]) =>
        `<button class="c" data-a="goto" data-v="${esc(g)}">${esc(tr(g))}<span>${n}</span></button>`,
    )
    .join('');
  $('kinds').innerHTML = KINDS.map(
    (k) =>
      `<div><svg class="way" viewBox="0 0 200 74" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path fill="var(--field)" d="M0 0H200V74H0z"/><path fill="none" stroke="#e2357a" stroke-width="8" d="${WAY[k][1]}"/></svg><h3>${tr(k === 'Comic' ? 'Comics' : k)}</h3><p>${tr(WAY[k][0])}</p><div class="pair">${STORIES.filter(
        (s) => s.format === k,
      )
        .slice(0, 2)
        .map((s) => card(s))
        .join('')}</div></div>`,
  ).join('');
};
