/* ---- language ---- */
const lang = () => {
  const l = st.lang || (navigator.language || 'en').slice(0, 2);
  return I18N[l] ? l : 'en';
};
const tr = (key, vars = {}) => {
  let s = I18N[lang()][key] ?? key;
  if (typeof s === 'object') s = s[new Intl.PluralRules(lang()).select(vars.n)] ?? s.other ?? s.many ?? key;
  return s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
};
/* data-t translates an element's text, data-ta its label, tooltip and placeholder */
const ATTRS = ['aria-label', 'title', 'placeholder'];
const translatePage = () => {
  document.documentElement.lang = lang();
  document.querySelectorAll('[data-t]').forEach((e) => {
    e.dataset.t ||= e.textContent;
    e.textContent = tr(e.dataset.t);
  });
  document.querySelectorAll('[data-ta]').forEach((e) => {
    e.source ||= Object.fromEntries(
      ATTRS.filter((a) => e.hasAttribute(a)).map((a) => [a, e.getAttribute(a)]),
    );
    for (const a in e.source) e.setAttribute(a, tr(e.source[a]));
  });
};
translatePage();
