let tick = 0;
box.addEventListener('scroll', () => {
  if (tick || !R) return;
  tick = requestAnimationFrame(() => {
    tick = 0;
    if (!R) return;
    let i = 0;
    if (R.mode === 'scroll') {
      const y = box.scrollTop + box.clientHeight * 0.4;
      [...box.children].forEach((e, j) => {
        if (e.offsetTop <= y) i = j;
      });
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 4) i = R.items.length;
    } else i = Math.round(Math.abs(box.scrollLeft) / box.clientWidth);
    if (i !== R.i) mark(i);
  });
});
const ro = new ResizeObserver(() => {
  if (!R || !box.clientWidth) return;
  if (R.mode === 'panel' && box.clientWidth > box.clientHeight !== R.land) return draw();
  size();
  if (R.mode !== 'scroll') jump(R.i);
});
ro.observe(box);
box.addEventListener('click', (e) => {
  if (e.target.closest('a,button')) return;
  if (!$('set').hidden || !$('toc').hidden) return ($('set').hidden = $('toc').hidden = true);
  if (play) return stop();
  const x = (e.clientX - box.getBoundingClientRect().left) / box.clientWidth;
  if (R.mode !== 'scroll' && (x < 0.3 || x > 0.7))
    return step((x > 0.7 ? 1 : -1) * (R.dir === 'rtl' ? -1 : 1));
  $('reader').classList.toggle('bare');
});
$('seek').addEventListener('input', (e) => jump(+e.target.value));
addEventListener('keydown', (e) => {
  if (!R) {
    if (e.key === '/' && !e.target.closest('input')) {
      e.preventDefault();
      $('hs').focus();
    }
    return;
  }
  if (e.target.matches('input,select')) return;
  const f = R.dir === 'rtl' && R.mode !== 'scroll' ? -1 : 1,
    k =
      { ArrowRight: f, ArrowLeft: -f, ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1 }[e.key] ||
      (e.key === ' ' && !e.target.closest('button,a') ? 1 : 0);
  if (k) {
    e.preventDefault();
    step(k);
  }
  if (e.key === 'Escape')
    $('set').hidden && $('toc').hidden
      ? (location.hash = $('rback').hash)
      : ($('set').hidden = $('toc').hidden = true);
});
