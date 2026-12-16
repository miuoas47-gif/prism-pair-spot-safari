// Canvas painting primitives shared by every scene.
// All art is drawn from these shapes: no images, no fonts, no network.

export const W = 600;
export const H = 450;

/** Deterministic RNG so both panels paint identical decoration. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGrad(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}

export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
}

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill; c.fillRect(x, y, w, h);
}

export function rrect(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}

export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3);
  c.closePath(); c.fillStyle = fill; c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = "round"; c.stroke();
}

export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}

export function star(c, x, y, r, fill, points = 5) {
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}

export function label(c, text, x, y, size, fill, align = "center", weight = 900) {
  c.font = `${weight} ${size}px "Trebuchet MS", sans-serif`;
  c.textAlign = align; c.textBaseline = "middle"; c.fillStyle = fill;
  c.fillText(text, x, y);
}

export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}

/** A hanging paper lantern with ribs and a tassel. */
export function lantern(c, x, y, r, body, rib = "rgba(90,20,20,.35)") {
  glow(c, x, y, r * 2.6, "rgba(255,190,80,.28)");
  line(c, x, y - r - 16, x, y - r + 2, "#3a2a18", 2.5);
  ell(c, x, y, r, r * 0.86, body);
  c.strokeStyle = rib; c.lineWidth = 1.6;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(f) * r + 2, r * 0.86, 0, 0, Math.PI * 2); c.stroke();
  }
  rect(c, x - r * 0.42, y - r * 0.98, r * 0.84, 6, "#7a4a16");
  rect(c, x - r * 0.42, y + r * 0.86, r * 0.84, 6, "#7a4a16");
  line(c, x, y + r * 0.95, x, y + r + 13, "#e8437c", 3);
  circ(c, x, y + r + 16, 3.5, "#ffc93c");
}

/** A simple seated cat silhouette with ears, tail and eyes. */
export function cat(c, x, y, s, body, eye = "#ffe9a8") {
  ell(c, x, y, 17 * s, 13 * s, body);                       // haunch
  circ(c, x + 11 * s, y - 15 * s, 10.5 * s, body);          // head
  tri(c, x + 3 * s, y - 22 * s, x + 6 * s, y - 33 * s, x + 11 * s, y - 24 * s, body);
  tri(c, x + 14 * s, y - 24 * s, x + 19 * s, y - 33 * s, x + 21 * s, y - 21 * s, body);
  c.beginPath();                                            // tail curl
  c.arc(x - 16 * s, y + 2 * s, 11 * s, Math.PI * 0.4, Math.PI * 1.65);
  c.strokeStyle = body; c.lineWidth = 5 * s; c.lineCap = "round"; c.stroke();
  circ(c, x + 8 * s, y - 16 * s, 1.7 * s, eye);
  circ(c, x + 15 * s, y - 16 * s, 1.7 * s, eye);
}

/** A five-petal flower on a stem. */
export function flower(c, x, y, s, petal, center = "#ffc93c") {
  line(c, x, y, x, y + 20 * s, "#2e7d46", 3 * s);
  ell(c, x - 6 * s, y + 13 * s, 6 * s, 3 * s, "#3fa35c", -0.6);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(c, x + Math.cos(a) * 7 * s, y + Math.sin(a) * 7 * s, 5.5 * s, petal);
  }
  circ(c, x, y, 4 * s, center);
}

/** A leafy tree: trunk, layered canopy blobs, fruit dots. */
export function tree(c, x, y, s, leaf, fruit = null, seed = 7) {
  rect(c, x - 5 * s, y - 46 * s, 10 * s, 48 * s, "#6b4423");
  const r = rng(seed);
  for (let i = 0; i < 9; i++) {
    const a = r() * Math.PI * 2, d = r() * 30 * s;
    circ(c, x + Math.cos(a) * d, y - 72 * s + Math.sin(a) * d * 0.72,
      (20 + r() * 15) * s, leaf);
  }
  if (fruit) for (let i = 0; i < 8; i++) {
    const a = r() * Math.PI * 2, d = r() * 34 * s;
    circ(c, x + Math.cos(a) * d, y - 72 * s + Math.sin(a) * d * 0.72, 3.6 * s, fruit);
  }
}

/** A puffy cloud from overlapping ellipses. */
export function cloud(c, x, y, s, fill = "rgba(255,255,255,.92)") {
  ell(c, x, y, 34 * s, 15 * s, fill);
  ell(c, x - 24 * s, y + 4 * s, 22 * s, 11 * s, fill);
  ell(c, x + 25 * s, y + 4 * s, 24 * s, 12 * s, fill);
  ell(c, x + 2 * s, y - 10 * s, 22 * s, 14 * s, fill);
}

/** A tiny bird: two arcs for wings. */
export function bird(c, x, y, s, stroke) {
  c.strokeStyle = stroke; c.lineWidth = 2.6 * s; c.lineCap = "round";
  c.beginPath(); c.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}

/** Striped awning with scalloped edge. */
export function awning(c, x, y, w, h, colA, colB) {
  const stripes = 8, sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    poly(c, [[x + i * sw, y], [x + (i + 1) * sw, y],
             [x + (i + 1) * sw + 5, y + h], [x + i * sw - 5, y + h]],
         i % 2 ? colA : colB);
    circ(c, x + i * sw + sw / 2, y + h, sw / 2, i % 2 ? colA : colB);
  }
}

/** A wooden crate with cross braces. */
export function crate(c, x, y, s, fill = "#a9743a") {
  rect(c, x, y, s, s, fill);
  c.strokeStyle = "rgba(70,40,10,.55)"; c.lineWidth = 3;
  c.strokeRect(x + 2, y + 2, s - 4, s - 4);
  line(c, x + 2, y + 2, x + s - 2, y + s - 2, "rgba(70,40,10,.4)", 3);
  line(c, x + s - 2, y + 2, x + 2, y + s - 2, "rgba(70,40,10,.4)", 3);
}

/** A round clock face with hands at hour:minute. */
export function clockFace(c, x, y, r, hour, minute) {
  circ(c, x, y, r, "#fff7e8");
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = "#4a3520"; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8, i % 3 ? 1.6 : 2.8, "#4a3520");
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2;
  const ma = minute / 60 * Math.PI * 2;
  line(c, x, y, x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52, "#33241a", 4.5);
  line(c, x, y, x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78, "#33241a", 3);
  circ(c, x, y, 3.4, "#e8437c");
}
