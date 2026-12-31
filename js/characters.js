const K = '#17122c';
/* one character, standing on y=0 */
const who = (c, e, full) => {
  const f = c.fit,
    sk = c.skin || '#f6cfae',
    S = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round"`;
  const eye = (d, y, s = 1) =>
    e === '_' || e === '+'
      ? [-d, d]
          .map(
            (x) =>
              `<path fill="none" ${S} stroke-linecap="round" d="M${x - 8 * s} ${y}q${8 * s} ${(e === '+' ? -9 : 8) * s} ${16 * s} 0"/>`,
          )
          .join('')
      : [-d, d]
          .map(
            (x) =>
              `<ellipse cx="${x}" cy="${y}" rx="${(e === '!' ? 9 : 7) * s}" ry="${(e === '!' ? 11 : e === '>' ? 6 : 9) * s}" fill="${e === '!' ? '#fff' : K}" ${S}/>` +
              (e === '!'
                ? `<circle cx="${x}" cy="${y}" r="${3 * s}" fill="${K}"/>`
                : `<circle cx="${x + 2.5 * s}" cy="${y - 3 * s}" r="${2.6 * s}" fill="#fff"/>`),
          )
          .join('');
  const brow = (d, y) =>
    e === '>'
      ? `<path ${S} stroke-width="5" d="M${-d - 10} ${y - 5}L${-d + 9} ${y + 4}M${d + 10} ${y - 5}L${d - 9} ${y + 4}"/>`
      : e === '-'
        ? `<path ${S} d="M${-d - 9} ${y + 3}L${-d + 8} ${y - 4}M${d + 9} ${y + 3}L${d - 8} ${y - 4}"/>`
        : '';
  const mouth = (y) =>
    ({
      '+': `<path fill="#a8324a" ${S} d="M-10 ${y - 3}h20q-2 13 -10 13t-10 -13z"/>`,
      '!': `<ellipse cy="${y + 4}" rx="7" ry="10" fill="#7a2036" ${S}/>`,
      '-': `<path fill="none" ${S} d="M-8 ${y + 4}q8 -8 16 0"/>`,
      '>': `<path fill="#fff" ${S} d="M-11 ${y - 2}h22v8h-22z"/>`,
    })[e] || `<path fill="none" ${S} d="M-7 ${y}q7 4 14 0"/>`;
  const body = `${c.cape ? `<path fill="${c.cape}" ${S} d="M-34 -62Q-100 -20 -92 ${full ? 70 : 0}H92Q100 -20 34 -62z"/>` : ''}${full ? `<path fill="${K}" d="M-32 40h26v46h-30zM6 40h26l4 46H6z"/>` : ''}<path fill="${f}" ${S} d="M-${full ? 48 : 72} ${full ? 48 : 4}Q-66 -62 -20 -66H20Q66 -62 ${full ? 48 : 72} ${full ? 48 : 4}z"/><path fill="${K}" opacity=".16" d="M18 -64Q64 -60 ${full ? 46 : 70} ${full ? 46 : 4}H${full ? 18 : 34}Q40 -30 18 -64z"/>`;
  if (c.kind === 'ghost')
    return (
      `<path fill="${f}" ${S} d="M-58 ${full ? 70 : 6}Q-70 -150 0 -158Q70 -150 58 ${full ? 70 : 6}l-20 -14l-18 14l-20 -14l-20 14l-18 -14z"/><path fill="#e8556d" ${S} d="M-74 -128Q-54 -204 0 -208Q54 -204 74 -128q-18 -14 -37 0q-18 -14 -37 0q-18 -14 -37 0q-18 -14 -37 0z"/><path ${S} d="M0 -208v-14"/>` +
      eye(20, -88) +
      brow(20, -108) +
      mouth(-62)
    );
  if (c.kind === 'beast')
    return (
      `<path fill="#fff3d0" ${S} d="M-46 -140q-34 -16 -30 -56q14 26 48 30zM46 -140q34 -16 30 -56q-14 26 -48 30z"/><path fill="${f}" ${S} d="M-86 ${full ? 70 : 6}Q-92 -160 0 -168Q92 -160 86 ${full ? 70 : 6}z"/><path fill="${K}" opacity=".15" d="M30 -162Q92 -140 84 ${full ? 68 : 5}H50Q66 -90 30 -162z"/><path fill="#fff" ${S} d="M-26 -58l6 -18l8 18zM12 -58l8 -18l6 18z"/>` +
      eye(28, -108, 1.3) +
      brow(28, -134) +
      mouth(-56)
    );
  if (c.kind === 'dragon')
    return (
      `<path fill="#fff" ${S} d="M-100 6q-22 -46 20 -56q-2 -40 42 -36q38 -28 78 0q44 -4 42 36q40 10 20 56z"/><path fill="#ffd449" ${S} d="M-30 -158q-10 -40 -44 -46q24 20 16 60zM30 -158q10 -40 44 -46q-24 20 -16 60z"/><path fill="${f}" ${S} d="M-56 -120Q-54 -172 0 -174Q54 -172 56 -120Q54 -84 34 -74Q30 -40 0 -40Q-30 -40 -34 -74Q-54 -84 -56 -120z"/><path fill="none" ${S} d="M-32 -62q-40 4 -58 -26M32 -62q40 4 58 -26"/><path fill="${K}" d="M-14 -70h7v6h-7zM7 -70h7v6h-7z"/>` +
      eye(27, -118, 1.1) +
      brow(27, -140) +
      mouth(-54)
    );
  if (c.kind === 'robot')
    return (
      body +
      `<path ${S} d="M0 -160v-24"/><circle cy="-188" r="8" fill="#ffd449" ${S}/><rect x="-54" y="-160" width="108" height="88" rx="22" fill="${f}" ${S}/><rect x="-41" y="-146" width="82" height="58" rx="14" fill="#cffff2" ${S}/>` +
      eye(19, -122, 0.9) +
      mouth(-100)
    );
  if (c.kind === 'horse')
    return (
      `<path fill="${f}" ${S} d="M-60 ${full ? 70 : 6}Q-50 -70 -26 -90H26Q50 -70 60 ${full ? 70 : 6}z"/><path fill="${f}" ${S} d="M-34 -166l-8 -44l28 26zM34 -166l8 -44l-28 26z"/><path fill="${f}" ${S} d="M-42 -150Q-40 -184 0 -186Q40 -184 42 -150L30 -70Q26 -44 0 -44Q-26 -44 -30 -70z"/><path fill="#c8352e" ${S} d="M-14 -188Q0 -206 14 -188L8 -138L0 -150L-8 -138z"/><path fill="${K}" opacity=".18" d="M16 -182Q40 -178 40 -150L29 -70Q26 -48 8 -46Q26 -110 16 -182z"/><path fill="${K}" d="M-16 -66h9v7h-9zM7 -66h9v7H7z"/>` +
      eye(25, -138, 0.95) +
      brow(25, -156)
    );
  const back = [
    '',
    `<path fill="${c.hc}" ${S} d="M-52 -72Q-62 -178 0 -180Q62 -178 52 -72z"/>`,
    `<path fill="${c.hc}" ${S} d="M-60 -18Q-66 -180 0 -182Q66 -180 60 -18z"/>`,
    `<circle cy="-184" r="21" fill="${c.hc}" ${S}/>`,
    `<path fill="${f}" ${S} d="M-60 -50Q-68 -190 0 -192Q68 -190 60 -50z"/>`,
    '',
  ][c.hair];
  const front = [
    `<path fill="${c.hc}" ${S} d="M-47 -112L-56 -146L-40 -148L-42 -174L-16 -168L2 -188L16 -168L42 -172L40 -148L56 -142L46 -112L34 -134L18 -124L4 -140L-12 -124L-28 -138z"/>`,
    `<path fill="${c.hc}" ${S} d="M-46 -112Q-48 -172 0 -172Q48 -172 46 -112Q30 -128 24 -142Q-8 -124 -46 -112z"/>`,
    `<path fill="${c.hc}" ${S} d="M-46 -100Q-50 -174 0 -174Q50 -174 46 -100Q40 -140 2 -152Q-36 -140 -46 -100z"/>`,
    `<path fill="${c.hc}" ${S} d="M-45 -116Q-46 -172 0 -172Q46 -172 45 -116Q20 -130 -4 -152Q-20 -126 -45 -116z"/>`,
    `<path fill="${c.hc}" ${S} d="M-36 -128Q-30 -164 0 -164Q30 -164 36 -128Q0 -146 -36 -128z"/>`,
    `<path fill="${c.hc}" ${S} d="M-42 -100Q-40 -58 0 -54Q40 -58 42 -100Q26 -88 0 -90Q-26 -88 -42 -100z"/><path fill="${c.hc}" ${S} d="M-46 -112q-6 -26 6 -36q4 22 2 36zM46 -112q6 -26 -6 -36q-4 22 -2 36z"/>`,
  ][c.hair];
  return (
    back +
    body +
    `<path fill="${sk}" ${S} d="M-12 -80h24v18q-12 10 -24 0z"/><path fill="${sk}" ${S} d="M-42 -122Q-42 -166 0 -166Q42 -166 42 -122Q40 -76 0 -70Q-40 -76 -42 -122z"/><path fill="#e2357a" opacity=".22" d="M-34 -98h13v6h-13zM21 -98h13v6H21z"/>` +
    (c.mask
      ? `<path fill="${f}" ${S} d="M-42 -128Q0 -108 42 -128L36 -100Q18 -92 0 -104Q-18 -92 -36 -100z"/>`
      : '') +
    front +
    (c.mask && '.->'.includes(e)
      ? [-18, 18].map((x) => `<ellipse cx="${x}" cy="-112" rx="9" ry="6" fill="#fff"/>`).join('')
      : '') +
    eye(18, -112, c.mask ? 0.65 : 1) +
    brow(18, -130) +
    mouth(c.hair === 5 ? -78 : -87)
  );
};
