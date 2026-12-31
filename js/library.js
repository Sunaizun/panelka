const marks = (l) =>
  `<ul class="ch">${l
    .filter((m) => get(m.id))
    .map(
      (m) =>
        `<li><a href="#r-${m.id}-${m.ch}" data-a="bm" data-v="${m.id}|${m.ch}|${m.p}"><b>${esc(get(m.id).title)}</b><span>${tr('Chapter {n}', { n: m.ch })}, ${tr(get(m.id).chapters.find((c) => c.n === m.ch)?.pages ? 'page {n}' : 'panel {n}', { n: m.p + 1 })}</span></a><button class="mr" data-a="unbm" data-v="${m.id}|${m.ch}|${m.p}">${tr('Remove')}</button></li>`,
    )
    .join('')}</ul>`;
const chList = (s) => {
  const p = prog(s);
  return `<ol class="ch">${s.chapters
    .map((c) => {
      const d = p && p.done.includes(c.n);
      return `<li><a href="#r-${s.id}-${c.n}" ${R && R.s === s && R.c === c ? 'aria-current="true"' : ''}><span>${c.n}</span><b>${esc(c.name)}</b><span>${d ? tr('Finished') : p && p.ch === c.n && p.at ? tr('{n}% read', { n: Math.round(p.at * 100) }) : c.pages ? tr('{n} pages', { n: c.pages.length }) : tr('{n} panels', { n: c.panels.length })}</span></a>${s === own ? '' : `<button class="mr" data-a="read" data-v="${s.id}|${c.n}">${d ? tr('Mark unread') : tr('Mark read')}</button>`}</li>`;
    })
    .join('')}</ol>`;
};
const library = () => {
  const g = going(),
    sv = st.saved.map(get).filter(Boolean),
    d = STORIES.filter((s) => part(s) >= 100),
    sec = (t, l, go) =>
      l.length
        ? `<h2 style="margin:36px 0 18px">${tr(t)}</h2><div class="grid">${l.map((s) => card(s, go)).join('')}</div>`
        : '';
  $('v-library').innerHTML =
    `<h1 style="font-size:clamp(32px,4vw,46px)">${tr('Library')}</h1>` +
    (sec('Reading now', g, 1) +
      sec('Saved', sv) +
      sec('Finished', d) +
      (st.marks.length ? `<h2 style="margin:36px 0 0">${tr('Bookmarks')}</h2>${marks(st.marks)}` : '') ||
      `<div class="none" style="margin-top:24px"><h3>${tr('Nothing here yet')}</h3><p>${tr('Stories you start or save show up here, on this browser.')}</p><a class="b f" href="#catalog">${tr('Browse the catalog')}</a></div>`);
};
