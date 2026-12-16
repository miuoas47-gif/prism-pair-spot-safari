// The four painted scenes. Each painter draws the ORIGINAL (alt=false) and
// the ALTERED twin (alt=true); every `alt ?` branch is one hidden difference,
// listed in that scene's diffs with its click target and a plain-words label.
import { W, H, rng, skyGrad, circ, ell, rect, rrect, tri, line, poly, star,
         label, glow, lantern, cat, flower, tree, cloud, bird, awning, crate,
         clockFace } from "./art.js";

/* ================= 1 · Lantern Night Market ================= */
function paintMarket(c, alt) {
  skyGrad(c, "#141b4d", "#2c2a6e", "#5b2a6e");
  const r = rng(101);
  for (let i = 0; i < 90; i++)
    circ(c, r() * W, r() * 210, r() * 1.7 + 0.5, `rgba(255,244,200,${0.35 + r() * 0.6})`);
  // moon: crescent in the original, full disc in the twin  (diff 8)
  glow(c, 528, 56, 62, "rgba(255,233,168,.35)");
  circ(c, 528, 56, 27, "#ffe9a8");
  if (!alt) circ(c, 541, 47, 23, "#1d2060");
  circ(c, 518, 64, 4, "rgba(200,170,90,.5)"); circ(c, 534, 44, 3, "rgba(200,170,90,.5)");

  // rooftops silhouette
  poly(c, [[0,215],[70,168],[150,215],[225,178],[320,215],[405,172],[490,215],[555,182],[600,215],[600,450],[0,450]], "#241a4a");
  // lit windows; one goes dark in the twin  (diff 10)
  const wins = [[38,232],[86,246],[128,228],[258,238],[352,230],[448,242],[540,230],[300,262],[196,256],[492,264]];
  wins.forEach(([x, y], i) => {
    const dark = alt && i === 7;
    rrect(c, x, y, 17, 23, 3, dark ? "#171238" : "#ffd873");
    line(c, x + 8.5, y, x + 8.5, y + 23, "#8a5f04", 2);
  });

  // hanging sign  (diff 1: MOON TEA -> STAR TEA)
  line(c, 238, 18, 238, 46, "#3a2a18", 4); line(c, 362, 18, 362, 46, "#3a2a18", 4);
  rrect(c, 212, 46, 176, 52, 12, "#7a1f3d");
  rrect(c, 218, 52, 164, 40, 9, "#a52a52");
  star(c, 240, 72, 11, "#ffc93c"); star(c, 360, 72, 11, "#ffc93c");
  label(c, alt ? "STAR TEA" : "MOON TEA", 300, 73, 27, "#ffe9a8");

  // lantern strings
  c.strokeStyle = "rgba(20,14,40,.8)"; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(0, 92); c.quadraticCurveTo(150, 138, 300, 104); c.stroke();
  c.beginPath(); c.moveTo(300, 104); c.quadraticCurveTo(450, 138, 600, 88); c.stroke();
  lantern(c, 92, 128, 25, alt ? "#2ee6c8" : "#ffb03a");        // diff 2 colour
  lantern(c, 178, 140, 19, "#ff5d8f");
  lantern(c, 262, 124, 17, "#ff7847");
  lantern(c, 352, 126, 18, "#ffd23c");
  lantern(c, 432, 138, 20, "#b388ff");
  if (!alt) lantern(c, 505, 116, 18, "#ff5d8f");               // diff 5 missing

  // bunting across the middle; one flag changes colour  (diff 7)
  c.strokeStyle = "rgba(20,14,40,.7)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(30, 168); c.quadraticCurveTo(300, 205, 570, 162); c.stroke();
  const flagCols = ["#ff5d8f", "#ffc93c", "#2ee6c8", "#8b7bff", "#ff7847"];
  for (let i = 0; i < 13; i++) {
    const t = i / 12, x = 42 + t * 516;
    const y = 170 + Math.sin(t * Math.PI) * 26 - t * 6;
    const col = alt && i === 8 ? "#ffffff" : flagCols[i % 5];
    tri(c, x - 11, y, x + 11, y, x, y + 24, col);
  }

  // ground: cobbled plaza
  rect(c, 0, 372, W, 78, "#3a2560");
  const r2 = rng(55);
  for (let i = 0; i < 70; i++)
    ell(c, r2() * W, 380 + r2() * 64, 14 + r2() * 16, 5 + r2() * 4, "rgba(140,110,220,.20)");
  ell(c, 300, 402, 210, 26, "rgba(255,190,90,.13)");

  // left stall
  rect(c, 34, 292, 196, 88, "#5d3a1e");
  rect(c, 34, 292, 196, 14, "#7a4a26");
  rect(c, 44, 238, 10, 60, "#4a2d16"); rect(c, 210, 238, 10, 60, "#4a2d16");
  awning(c, 26, 214, 212, 30, "#e8437c", "#fff1d6");
  // parasol over the left counter  (diff 4 colour)
  line(c, 150, 300, 150, 380, "#4a2d16", 5);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI, a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(c, [[150, 302], [150 + Math.cos(a1) * 62, 302 + Math.sin(a1) * 40],
             [150 + Math.cos(a2) * 62, 302 + Math.sin(a2) * 40]],
         i % 2 ? "#fff1d6" : (alt ? "#3a86ff" : "#ff5d8f"));
  }
  circ(c, 150, 296, 5, "#ffc93c");
  // jars on the counter; the green one vanishes  (diff 6)
  const jar = (x, col) => { rrect(c, x, 316, 24, 34, 7, col);
    rect(c, x + 3, 310, 18, 8, "#7a4a16"); ell(c, x + 8, 328, 4, 9, "rgba(255,255,255,.45)"); };
  jar(56, "#ff7847"); jar(88, "#ffc93c");
  if (!alt) jar(222 - 24, "#2ee6c8");
  // hanging dried herbs
  for (const x of [70, 108, 196]) {
    line(c, x, 246, x, 262, "#2e7d46", 2.5);
    ell(c, x, 274, 9, 15, "#3fa35c"); ell(c, x - 7, 268, 6, 11, "#2e7d46");
  }

  // right stall
  rect(c, 388, 292, 190, 88, "#54331c");
  rect(c, 388, 292, 190, 14, "#71461f");
  rect(c, 398, 238, 10, 60, "#422812"); rect(c, 558, 238, 10, 60, "#422812");
  awning(c, 380, 214, 206, 30, "#12a58c", "#fff1d6");
  // price tag  (diff 12: 5 -> 9)
  rrect(c, 414, 268, 34, 26, 5, "#fff7e8");
  label(c, alt ? "9¢" : "5¢", 431, 282, 19, "#a52a52");
  line(c, 431, 268, 431, 252, "#3a2a18", 2);
  // bowls of fruit
  for (const [x, col] of [[486, "#ff5d5d"], [530, "#ffb03a"]]) {
    ell(c, x, 330, 30, 11, "#8a5a2b");
    for (let i = 0; i < 5; i++) circ(c, x - 18 + i * 9, 320 - (i % 2) * 7, 8, col);
    ell(c, x + 4, 306, 7, 3.5, "#3fa35c", -0.5);
  }
  // stacked cups
  for (let i = 0; i < 3; i++) rrect(c, 404 + i * 4, 330 - i * 15, 26, 15, 4, ["#8b7bff", "#2ee6c8", "#ffc93c"][i]);

  // centre tea table + kettle that slides sideways  (diff 9)
  rect(c, 262, 356, 92, 12, "#6b4423");
  rect(c, 272, 368, 9, 34, "#4a2d16"); rect(c, 335, 368, 9, 34, "#4a2d16");
  const kx = alt ? 338 : 308;
  ell(c, kx, 340, 21, 16, "#c0c8e8");
  poly(c, [[kx + 16, 336], [kx + 32, 326], [kx + 34, 333], [kx + 18, 344]], "#9aa6cc");
  c.beginPath(); c.arc(kx - 18, 338, 10, Math.PI * 0.5, Math.PI * 1.6);
  c.strokeStyle = "#9aa6cc"; c.lineWidth = 4.5; c.stroke();
  circ(c, kx, 322, 5, "#e8437c");
  ell(c, 278, 350, 11, 6, "#fff7e8"); ell(c, 278, 348, 9, 4, "#ffb03a");

  // crates + the market cat  (diff 3 missing)
  crate(c, 448, 356, 46); crate(c, 492, 368, 38); crate(c, 458, 318, 38, "#b98a4a");
  if (!alt) cat(c, 466, 300, 1.3, "#e8913a", "#33241a");
  // flower pot by the left stall  (diff 11 extra in twin)
  if (alt) {
    poly(c, [[78, 398], [112, 398], [106, 428], [84, 428]], "#c65a2e");
    flower(c, 95, 382, 1.15, "#ff5d8f"); flower(c, 82, 390, 0.85, "#ffc93c");
    flower(c, 108, 390, 0.85, "#8b7bff");
  }
  // string of tiny bulbs along the ground stalls
  const r3 = rng(9);
  for (let i = 0; i < 16; i++)
    circ(c, 24 + i * 37, 386 + Math.sin(i * 1.4) * 4, 3.4,
         ["#ffc93c", "#ff5d8f", "#2ee6c8"][i % 3]);
  void r3;
}

/* ================= 2 · Coral Reef Cove ================= */
function paintReef(c, alt) {
  skyGrad(c, "#0a4d8f", "#0e7fb8", "#35c4c4");
  // sun rays through water
  for (let i = 0; i < 5; i++)
    poly(c, [[60 + i * 120, 0], [120 + i * 120, 0], [60 + i * 120, 450], [-30 + i * 120, 450]],
         "rgba(255,255,220,.07)");
  ell(c, 300, 6, 330, 34, "rgba(220,250,255,.35)");
  const r = rng(202);
  for (let i = 0; i < 46; i++) {                       // plankton sparkle
    circ(c, r() * W, r() * 360, r() * 2 + 0.6, `rgba(255,255,255,${0.25 + r() * 0.5})`);
  }
  // distant rock arches
  poly(c, [[0,450],[0,250],[90,205],[150,300],[120,450]], "#0d5a7a");
  poly(c, [[600,450],[600,235],[505,195],[452,300],[485,450]], "#0d5a7a");
  poly(c, [[180,450],[240,330],[360,330],[425,450]], "#0a4a6e");

  // sandy floor
  poly(c, [[0,450],[0,398],[150,382],[320,396],[470,384],[600,400],[600,450]], "#f2d492");
  const r2 = rng(31);
  for (let i = 0; i < 60; i++)
    ell(c, r2() * W, 398 + r2() * 46, 8 + r2() * 14, 3 + r2() * 3, "rgba(190,150,80,.35)");

  // carved rock sign  (diff 1: REEF -> DEEP)
  rrect(c, 238, 384, 124, 44, 14, "#7d8aa0");
  rrect(c, 246, 391, 108, 30, 10, "#93a3ba");
  label(c, alt ? "DEEP" : "REEF", 300, 407, 26, "#24344d");

  // turtle, centre stage; one shell spot changes colour  (diff 2)
  const tx = 300, ty = 168;
  ell(c, tx - 66, ty + 26, 26, 11, "#3fa35c", 0.7);       // flippers
  ell(c, tx + 58, ty + 34, 26, 11, "#3fa35c", -0.6);
  ell(c, tx - 52, ty - 30, 20, 9, "#35924f", -0.7);
  circ(c, tx + 88, ty - 8, 17, "#57b96e");                 // head
  circ(c, tx + 94, ty - 13, 3, "#17301f");
  c.beginPath(); c.arc(tx + 96, ty - 2, 6, 0.2, 1.7);
  c.strokeStyle = "#17301f"; c.lineWidth = 2.4; c.stroke();
  ell(c, tx, ty, 78, 52, "#2e7d46");                       // shell
  ell(c, tx, ty - 6, 66, 42, "#3fa35c");
  const spots = [[-38,-18],[-6,-30],[28,-20],[-24,8],[14,4],[44,10],[-48,14]];
  spots.forEach(([dx, dy], i) =>
    ell(c, tx + dx, ty + dy, 15, 11, alt && i === 4 ? "#ffc93c" : "#256b3a"));

  // clownfish pair; a third appears in the twin  (diff 3)
  const clown = (x, y, s, flip = 1) => {
    ell(c, x, y, 24 * s, 14 * s, "#ff8c3a");
    tri(c, x - flip * 22 * s, y, x - flip * 38 * s, y - 13 * s, x - flip * 38 * s, y + 13 * s, "#ff8c3a");
    ell(c, x + flip * 8 * s, y, 6 * s, 13 * s, "#ffffff");
    ell(c, x - flip * 10 * s, y, 5 * s, 12 * s, "#ffffff");
    circ(c, x + flip * 17 * s, y - 3 * s, 2.6 * s, "#17301f");
  };
  clown(112, 128, 1); clown(158, 168, 0.78);
  if (alt) clown(84, 196, 0.7);
  // blue tang, stripe turns pink  (diff 4)
  ell(c, 478, 120, 30, 17, "#2b5cff");
  tri(c, 506, 120, 528, 104, 528, 136, "#ffc93c");
  ell(c, 478, 114, 26, 8, alt ? "#ff5d8f" : "#101d4d");
  circ(c, 458, 114, 3, "#ffffff"); circ(c, 458, 114, 1.6, "#101d4d");
  // little silver school
  for (let i = 0; i < 7; i++) {
    const x = 420 + (i % 4) * 34, y = 196 + Math.floor(i / 4) * 26;
    ell(c, x, y, 13, 6, "#cfe6f5"); tri(c, x + 12, y, x + 21, y - 6, x + 21, y + 6, "#9fc6dd");
    circ(c, x - 8, y - 1, 1.6, "#24344d");
  }
  // jellyfish drifts away in the twin  (diff 5)
  if (!alt) {
    glow(c, 540, 262, 44, "rgba(255,150,220,.30)");
    c.beginPath(); c.arc(540, 258, 24, Math.PI, 0); c.closePath();
    c.fillStyle = "rgba(255,170,225,.85)"; c.fill();
    circ(c, 532, 246, 4, "rgba(255,255,255,.7)"); circ(c, 548, 242, 3, "rgba(255,255,255,.7)");
    for (let i = 0; i < 5; i++) {
      c.beginPath(); c.moveTo(522 + i * 9, 258);
      c.quadraticCurveTo(518 + i * 9, 282, 524 + i * 9, 302);
      c.strokeStyle = "rgba(255,170,225,.8)"; c.lineWidth = 3.4; c.stroke();
    }
  }
  // seahorse changes colour  (diff 6)
  const sh = alt ? "#8b7bff" : "#ffb03a";
  c.beginPath(); c.arc(66, 318, 17, Math.PI * 0.9, Math.PI * 2.25);
  c.strokeStyle = sh; c.lineWidth = 13; c.lineCap = "round"; c.stroke();
  circ(c, 84, 292, 11, sh);
  poly(c, [[92, 288], [108, 294], [92, 300]], sh);
  tri(c, 74, 282, 66, 266, 84, 278, sh);
  circ(c, 86, 290, 2.4, "#17301f");
  ell(c, 50, 316, 12, 7, sh, 0.7);

  // coral gardens
  const coral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineWidth = 9 * s; c.lineCap = "round";
    for (const [dx, dy] of [[0,-46],[-22,-32],[22,-36],[-34,-14],[34,-16]]) {
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s); c.stroke();
      circ(c, x + dx * s, y + dy * s, 6 * s, col);
    }
  };
  coral(120, 404, 1.15, "#ff6b9d");
  coral(492, 408, 1.0, alt ? "#2ee6c8" : "#ff8c5a");       // diff 7 colour
  coral(196, 420, 0.7, "#b388ff");
  // seaweed ribbons
  for (const [x, hgt] of [[36,120],[52,86],[556,110],[574,80],[428,64]]) {
    c.beginPath(); c.moveTo(x, 430);
    c.bezierCurveTo(x - 14, 430 - hgt * 0.4, x + 14, 430 - hgt * 0.7, x - 4, 430 - hgt);
    c.strokeStyle = "#1f9d63"; c.lineWidth = 8; c.lineCap = "round"; c.stroke();
  }
  // anemone + starfish; the starfish vanishes  (diff 8)
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI - Math.PI;
    line(c, 392, 416, 392 + Math.cos(a) * 24, 416 + Math.sin(a) * 20, "#ff9ecb", 5);
    circ(c, 392 + Math.cos(a) * 24, 416 + Math.sin(a) * 20, 4, "#ffd3e8");
  }
  if (!alt) { star(c, 168, 424, 19, "#ff7847"); circ(c, 168, 424, 4, "#ffd23c"); }
  // clam with pearl; pearl goes missing  (diff 9)
  c.beginPath(); c.arc(452, 372, 30, Math.PI, 0); c.closePath();
  c.fillStyle = "#c9a0dc"; c.fill();
  c.beginPath(); c.arc(452, 376, 32, 0, Math.PI); c.closePath();
  c.fillStyle = "#a87cc0"; c.fill();
  ell(c, 452, 372, 24, 9, "#f3d9ff");
  if (!alt) { glow(c, 452, 362, 22, "rgba(255,255,255,.5)"); circ(c, 452, 362, 9, "#ffffff"); }

  // treasure chest, lid opens in the twin  (diff 10)
  rect(c, 66, 392, 74, 42, "#7a4a26");
  rect(c, 66, 392, 74, 9, "#5d3a1e");
  if (alt) {
    poly(c, [[66,392],[140,392],[128,362],[78,362]], "#8a5a2b");
    circ(c, 88, 386, 8, "#ffc93c"); circ(c, 106, 382, 8, "#ffd23c");
    circ(c, 122, 387, 7, "#ffc93c"); star(c, 104, 374, 7, "#2ee6c8");
  } else {
    c.beginPath(); c.arc(103, 392, 37, Math.PI, 0); c.closePath();
    c.fillStyle = "#8a5a2b"; c.fill();
  }
  rect(c, 96, 390, 14, 20, "#ffc93c"); circ(c, 103, 399, 3.4, "#7a5200");
  // anchor slides along the sand  (diff 11)
  const ax = alt ? 214 : 176;
  line(c, ax, 344, ax, 396, "#54677f", 7);
  circ(c, ax, 338, 8, "rgba(0,0,0,0)");
  c.beginPath(); c.arc(ax, 338, 8, 0, Math.PI * 2);
  c.strokeStyle = "#54677f"; c.lineWidth = 5; c.stroke();
  line(c, ax - 20, 358, ax + 20, 358, "#54677f", 6);
  c.beginPath(); c.arc(ax, 384, 24, Math.PI * 0.08, Math.PI * 0.92);
  c.strokeStyle = "#54677f"; c.lineWidth = 7; c.stroke();
  tri(c, ax - 26, 392, ax - 12, 398, ax - 24, 380, "#54677f");
  tri(c, ax + 26, 392, ax + 12, 398, ax + 24, 380, "#54677f");
  // bubble column: two extra bubbles in the twin  (diff 12)
  const bubbles = [[356,300,7],[366,268,9],[354,232,6],[368,198,8],[358,162,6]];
  if (alt) bubbles.push([382, 284, 6], [344, 130, 8]);
  for (const [x, y, rad] of bubbles) {
    c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 2; c.stroke();
    circ(c, x - rad * 0.35, y - rad * 0.35, rad * 0.28, "rgba(255,255,255,.8)");
  }
}

/* ================= 3 · Alpine Train Station ================= */
function paintTrain(c, alt) {
  skyGrad(c, "#8fd4f2", "#cdeffb", "#fdf3d8");
  circ(c, 66, 58, 30, "#ffd23c"); glow(c, 66, 58, 70, "rgba(255,210,60,.4)");
  cloud(c, 210, 62, 1); cloud(c, 452, 48, 0.8); cloud(c, 548, 96, 0.62);
  // birds; one flies off in the twin  (diff 9)
  bird(c, 330, 74, 1, "#33506e"); bird(c, 368, 96, 0.8, "#33506e");
  if (!alt) bird(c, 296, 102, 0.85, "#33506e");
  // mountains with snow caps; the flag changes colour  (diff 6)
  poly(c, [[-20,300],[110,120],[240,300]], "#7d9bbd");
  poly(c, [[150,300],[310,92],[470,300]], "#6b8db4");
  poly(c, [[390,300],[510,140],[620,300]], "#7d9bbd");
  poly(c, [[78,164],[110,120],[142,164],[124,152],[110,168],[94,152]], "#ffffff");
  poly(c, [[272,142],[310,92],[348,142],[328,128],[310,148],[292,128]], "#ffffff");
  poly(c, [[482,176],[510,140],[538,176],[522,164],[510,178],[496,164]], "#ffffff");
  line(c, 310, 92, 310, 62, "#4a3520", 3.5);
  tri(c, 310, 62, 310, 80, 338, 71, alt ? "#2ee6c8" : "#e8437c");

  // pine forest band
  const pine = (x, y, s, snow) => {
    rect(c, x - 4 * s, y - 16 * s, 8 * s, 18 * s, "#5d3a1e");
    tri(c, x - 24 * s, y - 12 * s, x + 24 * s, y - 12 * s, x, y - 58 * s, "#1f6b46");
    tri(c, x - 18 * s, y - 38 * s, x + 18 * s, y - 38 * s, x, y - 80 * s, "#268254");
    if (snow) tri(c, x - 10 * s, y - 62 * s, x + 10 * s, y - 62 * s, x, y - 80 * s, "#ffffff");
  };
  pine(40, 316, 1.05, true); pine(96, 322, 0.85, false);
  pine(540, 318, 1.1, true);
  pine(586, 324, 0.8, true); pine(492, 326, 0.7, false);
  pine(214, 324, 0.95, !alt);                               // diff 5 snow cap

  // station house (left)
  rect(c, 24, 238, 168, 104, "#f6e3c2");
  poly(c, [[12,242],[108,190],[204,242]], "#a53a2e");
  rect(c, 92, 196, 32, 30, "#c65a2e");                       // chimney
  // smoke puffs; an extra one in the twin  (diff 11)
  ell(c, 108, 182, 13, 10, "rgba(255,255,255,.9)");
  ell(c, 122, 164, 17, 13, "rgba(255,255,255,.85)");
  if (alt) ell(c, 142, 142, 21, 16, "rgba(255,255,255,.8)");
  // station sign  (diff 1: PINEWOOD -> PINECONE)
  rrect(c, 30, 248, 156, 30, 7, "#33506e");
  label(c, alt ? "PINECONE" : "PINEWOOD", 108, 264, 21, "#fff7e8");
  rrect(c, 40, 292, 40, 50, 5, "#7a4a26"); circ(c, 72, 318, 3.4, "#ffc93c");   // door
  rrect(c, 98, 292, 38, 34, 5, "#bfe8f7"); line(c, 117, 292, 117, 326, "#7a4a26", 3);
  // clock above the door tells a different time  (diff 2)
  clockFace(c, 162, 306, 21, alt ? 4 : 9, alt ? 40 : 5);
  // platform lamp, lit only in the twin  (diff 7)
  line(c, 222, 342, 222, 262, "#33506e", 6);
  line(c, 222, 262, 244, 262, "#33506e", 5);
  if (alt) glow(c, 250, 276, 40, "rgba(255,210,90,.65)");
  circ(c, 250, 276, 11, alt ? "#ffd873" : "#d8e6f0");
  c.beginPath(); c.arc(250, 276, 11, 0, Math.PI * 2);
  c.strokeStyle = "#33506e"; c.lineWidth = 3.4; c.stroke();

  // platform + track
  rect(c, 0, 342, W, 40, "#cbb490");
  rect(c, 0, 382, W, 68, "#8a7a63");
  for (let i = 0; i < 15; i++) rect(c, 8 + i * 41, 402, 26, 9, "#5d4630");
  rect(c, 0, 398, W, 6, "#d9dee6"); rect(c, 0, 414, W, 6, "#d9dee6");

  // the train: engine + two carriages
  const wheel = (x, y, rad) => { circ(c, x, y, rad, "#26303e");
    circ(c, x, y, rad * 0.45, "#e8437c"); circ(c, x, y, 3, "#fff7e8"); };
  // carriage 2 (left, behind platform edge)
  rrect(c, 196, 300, 118, 66, 10, "#2e7d8f");
  rect(c, 196, 340, 118, 10, alt ? "#ffc93c" : "#e8437c");   // diff 12 stripe
  for (let i = 0; i < 3; i++) rrect(c, 208 + i * 36, 312, 26, 24, 5, "#d8f4ff");
  wheel(222, 376, 15); wheel(288, 376, 15);
  // carriage 1 with a passenger who vanishes  (diff 3)
  rrect(c, 322, 296, 128, 70, 10, "#3592a8");
  rect(c, 322, 338, 128, 10, "#ffc93c");
  for (let i = 0; i < 3; i++) rrect(c, 334 + i * 40, 308, 30, 27, 5, "#d8f4ff");
  if (!alt) {
    circ(c, 389, 320, 9, "#f2c49b");                        // passenger head
    ell(c, 389, 334, 11, 7, "#8b7bff");
    circ(c, 386, 319, 1.7, "#26303e"); circ(c, 393, 319, 1.7, "#26303e");
    ell(c, 389, 311, 10, 4.5, "#e8437c");                   // hat brim
  }
  wheel(348, 376, 15); wheel(424, 376, 15);
  // engine
  rrect(c, 458, 300, 104, 62, 10, "#c23b4e");
  rrect(c, 520, 262, 44, 52, 8, "#a52a3e");
  rrect(c, 528, 270, 28, 26, 5, "#d8f4ff");
  rect(c, 466, 272, 16, 32, "#26303e");                     // funnel
  ell(c, 474, 262, 13, 9, "rgba(255,255,255,.9)");
  ell(c, 462, 246, 17, 12, "rgba(255,255,255,.8)");
  circ(c, 462, 330, 10, "#ffd873");                        // headlamp
  poly(c, [[458,362],[430,388],[458,388]], "#7a5200");     // cowcatcher
  rect(c, 458, 340, 104, 9, "#ffc93c");
  wheel(486, 374, 17); wheel(540, 374, 17);

  // luggage pile; one case changes colour  (diff 4) + extra case (diff 8)
  rrect(c, 118, 356, 52, 34, 7, "#8b5a2b");
  rect(c, 118, 370, 52, 6, "#5d3a1e"); rrect(c, 136, 348, 18, 10, 4, "#5d3a1e");
  rrect(c, 126, 326, 40, 30, 7, alt ? "#2ee6c8" : "#e8437c");
  rect(c, 126, 338, 40, 5, "rgba(0,0,0,.25)");
  if (alt) { rrect(c, 178, 360, 36, 28, 6, "#8b7bff"); rect(c, 178, 371, 36, 5, "rgba(0,0,0,.25)"); }
  // timetable board number  (diff 10: 7 -> 1)
  rect(c, 36, 352, 7, 34, "#4a3520");
  rrect(c, 14, 318, 52, 40, 6, "#fff7e8");
  label(c, "NEXT", 40, 330, 11, "#33506e");
  label(c, alt ? "1:15" : "7:15", 40, 347, 17, "#c23b4e");
  // station dog vanishes in the twin  (diff 13 -> counted in list)
  if (!alt) {
    ell(c, 262, 368, 20, 11, "#b98a4a");
    circ(c, 282, 358, 10, "#c99a5a");
    ell(c, 276, 350, 5, 9, "#8a5a2b", 0.4);
    circ(c, 286, 356, 1.8, "#26303e"); circ(c, 291, 361, 2.4, "#26303e");
    line(c, 244, 362, 232, 350, "#b98a4a", 5);
    rect(c, 250, 376, 5, 12, "#a97a3e"); rect(c, 272, 376, 5, 12, "#a97a3e");
    rect(c, 274, 364, 12, 5, "#e8437c");
  }
  // flowers along the platform edge
  flower(c, 206, 352, 0.8, "#ff5d8f"); flower(c, 566, 352, 0.8, "#ffc93c");
  flower(c, 92, 398, 0.75, "#ffffff");
}

/* ================= 4 · Moon Greenhouse ================= */
function paintGreenhouse(c, alt) {
  skyGrad(c, "#2a1a4e", "#3d2568", "#173d33");
  const r = rng(404);
  for (let i = 0; i < 60; i++)
    circ(c, r() * W, r() * 200, r() * 1.6 + 0.5, `rgba(255,244,200,${0.3 + r() * 0.6})`);
  // glass dome arcs
  c.strokeStyle = "rgba(180,230,255,.35)"; c.lineWidth = 3;
  for (const rad of [120, 200, 285]) {
    c.beginPath(); c.arc(300, 330, rad, Math.PI, 0); c.stroke();
  }
  for (const a of [0.25, 0.5, 0.75]) {
    c.beginPath();
    c.moveTo(300 + Math.cos(Math.PI * a) * 285, 330 - Math.sin(Math.PI * a) * 285);
    c.lineTo(300, 330); c.stroke();
  }
  // moon through the glass: crescent -> full  (diff 5)
  glow(c, 492, 84, 56, "rgba(255,233,168,.35)");
  circ(c, 492, 84, 25, "#ffe9a8");
  if (!alt) circ(c, 504, 76, 21, "#33205e");
  // floor tiles
  rect(c, 0, 378, W, 72, "#1e4d3a");
  for (let i = 0; i < 10; i++) line(c, i * 66, 378, i * 66 - 26, 450, "rgba(120,220,180,.18)", 3);
  line(c, 0, 404, W, 404, "rgba(120,220,180,.18)", 3);
  line(c, 0, 428, W, 428, "rgba(120,220,180,.14)", 3);
  ell(c, 300, 410, 230, 30, "rgba(255,210,120,.10)");

  // hanging sign  (diff 9: FERNS -> HERBS)
  line(c, 252, 96, 252, 118, "#3a2a18", 3.5); line(c, 348, 96, 348, 118, "#3a2a18", 3.5);
  rrect(c, 232, 118, 136, 40, 10, "#1f6b46");
  label(c, alt ? "HERBS" : "FERNS", 300, 139, 25, "#d9ffe8");
  flower(c, 252, 138, 0.55, "#ff5d8f"); flower(c, 348, 138, 0.55, "#ffc93c");

  // big monstera-style plant (left); one leaf gains a flower  (diff 3)
  const leafPlant = (x, y, s, col) => {
    poly(c, [[x - 26 * s, y], [x + 26 * s, y], [x + 19 * s, y + 38 * s], [x - 19 * s, y + 38 * s]], "#c65a2e");
    rect(c, x - 28 * s, y - 8 * s, 56 * s, 10 * s, "#a54a24");
    for (const [dx, dy, rot] of [[-34,-52,-0.8],[-14,-74,-0.35],[8,-84,0.1],[30,-64,0.55],[40,-36,0.95],[-42,-26,-1.1]]) {
      line(c, x, y - 6 * s, x + dx * s, y + dy * s, "#1f6b46", 4 * s);
      ell(c, x + dx * s, y + dy * s, 17 * s, 10 * s, col, rot);
    }
  };
  leafPlant(86, 356, 1.15, "#2e9d5b");
  if (alt) flower(c, 94, 262, 1.25, "#ff5d8f", "#ffffff");
  leafPlant(516, 362, 0.95, "#268254");

  // hanging planters; the middle one vanishes  (diff 8)
  const hanger = (x, y) => {
    line(c, x, 40, x, y, "rgba(230,220,255,.55)", 2.4);
    poly(c, [[x - 24, y], [x + 24, y], [x + 16, y + 26], [x - 16, y + 26]], "#8b5a2b");
    for (let i = 0; i < 6; i++) {
      const a = Math.PI + (i / 5) * Math.PI;
      ell(c, x + Math.cos(a) * 26, y - 4 + Math.sin(a) * 16, 11, 6.5, "#3fa35c", a);
    }
    flower(c, x - 12, y - 16, 0.6, "#ffc93c"); flower(c, x + 14, y - 12, 0.55, "#ff9ecb");
  };
  hanger(140, 150);
  if (!alt) hanger(300, 196);
  hanger(452, 142);

  // telescope, tube colour changes  (diff 2)
  line(c, 402, 356, 378, 414, "#54677f", 6);
  line(c, 402, 356, 428, 414, "#54677f", 6);
  line(c, 402, 356, 402, 416, "#54677f", 6);
  c.save(); c.translate(402, 330); c.rotate(-0.62);
  rrect(c, -14, -78, 30, 96, 12, alt ? "#e8437c" : "#c9a13c");
  rect(c, -14, -78, 30, 14, "#8a6a1e"); rect(c, -14, -30, 30, 9, "rgba(0,0,0,.22)");
  circ(c, 1, -84, 13, "#bfe8f7");
  c.restore();
  circ(c, 402, 356, 9, "#8a6a1e");

  // owl on a branch; it flies off in the twin  (diff 1)
  line(c, 118, 216, 208, 204, "#5d3a1e", 9);
  ell(c, 196, 196, 14, 7, "#2e9d5b", -0.5); ell(c, 128, 208, 12, 6, "#268254", 0.4);
  if (!alt) {
    ell(c, 162, 182, 21, 26, "#8a5a2b");
    ell(c, 162, 192, 14, 17, "#e8cfa8");
    tri(c, 144, 162, 148, 148, 156, 160, "#8a5a2b");
    tri(c, 168, 160, 176, 148, 180, 162, "#8a5a2b");
    circ(c, 154, 172, 8, "#ffffff"); circ(c, 171, 172, 8, "#ffffff");
    circ(c, 154, 173, 3.6, "#26303e"); circ(c, 171, 173, 3.6, "#26303e");
    tri(c, 158, 180, 167, 180, 162, 187, "#ffb03a");
    ell(c, 142, 186, 8, 17, "#71461f", 0.35); ell(c, 183, 186, 8, 17, "#71461f", -0.35);
  }
  // butterfly appears in the twin  (diff 10)
  if (alt) {
    ell(c, 238, 238, 15, 10, "#ff9ecb", -0.6); ell(c, 264, 238, 15, 10, "#ff9ecb", 0.6);
    ell(c, 240, 254, 11, 8, "#8b7bff", 0.5); ell(c, 262, 254, 11, 8, "#8b7bff", -0.5);
    ell(c, 251, 246, 4, 13, "#33241a");
    line(c, 251, 234, 242, 222, "#33241a", 2.4); line(c, 251, 234, 260, 222, "#33241a", 2.4);
    circ(c, 242, 221, 3, "#ffc93c"); circ(c, 260, 221, 3, "#ffc93c");
  }
  // potting bench with book stack; top book colour  (diff 6)
  rect(c, 176, 344, 168, 14, "#6b4423");
  rect(c, 188, 358, 10, 46, "#4a2d16"); rect(c, 322, 358, 10, 46, "#4a2d16");
  rect(c, 188, 388, 144, 8, "#54331c");
  const bookCols = ["#33506e", "#a52a52", alt ? "#2ee6c8" : "#ffc93c"];
  bookCols.forEach((col, i) => {
    rrect(c, 206 + i * 5, 330 - i * 15, 58, 15, 3, col);
    rect(c, 212 + i * 5, 335 - i * 15, 34, 4, "rgba(255,255,255,.75)");
  });
  // candle on the bench, flame goes out  (diff 11)
  rect(c, 304, 318, 16, 26, "#fff1d6");
  ell(c, 312, 318, 8, 3.5, "#f2d492");
  if (!alt) {
    glow(c, 312, 302, 30, "rgba(255,190,80,.55)");
    ell(c, 312, 304, 6, 11, "#ffb03a"); ell(c, 312, 307, 3, 6, "#ffe9a8");
  } else {
    line(c, 312, 316, 312, 308, "#33241a", 2.4);
    c.beginPath(); c.moveTo(312, 308);
    c.quadraticCurveTo(320, 298, 314, 288);
    c.strokeStyle = "rgba(220,220,235,.75)"; c.lineWidth = 2.6; c.stroke();
  }
  // watering can slides along the floor  (diff 4)
  const wx = alt ? 392 : 352;
  rrect(c, wx - 24, 398, 48, 34, 9, "#12a58c");
  poly(c, [[wx - 24, 408], [wx - 52, 388], [wx - 46, 380], [wx - 20, 396]], "#0e7c6b");
  ell(c, wx - 50, 382, 9, 6, "#0e7c6b", -0.6);
  c.beginPath(); c.arc(wx + 26, 414, 13, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = "#0e7c6b"; c.lineWidth = 6; c.stroke();
  rect(c, wx - 10, 390, 20, 10, "#0e7c6b");
  // frog by the little pond vanishes  (diff 7)
  ell(c, 120, 424, 74, 17, "#2b7fb8");
  ell(c, 120, 421, 60, 12, "#3fa8d8");
  ell(c, 92, 420, 15, 6, "#2e9d5b"); flower(c, 92, 414, 0.6, "#ff9ecb");
  ell(c, 150, 426, 12, 5, "#2e9d5b");
  if (!alt) {
    ell(c, 176, 414, 15, 10, "#57b96e");
    circ(c, 168, 404, 5.5, "#57b96e"); circ(c, 182, 404, 5.5, "#57b96e");
    circ(c, 168, 403, 2.4, "#17301f"); circ(c, 182, 403, 2.4, "#17301f");
    c.beginPath(); c.arc(175, 412, 7, 0.25, Math.PI - 0.6);
    c.strokeStyle = "#17301f"; c.lineWidth = 2; c.stroke();
    ell(c, 176, 420, 9, 5, "#d9ffe8");
  }
  // star chart board; an extra star joins the constellation  (diff 12)
  rrect(c, 468, 226, 104, 84, 8, "#1c1445");
  c.strokeStyle = "#6a58c4"; c.lineWidth = 3; c.strokeRect(468, 226, 104, 84);
  const cons = [[486,292],[504,268],[524,278],[540,248],[556,262]];
  c.strokeStyle = "rgba(180,200,255,.65)"; c.lineWidth = 2;
  c.beginPath(); cons.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  cons.forEach(([x, y]) => star(c, x, y, 6, "#ffe9a8"));
  if (alt) star(c, 512, 296, 7, "#2ee6c8");
  label(c, "SKY MAP", 520, 240, 11, "#c9c2e8");
  // seedling pots on the lower shelf
  for (const x of [212, 248, 284]) {
    poly(c, [[x - 13, 388], [x + 13, 388], [x + 9, 406], [x - 9, 406]], "#c65a2e");
    ell(c, x - 6, 380, 8, 4.5, "#3fa35c", -0.6); ell(c, x + 6, 380, 8, 4.5, "#2e9d5b", 0.6);
    line(c, x, 388, x, 378, "#1f6b46", 3);
  }
  // fireflies
  const r2 = rng(77);
  for (let i = 0; i < 14; i++) {
    const x = 40 + r2() * 520, y = 180 + r2() * 190;
    glow(c, x, y, 12, "rgba(255,233,140,.35)"); circ(c, x, y, 2.2, "#ffe98c");
  }
}

/* ================= scene catalogue ================= */
export const SCENES = [
  {
    id: "market", icon: "🏮", name: "Lantern Night Market",
    blurb: "12 differences · tea, lanterns & one cat",
    paint: paintMarket,
    diffs: [
      { x: 300, y: 72, r: 44, label: "The sign now reads STAR TEA" },
      { x: 92, y: 128, r: 34, label: "The big lantern turned teal" },
      { x: 472, y: 300, r: 34, label: "The market cat vanished" },
      { x: 150, y: 284, r: 42, label: "The parasol turned blue" },
      { x: 505, y: 116, r: 30, label: "A pink lantern is missing" },
      { x: 210, y: 330, r: 28, label: "The green jar is gone" },
      { x: 386, y: 200, r: 28, label: "One bunting flag turned white" },
      { x: 528, y: 56, r: 36, label: "The crescent moon became full" },
      { x: 323, y: 338, r: 38, label: "The kettle slid sideways" },
      { x: 308, y: 274, r: 28, label: "A window light went out" },
      { x: 95, y: 404, r: 34, label: "A flower pot appeared" },
      { x: 431, y: 280, r: 28, label: "The price tag jumped to 9¢" },
    ],
  },
  {
    id: "reef", icon: "🐢", name: "Coral Reef Cove",
    blurb: "12 differences · turtle, treasure & bubbles",
    paint: paintReef,
    diffs: [
      { x: 300, y: 406, r: 44, label: "The rock sign now reads DEEP" },
      { x: 314, y: 172, r: 30, label: "A turtle shell spot turned gold" },
      { x: 84, y: 196, r: 34, label: "A third clownfish appeared" },
      { x: 478, y: 116, r: 36, label: "The blue tang's stripe turned pink" },
      { x: 540, y: 272, r: 38, label: "The jellyfish drifted away" },
      { x: 72, y: 302, r: 38, label: "The seahorse turned violet" },
      { x: 492, y: 372, r: 40, label: "The orange coral turned teal" },
      { x: 168, y: 424, r: 28, label: "The starfish vanished" },
      { x: 452, y: 364, r: 30, label: "The clam lost its pearl" },
      { x: 103, y: 380, r: 42, label: "The treasure chest opened" },
      { x: 195, y: 368, r: 40, label: "The anchor slid along the sand" },
      { x: 363, y: 207, r: 80, label: "Extra bubbles joined the column" },
    ],
  },
  {
    id: "train", icon: "🚂", name: "Alpine Train Station",
    blurb: "13 differences · clock, luggage & one dog",
    paint: paintTrain,
    diffs: [
      { x: 108, y: 264, r: 46, label: "The sign now reads PINECONE" },
      { x: 162, y: 306, r: 30, label: "The station clock changed time" },
      { x: 389, y: 322, r: 30, label: "The passenger vanished" },
      { x: 146, y: 340, r: 32, label: "The pink suitcase turned teal" },
      { x: 214, y: 252, r: 32, label: "A pine tree lost its snow cap" },
      { x: 322, y: 72, r: 30, label: "The summit flag turned teal" },
      { x: 250, y: 276, r: 30, label: "The platform lamp switched on" },
      { x: 196, y: 372, r: 30, label: "An extra violet case appeared" },
      { x: 296, y: 102, r: 28, label: "One bird flew away" },
      { x: 40, y: 338, r: 32, label: "The next train is now 1:15" },
      { x: 136, y: 156, r: 34, label: "An extra smoke puff appeared" },
      { x: 222, y: 345, r: 26, label: "The carriage stripe turned gold" },
      { x: 262, y: 366, r: 32, label: "The station dog vanished" },
    ],
  },
  {
    id: "greenhouse", icon: "🦉", name: "Moon Greenhouse",
    blurb: "12 differences · owl, telescope & fireflies",
    paint: paintGreenhouse,
    diffs: [
      { x: 162, y: 180, r: 38, label: "The owl flew away" },
      { x: 380, y: 298, r: 48, label: "The telescope turned pink" },
      { x: 94, y: 262, r: 30, label: "A pink flower bloomed" },
      { x: 372, y: 402, r: 48, label: "The watering can slid over" },
      { x: 492, y: 84, r: 36, label: "The crescent moon became full" },
      { x: 240, y: 306, r: 36, label: "The top book turned teal" },
      { x: 176, y: 412, r: 30, label: "The frog hopped away" },
      { x: 300, y: 196, r: 40, label: "The middle hanging planter vanished" },
      { x: 300, y: 138, r: 46, label: "The sign now reads HERBS" },
      { x: 251, y: 244, r: 34, label: "A butterfly appeared" },
      { x: 312, y: 306, r: 28, label: "The candle flame went out" },
      { x: 512, y: 296, r: 30, label: "A new star joined the sky map" },
    ],
  },
];
