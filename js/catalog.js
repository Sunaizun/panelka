const catalog = () => {
  const f = st.f,
    g = f.g || {},
    q = $('hs').value.trim().toLowerCase();
  $('filters').innerHTML =
    `<div class="row"><span>${tr('Kind')}</span>${chips('kind', ['Any', ...KINDS], f.kind || 'Any')}</div><div class="row"><span>${tr('Mood')}</span>${chips('fm', MOODS, f.mood || 'Any')}</div><div class="row"><span>${tr('Status')}</span>${chips('stat', ['Any', 'Ongoing', 'Complete'], f.stat || 'Any')}</div><div class="row"><span>${tr('Genre')}</span>${GEN()
      .map(
        ([x]) =>
          `<button class="c" data-a="gen" data-v="${esc(x)}" data-s="${g[x] || 0}" aria-label="${esc(tr(x))}${['', ', ' + tr('included'), ', ' + tr('excluded')][g[x] || 0]}">${esc(tr(x))}</button>`,
      )
      .join(
        '',
      )}</div><p style="font-size:14px;color:var(--soft)">${tr('Genres: tap once to include, twice to exclude, three times to clear.')}</p>`;
  $('view').innerHTML = chips('view', ['Grid', 'List'], st.view);
  const ok = (v, t) => !v || v === 'Any' || t(v),
    l = STORIES.filter(
      (s) =>
        ok(f.kind, (v) => s.format === v) &&
        ok(f.mood, (v) => s.mood.includes(v)) &&
        ok(f.stat, (v) => s.status === v) &&
        (!q || match(q)(s)) &&
        Object.entries(g).every(([x, v]) => !v || s.genre.includes(x) === (v === 1)),
    );
  if ($('sort').value === 'az') l.sort((a, b) => a.title.localeCompare(b.title));
  if ($('sort').value === 'long') l.sort((a, b) => b.chapters.length - a.chapters.length);
  $('count').textContent = tr('{n} titles', { n: l.length }) + (q ? `: “${$('hs').value.trim()}”` : '');
  const ls = st.view === 'List';
  $('list').className = ls ? '' : 'grid';
  $('list').innerHTML = l.map((s) => (ls ? row(s) : card(s))).join('');
  if (!l.length)
    $('list').innerHTML =
      `<div class="none" style="grid-column:1/-1"><h3>${tr('No titles match')}</h3><p>${tr('Try a shorter search or remove a filter.')}</p><button class="b" data-a="clear">${tr('Clear filters')}</button></div>`;
};
