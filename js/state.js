const $ = (i) => document.getElementById(i),
  esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';');
/* what this browser remembers */
let R = null,
  goP = null,
  st = {
    saved: [],
    prog: {},
    mode: {},
    dir: {},
    bg: 'Dark',
    col: 'Medium',
    f: {},
    rate: {},
    marks: [],
    view: 'Grid',
    speed: 'Normal',
    theme: '',
    lang: '',
  };
try {
  st = { ...st, ...JSON.parse(localStorage.panelka || '{}') };
} catch {}
const keep = () => {
  try {
    localStorage.panelka = JSON.stringify(st);
  } catch {}
};
const all = () => (own ? [...STORIES, own] : STORIES),
  get = (id) => all().find((s) => s.id === id);
let own = null;
const SETS = typeof COLLECTIONS === 'undefined' ? [] : COLLECTIONS;
const dark = () =>
    st.theme
      ? st.theme === 'dark'
      : (document.documentElement.dataset.theme ||
          (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : '')) === 'dark',
  paint = () => (document.documentElement.style.colorScheme = st.theme);
paint();
