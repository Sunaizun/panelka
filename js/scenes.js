/* ---- drawing: every scene is H=300 and any width ---- */
const rnd = (s) => {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt()) | 0;
  return () => ((h = (Math.imul(h ^ (h >>> 15), 1597334677) + 12345) | 0) >>> 0) / 4294967296;
};
let uid = 0;
const hills = (W, y, a, c, r) => {
  let d = `M0 300V${y}`;
  for (let x = 0; x < W; x += 100) d += `q50 ${-a * (0.4 + r())} 100 0`;
  return `<path fill="${c}" d="${d}V300z"/>`;
};
const peaks = (W, y, a, c, l, r) => {
  let o = '';
  for (let x = -60; x < W + 60; x += 95) {
    const h = a * (0.6 + r() * 0.6),
      m = x + 70;
    o += `<path fill="${c}" d="M${x - 30} 300L${m} ${y - h}L${x + 190} 300z"/><path fill="${l}" opacity=".5" d="M${m} ${y - h}l-22 ${h * 0.3}l14 -6l10 10l12 -10l12 6z"/>`;
  }
  return o;
};
const sky = (W, p) => {
  const g = 'g' + uid++;
  return `<defs><linearGradient id="${g}" x2="0" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs><path fill="url(#${g})" d="M0 0H${W}V300H0z"/>`;
};
const blocks = (W, y, c, l, r) => {
  let o = '';
  for (let x = -10; x < W; ) {
    const w = 46 + r() * 44,
      h = 60 + r() * 110;
    o += `<path fill="${c}" d="M${x} ${y - h + 60}h${w}V300h${-w}z"/>`;
    for (let i = x + 9; i < x + w - 10; i += 15)
      for (let j = y - h + 74; j < y + 90; j += 20)
        if (r() > 0.55) o += `<path fill="${l}" opacity=".85" d="M${i} ${j}h7v10h-7z"/>`;
    x += w + 5;
  }
  return o;
};
const SC = {
  plain: (W, p, r) =>
    `<path fill="${p[r() > 0.5 ? 1 : 2]}" d="M0 0H${W}V300H0z"/><path fill="${p[5]}" opacity=".35" d="M0 300L${W} 60V300z"/><path fill="url(#dots)" opacity=".14" d="M0 0H${W}V300H0z"/>`,
  speed: (W, p, r) => {
    let o = `<path fill="${p[5]}" d="M0 0H${W}V300H0z"/>`;
    for (let a = 0; a < 6.28; a += 0.11 + r() * 0.1) {
      const q = 0.02 + r() * 0.04,
        R = 110 + r() * 50,
        x = (t) => W / 2 + Math.cos(t) * W,
        y = (t) => 150 + Math.sin(t) * W;
      o += `<path fill="${p[r() > 0.4 ? 3 : 0]}" d="M${W / 2 + Math.cos(a) * R} ${150 + Math.sin(a) * R * 0.8}L${x(a - q)} ${y(a - q)}L${x(a + q)} ${y(a + q)}z"/>`;
    }
    return o;
  },
  city: (W, p, r) =>
    sky(W, p) +
    `<circle cx="${W * 0.75}" cy="70" r="34" fill="${p[5]}"/>` +
    blocks(W, 170, p[2], p[5], r) +
    blocks(W, 235, p[4], p[5], r),
  roof: (W, p, r) =>
    sky(W, p) +
    `<circle cx="${W * 0.5}" cy="120" r="80" fill="${p[5]}"/>` +
    blocks(W, 170, p[2], p[5], r) +
    blocks(W, 215, p[3], p[5], r) +
    `<path fill="${p[4]}" d="M0 262H${W}V300H0zM${W * 0.08} 200h34v64h-34zM${W * 0.08 - 4} 194h42v9h-42z"/>`,
  rain: (W, p, r) => {
    let o =
      sky(W, p) +
      blocks(W, 190, p[2], p[5], r) +
      blocks(W, 250, p[3], p[5], r) +
      `<path fill="${p[4]}" d="M0 268H${W}V300H0z"/>`;
    for (let i = 0; i < W / 9; i++) {
      const x = r() * W,
        y = r() * 280;
      o += `<path stroke="#fff" opacity=".6" stroke-width="2" d="M${x} ${y}l-7 ${18 + r() * 16}"/>`;
    }
    for (let i = 0; i < 4; i++)
      o += `<ellipse cx="${r() * W}" cy="${280 + r() * 12}" rx="26" ry="4" fill="${p[1]}" opacity=".7"/>`;
    return o;
  },
  mount: (W, p, r) =>
    sky(W, p) +
    `<circle cx="${W * 0.3}" cy="84" r="38" fill="${p[5]}"/>` +
    peaks(W, 190, 120, p[2], p[5], r) +
    peaks(W, 260, 110, p[3], p[2], r) +
    hills(W, 272, 30, p[4], r),
  steppe: (W, p, r) => {
    let o =
      sky(W, p) +
      `<circle cx="${W * 0.7}" cy="100" r="44" fill="${p[5]}"/>` +
      hills(W, 190, 34, p[2], r) +
      hills(W, 226, 26, p[3], r) +
      hills(W, 264, 18, p[4], r);
    for (let i = 0; i < W / 16; i++) {
      const x = r() * W,
        y = 240 + r() * 50;
      o += `<path stroke="${p[2]}" stroke-width="2" fill="none" d="M${x} ${y}q3 -14 11 -18M${x} ${y}q-1 -12 -6 -16"/>`;
    }
    return o;
  },
  sea: (W, p, r) => {
    let o = sky(W, p) + `<circle cx="${W * 0.5}" cy="96" r="50" fill="${p[5]}"/>`;
    [150, 185, 222, 258].forEach((y, i) => {
      let d = `M-${r() * 50} ${y}`;
      for (let x = 0; x < W + 100; x += 50) d += 'q12 -16 25 0t25 0';
      o += `<path fill="${p[[2, 3, 2, 4][i]]}" d="${d}V300H0z"/>`;
    });
    return (
      o +
      `<path fill="${p[5]}" opacity=".45" d="M${W * 0.42} 158h${W * 0.16}v5h-${W * 0.16}zM${W * 0.45} 178h${W * 0.1}v5h-${W * 0.1}z"/>`
    );
  },
  space: (W, p, r) => {
    let o = sky(W, p);
    for (let i = 0; i < W / 7; i++)
      o += `<circle cx="${r() * W}" cy="${r() * 300}" r="${0.7 + r() * 1.8}" fill="#fff"/>`;
    return (
      o +
      `<path fill="${p[2]}" d="M${W * 0.08} 170q${W * 0.2} -70 ${W * 0.42} -20t${W * 0.42} -20q${W * 0.06} 80 -${W * 0.25} 96t-${W * 0.4} -4T${W * 0.08} 170z"/><path fill="${p[5]}" opacity=".7" d="M${W * 0.1} 168q${W * 0.2} -66 ${W * 0.4} -18t${W * 0.41} -18q-${W * 0.2} 60 -${W * 0.4} 36T${W * 0.1} 168z"/><circle cx="${W * 0.86}" cy="52" r="22" fill="${p[5]}"/>`
    );
  },
  forest: (W, p, r) => {
    let o = sky(W, p) + `<circle cx="${W * 0.5}" cy="110" r="62" fill="${p[5]}"/>`;
    for (const [c, n, w] of [
      [2, 50, 9],
      [3, 80, 16],
      [4, 150, 26],
    ])
      for (let x = r() * 30; x < W; x += n * (0.7 + r() * 0.6))
        o += `<path fill="${p[c]}" d="M${x} 0h${w}l${w * 0.4} 300h${-w * 1.8}zM${x} ${60 + r() * 80}l-${w * 1.8} -30l3 -5l${w * 1.8} 20z"/>`;
    return o + hills(W, 274, 16, p[4], r);
  },
  cave: (W, p, r) => {
    let o =
        sky(W, p) + `<ellipse cx="${W / 2}" cy="215" rx="${W * 0.36}" ry="95" fill="${p[5]}" opacity=".5"/>`,
      a = 'M0 0',
      b = 'M0 300';
    for (let x = 0; x < W; x += 48) {
      a += `L${x + 24} ${46 + r() * 56}L${x + 48} 14`;
      b += `L${x + 24} ${222 + r() * 42}L${x + 48} 278`;
    }
    o += `<path fill="${p[3]}" d="${a}V0z"/><path fill="${p[4]}" d="${b}V300z"/>`;
    for (let i = 0; i < 5; i++) {
      const x = r() * W;
      o += `<path fill="${p[5]}" d="M${x} 288l9 -36l9 36z"/>`;
    }
    return o;
  },
  room: (W, p, r) =>
    `<path fill="${p[2]}" d="M0 0H${W}V300H0z"/><path fill="${p[3]}" d="M0 236H${W}V300H0z"/><g transform="translate(${W * 0.5 - 55} 34)"><path fill="${p[5]}" d="M-7-7h124v104h-124z"/><path fill="${p[0]}" d="M0 0h110v90H0z"/><path fill="${p[1]}" d="M0 55q50 -24 110 0v35H0z"/><path fill="${p[5]}" d="M52 0h6v90h-6z"/></g><path fill="${p[4]}" d="M${W - 58} 236v-92h38v92zM${W - 68} 146l12 -36h34l12 36z"/><path fill="${p[5]}" opacity=".28" d="M${W - 68} 146h58l36 90h-130z"/>`,
  shelf: (W, p, r) => {
    let o = `<path fill="${p[3]}" d="M0 0H${W}V300H0z"/>`;
    for (const y of [72, 152, 232]) {
      for (let x = 8; x < W - 14; ) {
        const w = 11 + r() * 16,
          h = 30 + r() * 28;
        o += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="${r() > 0.6 ? 6 : 1}" fill="${p[[0, 1, 2, 5][(r() * 4) | 0]]}"/>`;
        x += w + 3 + r() * 7;
      }
      o += `<path fill="${p[4]}" d="M0 ${y}H${W}v9H0z"/>`;
    }
    return o;
  },
  train: (W, p, r) => {
    let o = `<path fill="${p[2]}" d="M0 0H${W}V300H0z"/><path fill="${p[4]}" d="M0 218H${W}V300H0z"/>`;
    for (let x = 14; x < W; x += 128)
      o += `<rect x="${x}" y="46" width="108" height="112" rx="14" fill="${p[5]}"/><rect x="${x + 7}" y="53" width="94" height="98" rx="9" fill="${p[0]}"/><path fill="${p[1]}" d="M${x + 7} 122q46 -26 94 0v20q0 9 -9 9h-76q-9 0 -9 -9z"/>`;
    return o + `<path stroke="${p[5]}" stroke-width="5" d="M0 22H${W}"/>`;
  },
};
