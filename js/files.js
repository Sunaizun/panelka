/* ---- your own files ---- */
const natural = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }),
  pic = /\.(jpe?g|png|gif|webp|avif|bmp)$/i;
const zipLib = () =>
  window.JSZip
    ? Promise.resolve()
    : new Promise((y, n) => {
        const s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
        s.onload = y;
        s.onerror = n;
        document.head.append(s);
      });
$('files').addEventListener('change', async (e) => {
  const fs = [...e.target.files].sort(natural);
  e.target.value = '';
  if (!fs.length) return;
  $('fmsg').textContent = tr('Opening…');
  try {
    let out = [];
    for (const f of fs) {
      if (/\.(cbz|zip)$/i.test(f.name)) {
        await zipLib();
        const z = await JSZip.loadAsync(f);
        for (const x of Object.values(z.files)
          .filter((x) => !x.dir && pic.test(x.name) && !x.name.includes('__MACOSX'))
          .sort(natural)) {
          const m = x.name.split('.').pop().toLowerCase();
          out.push(new Blob([await x.async('arraybuffer')], { type: 'image/' + (m === 'jpg' ? 'jpeg' : m) }));
        }
      } else if (f.type.startsWith('image/')) out.push(f);
    }
    if (!out.length) {
      $('fmsg').textContent = tr('No page images found. Choose a CBZ, a ZIP or image files.');
      return;
    }
    if (own) own.chapters[0].pages.forEach((u) => URL.revokeObjectURL(u));
    own = {
      id: 'myfile',
      title: fs[0].name.replace(/\.[^.]+$/, ''),
      chapters: [{ n: 1, name: '', pages: out.map((b) => URL.createObjectURL(b)) }],
    };
    $('fmsg').textContent = '';
    if (location.hash === '#r-myfile-1') route();
    else location.hash = 'r-myfile-1';
  } catch {
    $('fmsg').textContent = tr('That file could not be opened. Check that it is a CBZ or ZIP and try again.');
  }
});
