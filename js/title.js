const titlePage = (s) => {
  const p = prog(s),
    n = nextCh(s),
    sv = st.saved.includes(s.id),
    label = !p ? 'Start reading' : part(s) >= 100 ? 'Read again' : `Continue chapter ${n}`;
  const like = STORIES.filter((x) => x !== s)
    .map((x) => [x, x.mood.filter((m) => s.mood.includes(m)).length * 2 + (x.format === s.format)])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2);
  $('v-title').innerHTML =
    `<section class="th"><div class="w">${cover(s)}<div class="info"><h1>${esc(s.title)}</h1><p style="font-size:18px">${esc(s.about)}</p><div class="row"><a class="b f" href="#r-${s.id}-${n}">${label}</a><button class="b" data-a="save" data-v="${s.id}" aria-pressed="${sv}">${sv ? 'Saved' : 'Save'}</button></div><div class="stars" role="group" aria-label="Your rating"><span>Your rating</span>${[1, 2, 3, 4, 5].map((n) => `<button data-a="rate" data-v="${s.id}|${n}" class="${n <= (st.rate[s.id] || 0) ? 'on' : ''}" aria-label="${n} of 5" aria-pressed="${n === st.rate[s.id]}"><svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.700 6.800-.8z"/></svg></button>`).join('')}</div><dl class="facts">${[
      ['Kind', s.format],
      ['Reads', s.tall ? 'Scrolling down' : s.rtl ? 'Right to left' : 'Left to right'],
      ['Genre', s.genre.join(', ')],
      ['Mood', s.mood.join(', ')],
      ['Status', s.status],
    ]
      .map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`)
      .join('')}</dl></div></div></section>
 <section class="w sec tb"><div><h2>Chapters</h2>${chList(s)}</div><div><h2>Similar stories</h2><div class="pair" style="margin-top:18px">${like.map((x) => card(x[0])).join('')}</div></div></section>`;
};
