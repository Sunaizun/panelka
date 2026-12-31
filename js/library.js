const marks = (l) =>
  `<ul class="ch">${l
    .filter((m) => get(m.id))
    .map(
      (m) =>
        `<li><a href="#r-${m.id}-${m.ch}" data-a="bm" data-v="${m.id}|${m.ch}|${m.p}"><b>${esc(get(m.id).title)}</b><span>Chapter ${m.ch}, ${get(m.id).chapters.find((c) => c.n === m.ch)?.pages ? 'page' : 'panel'} ${m.p + 1}</span></a><button class="mr" data-a="unbm" data-v="${m.id}|${m.ch}|${m.p}">Remove</button></li>`,
    )
    .join('')}</ul>`;
const chList = (s) => {
  const p = prog(s);
  return `<ol class="ch">${s.chapters
    .map((c) => {
      const d = p && p.done.includes(c.n);
      return `<li><a href="#r-${s.id}-${c.n}" ${R && R.s === s && R.c === c ? 'aria-current="true"' : ''}><span>${c.n}</span><b>${esc(c.name)}</b><span>${d ? 'Read' : p && p.ch === c.n && p.at ? `${Math.round(p.at * 100)}% read` : c.pages ? c.pages.length + ' pages' : c.panels.length + ' panels'}</span></a>${s === own ? '' : `<button class="mr" data-a="read" data-v="${s.id}|${c.n}">${d ? 'Mark unread' : 'Mark read'}</button>`}</li>`;
    })
    .join('')}</ol>`;
};
const library = () => {
  const g = going(),
    sv = st.saved.map(get).filter(Boolean),
    d = STORIES.filter((s) => part(s) >= 100),
    sec = (t, l, go) =>
      l.length
        ? `<h2 style="margin:36px 0 18px">${t}</h2><div class="grid">${l.map((s) => card(s, go)).join('')}</div>`
        : '';
  $('v-library').innerHTML =
    `<h1 style="font-size:clamp(32px,4vw,46px)">Library</h1>` +
    (sec('Reading now', g, 1) +
      sec('Saved', sv) +
      sec('Finished', d) +
      (st.marks.length ? `<h2 style="margin:36px 0 0">Bookmarks</h2>${marks(st.marks)}` : '') ||
      '<div class="none" style="margin-top:24px"><h3>Nothing here yet</h3><p>Stories you start or save show up here, on this browser.</p><a class="b f" href="#catalog">Browse the catalog</a></div>');
};
