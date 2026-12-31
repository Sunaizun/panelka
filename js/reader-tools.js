const here = () => {
  const a = R.items[R.i]?.p,
    b = R.items[R.i + 1]?.p ?? 1e9;
  return st.marks.find((m) => m.id === R.s.id && m.ch === R.c.n && m.p >= a && m.p < b);
};
let play = 0;
const stop = () => {
  cancelAnimationFrame(play);
  clearInterval(play);
  play = 0;
  $('pl').setAttribute('aria-pressed', false);
};
const start = () => {
  const k = { Slow: 0.6, Normal: 1, Fast: 1.8 }[st.speed];
  $('pl').setAttribute('aria-pressed', true);
  if (R.mode !== 'scroll') {
    play = setInterval(() => jump(R.i + 1, 1), (R.mode === 'panel' ? 4000 : 12000) / k);
    return;
  }
  let y = box.scrollTop,
    l = performance.now();
  const f = (n) => {
    if (Math.abs(y - box.scrollTop) > 3) y = box.scrollTop;
    y += Math.min(50, n - l) * 0.09 * k;
    l = n;
    box.scrollTop = y;
    play = requestAnimationFrame(f);
  };
  play = requestAnimationFrame(f);
};
const toc = () => {
  const m = st.marks.filter((x) => x.id === R.s.id);
  $('toc').innerHTML =
    `<h3>${tr('Contents')}</h3>${chList(R.s)}${m.length ? `<h3>${tr('Bookmarks')}</h3>${marks(m)}` : ''}`;
};
const step = (d) => {
  if (R.mode === 'scroll')
    box.scrollBy({ top: d * box.clientHeight * 0.8, behavior: still.matches ? 'instant' : 'smooth' });
  else jump(R.i + d, 1);
};
