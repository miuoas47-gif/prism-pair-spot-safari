// Prism Pair game logic: state, HUD, input, timer, markers, overlays.
// Scenes live in scenes.js, painting helpers in art.js, sounds in audio.js.
import { SCENES } from "./scenes.js";
import { soundFind, soundWrong, soundHint, soundTick, soundWin, soundLose,
         soundClick } from "./audio.js";

const $ = (id) => document.getElementById(id);
const canvasA = $("canvasA"), canvasB = $("canvasB");
const DIFFS = {
  relaxed: { time: 245, hints: 5, radius: 1.3, score: 1, name: "Relaxed" },
  classic: { time: 160, hints: 3, radius: 1.0, score: 1.25, name: "Classic" },
  expert:  { time: 105, hints: 2, radius: 0.78, score: 1.6, name: "Expert" },
};

const state = {
  mode: "cover",            // cover | play | pause | win | lose
  sceneIdx: 0, difficulty: "classic",
  found: new Set(), score: 0, campaign: 0, streak: 0, bestStreak: 0,
  hints: 3, wrongs: 0, timeLeft: 160, timeTotal: 160, lastTickSec: -1,
  hintTarget: null, hintUntil: 0, wrongMark: null, popups: [],
  reticle: { x: 300, y: 225, panel: 1, shown: false },
  reveal: false, shot: false, startedAt: 0,
};

const scene = () => SCENES[state.sceneIdx];
const cfg = () => DIFFS[state.difficulty];
const left = () => scene().diffs.length - state.found.size;
const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.ceil(Math.max(0, s)) % 60).padStart(2, "0")}`;

/* ---------------- HUD ---------------- */
function buildDots() {
  $("dots").innerHTML = scene().diffs.map((_, i) =>
    `<span class="dot${state.found.has(i) ? " done" : ""}">✓</span>`).join("");
}

function updateHud(pulse = false) {
  $("sceneName").textContent =
    `${scene().icon} ${scene().name} · ${cfg().name}`;
  $("leftCount").textContent = left();
  $("foundCount").textContent = `${state.found.size} / ${scene().diffs.length}`;
  $("timerText").textContent = fmtTime(state.timeLeft);
  const frac = Math.max(0, state.timeLeft / state.timeTotal);
  $("timerBar").style.width = `${frac * 100}%`;
  $("timerBar").className = frac < 0.22 ? "low" : "";
  $("scoreText").textContent = state.score.toLocaleString("en-US");
  $("streakText").textContent = `×${1 + Math.min(state.streak, 8) * 0.5}`;
  $("hintCount").textContent = state.hints;
  $("hintBtn").disabled = state.mode !== "play" || state.hints <= 0;
  if (pulse) {
    const pill = $("leftPill");
    pill.classList.remove("pulse"); void pill.offsetWidth; pill.classList.add("pulse");
  }
  buildDots();
}

function say(text, bad = false) {
  const m = $("message");
  m.textContent = text;
  m.className = bad ? "bad" : "";
}

/* ---------------- painting panels + markers ---------------- */
function drawMarker(c, d, now, kind) {
  const rad = Math.max(23, Math.min(40, d.r * 0.78));
  const pulse = kind === "found" ? 1 + Math.sin(now / 380 + d.x) * 0.045 : 1;
  c.save();
  c.beginPath(); c.arc(d.x, d.y, rad * pulse, 0, Math.PI * 2);
  c.strokeStyle = kind === "found" ? "#12e6b8" : "#ffb03a";
  c.lineWidth = 6; c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = 5; c.stroke();
  c.beginPath(); c.arc(d.x, d.y, rad * pulse, 0, Math.PI * 2);
  c.strokeStyle = "#ffffff"; c.lineWidth = 2.2;
  if (kind !== "found") c.setLineDash([8, 7]);
  c.stroke(); c.setLineDash([]);
  if (kind === "found") {                       // check badge
    const bx = d.x + rad * 0.72, by = d.y - rad * 0.72;
    c.beginPath(); c.arc(bx, by, 12, 0, Math.PI * 2);
    c.fillStyle = "#12b886"; c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 2.4; c.stroke();
    c.beginPath(); c.moveTo(bx - 5.5, by + 0.5); c.lineTo(bx - 1.5, by + 4.5);
    c.lineTo(bx + 6, by - 4.5);
    c.strokeStyle = "#ffffff"; c.lineWidth = 3.2; c.lineCap = "round"; c.stroke();
  }
  c.restore();
}

function drawPanel(canvas, alt, now) {
  const c = canvas.getContext("2d");
  scene().paint(c, alt);
  scene().diffs.forEach((d, i) => {
    if (state.found.has(i)) drawMarker(c, d, now, "found");
    else if (state.reveal) drawMarker(c, d, now, "reveal");
  });
  if (state.hintTarget !== null && now < state.hintUntil) {
    const d = scene().diffs[state.hintTarget];
    const t = 1 - (state.hintUntil - now) / 2600;
    for (let k = 0; k < 3; k++) {
      const ph = (t * 2.2 + k / 3) % 1;
      c.beginPath(); c.arc(d.x, d.y, 16 + ph * 52, 0, Math.PI * 2);
      c.strokeStyle = `rgba(255,201,60,${0.95 - ph * 0.85})`;
      c.lineWidth = 5 - ph * 3; c.stroke();
    }
    c.font = "900 30px sans-serif"; c.textAlign = "center";
    c.fillText("💡", d.x, d.y - 46 - Math.sin(now / 160) * 5);
  }
  if (state.wrongMark && now - state.wrongMark.at < 750 &&
      state.wrongMark.panel === (alt ? 1 : 0)) {
    const { x, y } = state.wrongMark, a = 1 - (now - state.wrongMark.at) / 750;
    c.save(); c.globalAlpha = a; c.strokeStyle = "#ff4040"; c.lineWidth = 7;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - 15, y - 15); c.lineTo(x + 15, y + 15);
    c.moveTo(x + 15, y - 15); c.lineTo(x - 15, y + 15); c.stroke();
    c.restore();
  }
  for (const p of state.popups) {
    if (p.panel !== (alt ? 1 : 0)) continue;
    const age = (now - p.at) / 1100;
    if (age > 1) continue;
    c.save(); c.globalAlpha = 1 - age * age;
    c.font = "900 25px 'Trebuchet MS', sans-serif"; c.textAlign = "center";
    c.lineWidth = 5; c.strokeStyle = "rgba(20,10,50,.85)";
    const y = p.y - 34 - age * 46;
    c.strokeText(p.text, p.x, y); c.fillStyle = "#ffe9a8"; c.fillText(p.text, p.x, y);
    c.restore();
  }
  if (state.reticle.shown && state.mode === "play" &&
      state.reticle.panel === (alt ? 1 : 0)) {
    const { x, y } = state.reticle;
    c.save(); c.strokeStyle = "#ffc93c"; c.lineWidth = 3.4;
    c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 4;
    c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2); c.stroke();
    for (const [dx, dy] of [[0,-30],[0,30],[-30,0],[30,0]]) {
      c.beginPath(); c.moveTo(x + dx * 0.72, y + dy * 0.72);
      c.lineTo(x + dx, y + dy); c.stroke();
    }
    c.restore();
  }
}

/* ---------------- flow ---------------- */
function showOverlay(mode, title, html, playLabel) {
  const ov = $("overlay");
  ov.className = `show ${mode}`;
  $("overlayTitle").innerHTML = title;
  $("overlayText").innerHTML = html;
  $("playBtn").innerHTML = playLabel;
  document.querySelectorAll(".sceneCard").forEach((el, i) =>
    el.classList.toggle("sel", i === state.sceneIdx));
}

function hideOverlay() { $("overlay").className = ""; }

function showCover() {
  state.mode = "cover";
  showOverlay("cover", "Prism Pair",
    `Four hand-painted scenes. Every pair hides 12–13 sneaky changes:
     a vanished cat, a swapped sign, a moved kettle, a recolored parasol…
     Find them all before the clock runs out.`,
    "▶ &nbsp;Start hunting");
  updateHud();
}

function startScene(idx = state.sceneIdx) {
  state.sceneIdx = idx;
  state.found = new Set(); state.score = 0; state.streak = 0;
  state.bestStreak = 0; state.wrongs = 0; state.reveal = false;
  state.hintTarget = null; state.wrongMark = null; state.popups = [];
  state.hints = cfg().hints;
  state.timeTotal = Math.round(cfg().time * scene().diffs.length / 12);
  state.timeLeft = state.timeTotal; state.lastTickSec = -1;
  state.mode = "play"; state.startedAt = performance.now();
  hideOverlay();
  say(`🔍 ${scene().name}: ${scene().diffs.length} differences hide in the twin. Good hunting!`);
  updateHud(true);
}

function starsEarned() {
  const frac = state.timeLeft / state.timeTotal;
  if (frac > 0.34 && state.wrongs <= 2) return 3;
  if (frac > 0.14) return 2;
  return 1;
}

function winScene() {
  state.mode = "win";
  const bonus = Math.round(state.timeLeft) * 10;
  state.score += bonus; state.campaign += state.score;
  const stars = starsEarned();
  soundWin(); launchConfetti();
  const next = (state.sceneIdx + 1) % SCENES.length;
  showOverlay("win", `${scene().icon} Scene complete!`,
    `<span class="stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</span>
     All ${scene().diffs.length} differences found with ${fmtTime(state.timeLeft)} to spare.<br>
     Time bonus <b>+${bonus}</b> · Scene score <b>${state.score.toLocaleString("en-US")}</b>
     · Best streak ×${1 + Math.min(state.bestStreak, 8) * 0.5}
     · Campaign total <b>${state.campaign.toLocaleString("en-US")}</b>`,
    `▶ &nbsp;Next: ${SCENES[next].icon} ${SCENES[next].name}`);
  say("🎉 Every difference found. Superb eyes!");
  updateHud(true);
}

function loseScene() {
  state.mode = "lose"; state.reveal = true;
  soundLose();
  showOverlay("lose", "⏰ Time's up!",
    `You found <b>${state.found.size} of ${scene().diffs.length}</b> in ${scene().name}.
     The amber rings reveal the ${left()} that got away — study them, then retry.`,
    "↻ &nbsp;Retry this scene");
  say("⏰ Out of time — the amber rings show what hid from you.", true);
  updateHud();
}

function pauseGame() {
  if (state.mode === "play") {
    state.mode = "pause";
    showOverlay("pause", "❚❚ Paused",
      `${scene().icon} ${scene().name} · ${left()} left · ${fmtTime(state.timeLeft)} on the clock.
       Take a breath — the differences aren't going anywhere.`,
      "▶ &nbsp;Keep hunting");
  } else if (state.mode === "pause") {
    state.mode = "play"; hideOverlay(); say("🔍 Back to the hunt!");
  }
  updateHud();
}

/* ---------------- guessing ---------------- */
function guess(x, y, panel) {
  if (state.mode !== "play") return;
  let best = -1, bestRatio = Infinity;
  scene().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const ratio = Math.hypot(x - d.x, y - d.y) / (d.r * cfg().radius);
    if (ratio < bestRatio) { bestRatio = ratio; best = i; }
  });
  const now = performance.now();
  if (best >= 0 && bestRatio <= 1) {
    state.found.add(best);
    state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
    const mult = 1 + Math.min(state.streak - 1, 8) * 0.5;
    const pts = Math.round(100 * mult * cfg().score);
    state.score += pts;
    if (state.hintTarget === best) state.hintTarget = null;
    state.popups.push({ x: scene().diffs[best].x, y: scene().diffs[best].y,
                        text: `+${pts}`, at: now, panel });
    soundFind(state.streak);
    say(left() ? `✅ ${scene().diffs[best].label}! ${left()} left.`
               : `✅ ${scene().diffs[best].label}! That was the last one!`);
    updateHud(true);
    if (left() === 0) setTimeout(winScene, 650);
  } else {
    state.wrongs++; state.streak = 0;
    state.score = Math.max(0, state.score - 50);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMark = { x, y, panel, at: now };
    soundWrong();
    const stage = $("stage");
    stage.classList.remove("shake"); void stage.offsetWidth; stage.classList.add("shake");
    say("❌ Not a difference — −5 seconds, −50 points. Compare again…", true);
    updateHud();
    if (state.timeLeft <= 0) loseScene();
  }
}

function useHint() {
  if (state.mode !== "play" || state.hints <= 0) return;
  const open = scene().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hints--;
  state.score = Math.max(0, state.score - 150);
  state.hintTarget = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  soundHint();
  say("💡 A golden pulse marks one hiding spot (−150 points).");
  updateHud();
}

/* ---------------- confetti ---------------- */
const confetti = { parts: [], until: 0 };
function launchConfetti() {
  const cv = $("confetti");
  cv.style.display = "block";
  const cols = ["#ffc93c", "#ff5d8f", "#2ee6c8", "#8b7bff", "#ffffff"];
  confetti.parts = Array.from({ length: 170 }, (_, i) => ({
    x: Math.random() * cv.width, y: -30 - Math.random() * 260,
    vx: (Math.random() - 0.5) * 2.4, vy: 2.6 + Math.random() * 3.4,
    w: 6 + Math.random() * 7, h: 9 + Math.random() * 8,
    rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.24,
    col: cols[i % cols.length],
  }));
  confetti.until = performance.now() + 4200;
}
function drawConfetti(now) {
  const cv = $("confetti");
  if (!confetti.parts.length) return;
  const c = cv.getContext("2d");
  c.clearRect(0, 0, cv.width, cv.height);
  for (const p of confetti.parts) {
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
    c.fillStyle = p.col; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); c.restore();
  }
  if (now > confetti.until) { confetti.parts = []; cv.style.display = "none"; }
}

/* ---------------- input ---------------- */
function canvasPos(ev, canvas) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width * 600,
           y: (ev.clientY - r.top) / r.height * 450 };
}
canvasA.addEventListener("click", (ev) => {
  const p = canvasPos(ev, canvasA); guess(p.x, p.y, 0);
});
canvasB.addEventListener("click", (ev) => {
  const p = canvasPos(ev, canvasB); guess(p.x, p.y, 1);
});
$("hintBtn").addEventListener("click", useHint);
$("pauseBtn").addEventListener("click", () => { soundClick(); pauseGame(); });
$("restartBtn").addEventListener("click", () => { soundClick(); startScene(); });
$("menuBtn").addEventListener("click", () => { soundClick(); showCover(); });
$("playBtn").addEventListener("click", () => {
  soundClick();
  if (state.mode === "win") startScene((state.sceneIdx + 1) % SCENES.length);
  else if (state.mode === "pause") pauseGame();
  else startScene();
});
document.querySelectorAll("#difficultyRow button").forEach((btn) =>
  btn.addEventListener("click", () => {
    state.difficulty = btn.dataset.diff;
    document.querySelectorAll("#difficultyRow button").forEach((b) =>
      b.classList.toggle("sel", b === btn));
    soundClick(); updateHud();
  }));

$("sceneCards").innerHTML = SCENES.map((s, i) =>
  `<button type="button" class="sceneCard${i === 0 ? " sel" : ""}" data-scene="${i}">
     <span class="ico">${s.icon}</span><b>${s.name}</b><small>${s.blurb}</small>
   </button>`).join("");
document.querySelectorAll(".sceneCard").forEach((card) =>
  card.addEventListener("click", () => {
    state.sceneIdx = Number(card.dataset.scene);
    document.querySelectorAll(".sceneCard").forEach((el) =>
      el.classList.toggle("sel", el === card));
    soundClick(); updateHud();
  }));

window.addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k === "h") useHint();
  else if (k === "p" || k === "escape") pauseGame();
  else if (k === "r" && state.mode !== "cover") startScene();
  else if (["1", "2", "3", "4"].includes(k)) {
    const idx = Number(k) - 1;
    if (state.mode === "cover") { state.sceneIdx = idx; showCover(); }
    else startScene(idx);
  } else if (k === "tab") {
    ev.preventDefault();
    state.reticle.panel = state.reticle.panel ? 0 : 1;
    state.reticle.shown = true;
  } else if (k.startsWith("arrow") || ["w", "a", "s", "d"].includes(k)) {
    ev.preventDefault();
    const step = ev.shiftKey ? 44 : 18, r = state.reticle;
    r.shown = true;
    if (k === "arrowleft" || k === "a") r.x -= step;
    if (k === "arrowright" || k === "d") r.x += step;
    if (k === "arrowup" || k === "w") r.y -= step;
    if (k === "arrowdown" || k === "s") r.y += step;
    r.x = Math.max(8, Math.min(592, r.x));
    r.y = Math.max(8, Math.min(442, r.y));
  } else if ((k === "enter" || k === " ") && state.mode === "play") {
    ev.preventDefault();
    guess(state.reticle.x, state.reticle.y, state.reticle.panel);
  }
});

/* ---------------- screenshot presets ---------------- */
function applyShot(name) {
  const presets = {
    market:     { scene: 0, found: [0, 1, 2, 4, 7], score: 1450, streak: 3, time: 107 },
    reef:       { scene: 1, found: [1, 4, 8, 9], score: 1100, streak: 2, time: 96 },
    train:      { scene: 2, found: [0, 2, 3, 4, 8, 11], score: 1725, streak: 4, time: 121 },
    greenhouse: { scene: 3, found: [0, 2, 5, 8, 9], score: 1350, streak: 3, time: 88 },
  };
  if (name === "cover") { showCover(); return; }
  const p = presets[name];
  if (!p) return;
  state.shot = true;
  startScene(p.scene);
  state.found = new Set(p.found);
  state.score = p.score; state.streak = p.streak; state.bestStreak = p.streak;
  state.timeLeft = p.time;
  say(`✅ ${scene().diffs[p.found[p.found.length - 1]].label}! ${left()} left.`);
  updateHud();
  if (name === "greenhouse") {
    // win variant handled by ?shot=win below
  }
}
function applyWinShot() {
  state.shot = true;
  startScene(3);
  state.found = new Set(scene().diffs.map((_, i) => i));
  state.score = 2650; state.streak = 6; state.bestStreak = 8;
  state.timeLeft = 64; state.campaign = 0;
  winScene();
}

/* ---------------- main loop ---------------- */
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.mode === "play" && !state.shot) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== state.lastTickSec) {
      state.lastTickSec = sec;
      if (sec <= 10 && sec > 0) soundTick();
      updateHud();
    } else {
      $("timerBar").style.width =
        `${Math.max(0, state.timeLeft / state.timeTotal) * 100}%`;
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; loseScene(); }
  }
  state.popups = state.popups.filter((p) => now - p.at < 1200);
  drawPanel(canvasA, false, now);
  drawPanel(canvasB, true, now);
  drawConfetti(now);
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(location.search).get("shot");
if (shot === "win") applyWinShot();
else if (shot) applyShot(shot);
else showCover();
updateHud();
requestAnimationFrame(frame);
