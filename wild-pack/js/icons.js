// Painted 96px icons generated on canvas — no external art, no Blizzard assets.
// Slots supply the metal frame; these supply the "painting" inside it.

const S = 96;
const cache = new Map();

function surface(key, paint) {
  let url = cache.get(key);
  if (url) return url;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  paint(g);
  vignette(g);
  url = c.toDataURL("image/png");
  cache.set(key, url);
  return url;
}

function bg(g, inner, outer) {
  const gr = g.createRadialGradient(40, 30, 4, 48, 48, 74);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, outer);
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
}

function vignette(g) {
  const gr = g.createRadialGradient(48, 44, 18, 48, 48, 68);
  gr.addColorStop(0, "rgba(0,0,0,0)");
  gr.addColorStop(1, "rgba(0,0,0,.46)");
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  g.strokeStyle = "rgba(0,0,0,.6)";
  g.lineWidth = 2;
  g.strokeRect(1, 1, S - 2, S - 2);
}

function gold(g, y0 = 0, y1 = S) {
  const gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, "#f6e3a6");
  gr.addColorStop(0.45, "#cfa64f");
  gr.addColorStop(1, "#7a5a22");
  return gr;
}

function ink(g, w = 2) {
  g.strokeStyle = "rgba(0,0,0,.62)";
  g.lineWidth = w;
  g.stroke();
}

// ---------------------------------------------------------------- combat
function sword(g) {
  bg(g, "#4a1c16", "#150806");
  g.save();
  g.translate(48, 48);
  g.rotate(-Math.PI / 4);
  g.translate(-48, -48);

  const blade = g.createLinearGradient(40, 0, 57, 0);
  blade.addColorStop(0, "#f4f8fa");
  blade.addColorStop(0.5, "#bcc7ce");
  blade.addColorStop(1, "#657079");
  g.fillStyle = blade;
  g.beginPath();
  g.moveTo(48, 9);
  g.lineTo(56, 19);
  g.lineTo(56, 60);
  g.lineTo(40, 60);
  g.lineTo(40, 19);
  g.closePath();
  g.fill();
  ink(g);

  g.strokeStyle = "rgba(255,255,255,.5)";
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(48, 15);
  g.lineTo(48, 56);
  g.stroke();

  g.fillStyle = gold(g, 58, 68);
  g.fillRect(29, 59, 38, 8);
  ink(g);

  g.fillStyle = "#4b2f19";
  g.fillRect(43, 67, 10, 16);
  ink(g);
  g.fillStyle = "#2a1a0e";
  for (let y = 70; y < 82; y += 4) g.fillRect(43, y, 10, 1.5);

  g.fillStyle = gold(g, 80, 92);
  g.beginPath();
  g.arc(48, 86, 5, 0, Math.PI * 2);
  g.fill();
  ink(g);
  g.restore();
}

function bolt(g) {
  bg(g, "#1b2c48", "#070c14");
  const gr = g.createLinearGradient(0, 10, 0, 88);
  gr.addColorStop(0, "#f4fbff");
  gr.addColorStop(0.4, "#8fd4ff");
  gr.addColorStop(1, "#2f7fb8");
  g.fillStyle = gr;
  g.beginPath();
  g.moveTo(54, 8);
  g.lineTo(28, 52);
  g.lineTo(45, 52);
  g.lineTo(38, 88);
  g.lineTo(70, 40);
  g.lineTo(52, 40);
  g.lineTo(59, 8);
  g.closePath();
  g.fill();
  ink(g, 2.4);
  g.strokeStyle = "rgba(190,235,255,.7)";
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(53, 14);
  g.lineTo(40, 45);
  g.stroke();
}

function shield(g) {
  bg(g, "#26333f", "#080b0f");
  const outer = () => {
    g.beginPath();
    g.moveTo(48, 8);
    g.lineTo(80, 20);
    g.lineTo(80, 46);
    g.bezierCurveTo(80, 66, 66, 80, 48, 89);
    g.bezierCurveTo(30, 80, 16, 66, 16, 46);
    g.lineTo(16, 20);
    g.closePath();
  };
  outer();
  g.fillStyle = gold(g, 8, 90);
  g.fill();
  ink(g);

  g.save();
  g.translate(48, 48);
  g.scale(0.8, 0.8);
  g.translate(-48, -48);
  outer();
  const field = g.createLinearGradient(0, 16, 0, 84);
  field.addColorStop(0, "#5f8fbe");
  field.addColorStop(1, "#1c3a58");
  g.fillStyle = field;
  g.fill();
  g.strokeStyle = "rgba(0,0,0,.45)";
  g.lineWidth = 1.6;
  g.stroke();
  g.restore();

  g.fillStyle = gold(g, 34, 62);
  g.beginPath();
  g.arc(48, 48, 9, 0, Math.PI * 2);
  g.fill();
  ink(g);
  g.strokeStyle = "rgba(255,255,255,.4)";
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(26, 28);
  g.lineTo(26, 46);
  g.stroke();
}

function treat(g) {
  bg(g, "#4a3418", "#140d05");
  g.save();
  g.translate(48, 48);
  g.rotate(-0.62);
  g.translate(-48, -48);

  const bone = g.createLinearGradient(34, 0, 64, 0);
  bone.addColorStop(0, "#fffaf0");
  bone.addColorStop(0.5, "#e2d6bd");
  bone.addColorStop(1, "#a8997a");
  g.fillStyle = bone;
  g.strokeStyle = "rgba(60,40,20,.65)";
  g.lineWidth = 2;

  g.beginPath();
  g.rect(42, 24, 12, 48);
  g.fill();
  g.stroke();
  for (const [x, y] of [[38, 22], [58, 22], [38, 74], [58, 74]]) {
    g.beginPath();
    g.arc(x, y, 7.5, 0, Math.PI * 2);
    g.fill();
    g.stroke();
  }
  g.strokeStyle = "rgba(255,255,255,.6)";
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(45, 30);
  g.lineTo(45, 66);
  g.stroke();
  g.restore();
}

function flee(g) {
  bg(g, "#33200f", "#0e0904");
  const boot = g.createLinearGradient(0, 18, 0, 80);
  boot.addColorStop(0, "#a06a38");
  boot.addColorStop(0.5, "#7a4a24");
  boot.addColorStop(1, "#40260f");
  g.fillStyle = boot;
  g.beginPath();
  g.moveTo(34, 16);
  g.lineTo(55, 16);
  g.lineTo(55, 48);
  g.quadraticCurveTo(55, 58, 66, 61);
  g.lineTo(73, 63);
  g.lineTo(73, 78);
  g.lineTo(30, 78);
  g.lineTo(30, 58);
  g.lineTo(36, 47);
  g.closePath();
  g.fill();
  ink(g);
  g.fillStyle = "#231607";
  g.fillRect(28, 76, 47, 7);
  g.fillStyle = gold(g, 28, 40);
  g.fillRect(42, 28, 12, 9);
  g.strokeStyle = "rgba(0,0,0,.5)";
  g.lineWidth = 1.2;
  g.strokeRect(42, 28, 12, 9);
  g.strokeStyle = "rgba(255,255,255,.25)";
  g.beginPath();
  g.moveTo(38, 20);
  g.lineTo(38, 46);
  g.stroke();
}

// ---------------------------------------------------------------- world actions
function ball(g) {
  bg(g, "#263f16", "#080f04");
  const gr = g.createRadialGradient(38, 32, 6, 48, 48, 34);
  gr.addColorStop(0, "#f2f8ac");
  gr.addColorStop(0.6, "#c8dc5a");
  gr.addColorStop(1, "#7a9a2c");
  g.fillStyle = gr;
  g.beginPath();
  g.arc(48, 48, 31, 0, Math.PI * 2);
  g.fill();
  ink(g, 2.4);
  g.strokeStyle = "rgba(255,255,255,.9)";
  g.lineWidth = 2.6;
  g.beginPath();
  g.moveTo(25, 32);
  g.bezierCurveTo(42, 38, 44, 60, 32, 74);
  g.moveTo(71, 24);
  g.bezierCurveTo(54, 34, 54, 58, 66, 70);
  g.stroke();
  g.strokeStyle = "rgba(255,255,255,.35)";
  g.beginPath();
  g.arc(48, 48, 26, Math.PI * 0.9, Math.PI * 1.5);
  g.stroke();
}

function recall(g) {
  bg(g, "#45300f", "#120c03");
  const brass = g.createLinearGradient(0, 20, 0, 80);
  brass.addColorStop(0, "#f0d38a");
  brass.addColorStop(0.45, "#c39640");
  brass.addColorStop(1, "#6e4c18");
  g.fillStyle = brass;
  g.beginPath();
  g.moveTo(22, 74);
  g.bezierCurveTo(22, 40, 44, 22, 76, 20);
  g.lineTo(78, 34);
  g.bezierCurveTo(52, 38, 38, 52, 38, 74);
  g.closePath();
  g.fill();
  ink(g);
  g.fillStyle = "#2b1c08";
  g.beginPath();
  g.ellipse(32, 70, 10, 6, -0.35, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = gold(g, 18, 38);
  g.beginPath();
  g.arc(77, 27, 6, 0, Math.PI * 2);
  g.fill();
  ink(g, 1.5);
  g.strokeStyle = "rgba(90,60,20,.55)";
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(56, 28);
  g.bezierCurveTo(46, 34, 40, 44, 40, 54);
  g.stroke();
  g.strokeStyle = "rgba(255,236,180,.5)";
  g.lineWidth = 2;
  g.beginPath();
  g.arc(78, 16, 10, 0.6, 2.2);
  g.stroke();
}

function map(g) {
  bg(g, "#332b1a", "#0b0904");
  g.save();
  g.translate(48, 48);
  g.rotate(-0.1);
  g.translate(-48, -48);
  const paper = g.createLinearGradient(0, 14, 0, 82);
  paper.addColorStop(0, "#e5d3a8");
  paper.addColorStop(1, "#c0a678");
  g.fillStyle = paper;
  g.fillRect(20, 14, 56, 68);
  g.strokeStyle = "rgba(60,42,20,.75)";
  g.lineWidth = 2;
  g.strokeRect(20, 14, 56, 68);
  g.strokeStyle = "rgba(90,68,36,.35)";
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(38, 15);
  g.lineTo(38, 81);
  g.moveTo(56, 15);
  g.lineTo(56, 81);
  g.stroke();
  g.strokeStyle = "rgba(96,64,28,.65)";
  g.lineWidth = 2;
  g.setLineDash([4, 3]);
  g.beginPath();
  g.moveTo(28, 66);
  g.bezierCurveTo(40, 54, 44, 44, 50, 34);
  g.stroke();
  g.setLineDash([]);
  g.strokeStyle = "#8a2418";
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(46, 30);
  g.lineTo(56, 40);
  g.moveTo(56, 30);
  g.lineTo(46, 40);
  g.stroke();
  g.restore();
}

function paw(g) {
  bg(g, "#20251a", "#070905");
  const pad = g.createLinearGradient(0, 24, 0, 76);
  pad.addColorStop(0, "#f0e4c6");
  pad.addColorStop(1, "#b6a37a");
  g.fillStyle = pad;
  for (const [x, y, r] of [[30, 34, 6.5], [44, 27, 7], [59, 29, 6.5], [71, 41, 6]]) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  g.beginPath();
  g.ellipse(48, 62, 17, 15, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(30,22,10,.4)";
  g.lineWidth = 1.3;
  g.stroke();
}

function leash(g) {
  bg(g, "#2b1c08", "#0a0703");
  const leather = g.createLinearGradient(0, 20, 0, 80);
  leather.addColorStop(0, "#a06a38");
  leather.addColorStop(0.5, "#7a4a24");
  leather.addColorStop(1, "#40260f");
  g.strokeStyle = leather;
  g.lineWidth = 9;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(30, 82);
  g.lineTo(66, 14);
  g.stroke();
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(48, 38);
  g.lineTo(70, 30);
  g.moveTo(40, 54);
  g.lineTo(24, 46);
  g.stroke();
  g.fillStyle = "#c9b18a";
  g.fillRect(28, 72, 40, 10);
  ink(g);
  g.strokeStyle = "rgba(255,240,200,.22)";
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(36, 74);
  g.lineTo(58, 26);
  g.stroke();
}

function pouch(g) {
  bg(g, "#26351c", "#080d05");
  const cloth = g.createLinearGradient(0, 18, 0, 84);
  cloth.addColorStop(0, "#c9b18a");
  cloth.addColorStop(1, "#7a5a3a");
  g.fillStyle = cloth;
  g.beginPath();
  g.moveTo(24, 74);
  g.lineTo(24, 22);
  g.bezierCurveTo(24, 16, 32, 14, 40, 14);
  g.lineTo(56, 14);
  g.bezierCurveTo(64, 14, 72, 16, 72, 22);
  g.lineTo(72, 74);
  g.lineTo(24, 74);
  g.fill();
  ink(g);
  g.fillStyle = gold(g, 20, 36);
  g.fillRect(30, 16, 36, 6);
  ink(g);
  g.fillStyle = "rgba(255,240,200,.25)";
  g.fillRect(34, 18, 28, 2);
}

function bed(g) {
  bg(g, "#26351c", "#080d05");
  const wool = g.createLinearGradient(0, 14, 0, 84);
  wool.addColorStop(0, "#f4e9d8");
  wool.addColorStop(1, "#c9b18a");
  g.fillStyle = wool;
  g.fillRect(22, 52, 52, 16);
  ink(g);
  g.fillStyle = "#2b2f36";
  g.fillRect(20, 50, 56, 4);
  g.fillRect(18, 48, 60, 4);
  g.fillStyle = gold(g, 30, 42);
  g.fillRect(42, 56, 12, 6);
  ink(g);
  g.fillStyle = "rgba(255,240,200,.25)";
  g.fillRect(44, 58, 8, 2);
}

function bowl(g) {
  bg(g, "#1b2c48", "#070c14");
  const tin = g.createLinearGradient(0, 20, 0, 80);
  tin.addColorStop(0, "#b9c2c6");
  tin.addColorStop(1, "#7a868a");
  g.fillStyle = tin;
  g.beginPath();
  g.ellipse(48, 62, 28, 10, 0, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.moveTo(20, 62);
  g.lineTo(20, 26);
  g.bezierCurveTo(20, 18, 28, 16, 36, 16);
  g.lineTo(60, 16);
  g.bezierCurveTo(68, 16, 76, 18, 76, 26);
  g.lineTo(76, 62);
  g.lineTo(20, 62);
  g.fill();
  ink(g);
  g.fillStyle = "#c9d1d9";
  g.fillRect(34, 62, 28, 4);
  g.fillStyle = "rgba(220,230,235,.35)";
  g.beginPath();
  g.ellipse(48, 64, 22, 6, 0, 0, Math.PI * 2);
  g.fill();
}

function pack(g) {
  bg(g, "#2b1c08", "#0a0703");
  const canvas = g.createLinearGradient(0, 18, 0, 84);
  canvas.addColorStop(0, "#8a6d2b");
  canvas.addColorStop(1, "#5c4620");
  g.fillStyle = canvas;
  g.beginPath();
  g.moveTo(22, 74);
  g.lineTo(22, 20);
  g.bezierCurveTo(22, 14, 30, 12, 38, 12);
  g.lineTo(58, 12);
  g.bezierCurveTo(66, 12, 74, 14, 74, 20);
  g.lineTo(74, 74);
  g.lineTo(22, 74);
  g.fill();
  ink(g);
  g.fillStyle = gold(g, 28, 40);
  g.fillRect(40, 16, 16, 8);
  ink(g);
  g.fillStyle = "rgba(255,240,200,.22)";
  g.fillRect(44, 18, 8, 2);
}

function collar(g) {
  bg(g, "#201a12", "#070503");
  const leather = g.createLinearGradient(0, 30, 0, 70);
  leather.addColorStop(0, "#7a4a24");
  leather.addColorStop(1, "#40260f");
  g.fillStyle = leather;
  g.beginPath();
  g.moveTo(20, 50);
  g.lineTo(20, 44);
  g.bezierCurveTo(20, 36, 40, 34, 48, 34);
  g.lineTo(56, 34);
  g.bezierCurveTo(64, 34, 72, 36, 72, 44);
  g.lineTo(72, 50);
  g.lineTo(20, 50);
  g.fill();
  ink(g);
  g.fillStyle = gold(g, 36, 44);
  g.fillRect(44, 38, 8, 6);
  ink(g);
  g.fillStyle = "#231607";
  g.beginPath();
  g.arc(48, 42, 3, 0, Math.PI * 2);
  g.fill();
}

function sweater(g) {
  bg(g, "#1b2c48", "#070c14");
  const wool = g.createLinearGradient(0, 26, 0, 76);
  wool.addColorStop(0, "#c9b18a");
  wool.addColorStop(1, "#8a6d2b");
  g.fillStyle = wool;
  g.beginPath();
  g.moveTo(24, 50);
  g.lineTo(24, 28);
  g.bezierCurveTo(24, 22, 32, 20, 40, 20);
  g.lineTo(56, 20);
  g.bezierCurveTo(64, 20, 72, 22, 72, 28);
  g.lineTo(72, 50);
  g.lineTo(24, 50);
  g.fill();
  ink(g);
  g.fillStyle = "#7a5a3a";
  g.fillRect(40, 42, 16, 6);
  ink(g);
  g.fillStyle = "rgba(255,240,200,.25)";
  g.fillRect(44, 44, 8, 2);
}

function booties(g) {
  bg(g, "#2b1c08", "#0a0703");
  const leather = g.createLinearGradient(0, 40, 0, 82);
  leather.addColorStop(0, "#a06a38");
  leather.addColorStop(1, "#40260f");
  for (const x of [30, 62]) {
    g.fillStyle = leather;
    g.beginPath();
    g.moveTo(x, 80);
    g.lineTo(x - 6, 56);
    g.lineTo(x + 6, 56);
    g.lineTo(x + 6, 80);
    g.fill();
    ink(g);
    g.fillStyle = "#231607";
    g.beginPath();
    g.ellipse(x, 58, 4, 4, 0, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = gold(g, 34, 44);
  g.fillRect(32, 66, 4, 6);
  g.fillRect(60, 66, 4, 6);
  ink(g);
}

function charm(g) {
  bg(g, "#1a1510", "#050403");
  g.fillStyle = gold(g, 8, 90);
  g.beginPath();
  g.moveTo(48, 12);
  g.lineTo(54, 22);
  g.arc(48, 28, 10, 0, Math.PI * 2);
  g.lineTo(42, 22);
  g.closePath();
  g.fill();
  ink(g);
  g.fillStyle = "#e9b7b7";
  g.beginPath();
  g.arc(48, 34, 6, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(0,0,0,.6)";
  g.lineWidth = 1;
  g.stroke();
  g.fillStyle = "#ffd166";
  g.beginPath();
  g.arc(48, 34, 2, 0, Math.PI * 2);
  g.fill();
}

function stick(g) {
  bg(g, "#26351c", "#080d05");
  g.save();
  g.translate(48, 48);
  g.rotate(-0.5);
  g.translate(-48, -48);
  const wood = g.createLinearGradient(34, 0, 62, 0);
  wood.addColorStop(0, "#8a6134");
  wood.addColorStop(0.5, "#5c3d1d");
  wood.addColorStop(1, "#33200d");
  g.strokeStyle = wood;
  g.lineWidth = 9;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(30, 82);
  g.lineTo(64, 16);
  g.stroke();
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(52, 38);
  g.lineTo(70, 30);
  g.moveTo(44, 54);
  g.lineTo(28, 46);
  g.stroke();
  g.strokeStyle = "rgba(255,240,200,.22)";
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(36, 74);
  g.lineTo(58, 26);
  g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- portraits
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f), gr = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
  return `rgb(${r},${gr},${b})`;
}

// Walker bust painted from the creator choices, so the frame portrait
// matches the person you made instead of one stock face.
function paintBust(g, look = {}) {
  const shirtCol = look.shirt || "#4d5f6b";
  const skinCol = look.skin || "#e2b183";
  const hairCol = look.hair || "#3a2a1a";
  bg(g, "#3a3120", "#0b0905");
  const shirt = g.createLinearGradient(0, 54, 0, 92);
  shirt.addColorStop(0, shirtCol);
  shirt.addColorStop(1, shade(shirtCol, 0.55));
  g.fillStyle = shirt;
  g.beginPath();
  g.moveTo(14, 92);
  g.bezierCurveTo(16, 64, 30, 54, 48, 54);
  g.bezierCurveTo(66, 54, 80, 64, 82, 92);
  g.closePath();
  g.fill();

  const skin = g.createLinearGradient(30, 18, 66, 46);
  skin.addColorStop(0, skinCol);
  skin.addColorStop(1, shade(skinCol, 0.72));
  g.fillStyle = skin;
  g.beginPath();
  g.arc(48, 34, 14, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(60,34,18,.5)";
  g.lineWidth = 1.4;
  g.stroke();

  // hair styles match the porch creator: 0 short, 1 bun, 2 spiky, 3 bald
  const hStyle = Number(look.hairStyle) || 0;
  g.fillStyle = hairCol;
  if (hStyle !== 3) {
    g.beginPath();
    g.arc(48, 30, 14.5, Math.PI * 1.02, Math.PI * 1.98);
    g.fill();
    g.fillRect(33.5, 30, 4, look.body === "fem" && hStyle === 0 ? 12 : 8);
    g.fillRect(58.5, 30, 4, look.body === "fem" && hStyle === 0 ? 12 : 8);
  }
  if (hStyle === 1) { g.beginPath(); g.arc(48, 15, 5, 0, Math.PI * 2); g.fill(); }
  if (hStyle === 2) {
    for (const x of [38, 48, 58]) { g.beginPath(); g.moveTo(x - 4, 22); g.lineTo(x, 10); g.lineTo(x + 4, 22); g.closePath(); g.fill(); }
  }

  if (look.hat) {
    g.fillStyle = "#c9b18a";
    g.beginPath();
    g.moveTo(35, 29);
    g.lineTo(37, 16);
    g.lineTo(59, 16);
    g.lineTo(61, 29);
    g.closePath();
    g.fill();
    g.strokeStyle = "rgba(60,40,20,.5)";
    g.lineWidth = 1.2;
    g.stroke();
    g.fillStyle = shade("#c9b18a", 0.78);
    g.beginPath();
    g.ellipse(48, 30, 22, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
  }

  g.fillStyle = "#241a10";
  g.beginPath();
  g.arc(43, 35, 1.6, 0, Math.PI * 2);
  g.arc(53, 35, 1.6, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(80,44,24,.7)";
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(44, 41);
  g.lineTo(52, 41);
  g.stroke();

  g.fillStyle = "#20160c";
  g.fillRect(26, 86, 44, 8);
}

const bust = (g) => paintBust(g);

// Lou's portrait (site DEX colors): golden coat, tan muzzle, perky ears —
// the black dog portrait is Lola's.
function dogGold(g) {
  bg(g, "#1f242e", "#07090c");
  const fur = g.createLinearGradient(0, 16, 0, 82);
  fur.addColorStop(0, "#d99a26");
  fur.addColorStop(1, "#9c6400");
  g.fillStyle = fur;

  // perky ears
  g.fillStyle = "#b5651d";
  g.beginPath();
  g.moveTo(22, 36); g.lineTo(28, 12); g.lineTo(42, 28); g.closePath(); g.fill();
  g.beginPath();
  g.moveTo(74, 36); g.lineTo(68, 12); g.lineTo(54, 28); g.closePath(); g.fill();

  // head
  g.fillStyle = fur;
  g.beginPath();
  g.arc(48, 42, 22, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(0,0,0,.5)";
  g.lineWidth = 1.6;
  g.stroke();

  // muzzle
  g.fillStyle = "#deb887";
  g.beginPath();
  g.ellipse(48, 56, 12, 9, 0, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = "#141414";
  g.beginPath();
  g.ellipse(48, 52, 4.5, 3.5, 0, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = "#181a1f";
  g.beginPath();
  g.arc(39, 40, 2.4, 0, Math.PI * 2);
  g.arc(57, 40, 2.4, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(255,255,255,.7)";
  g.beginPath();
  g.arc(40, 39, 0.9, 0, Math.PI * 2);
  g.arc(58, 39, 0.9, 0, Math.PI * 2);
  g.fill();

  g.strokeStyle = "rgba(0,0,0,.6)";
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(48, 56);
  g.lineTo(48, 60);
  g.moveTo(42, 60);
  g.quadraticCurveTo(48, 64, 54, 60);
  g.stroke();
}

function dog(g) {
  bg(g, "#574c3c", "#1a1510"); // lighter backdrop so Lola's black coat reads
  const fur = g.createLinearGradient(0, 16, 0, 82);
  fur.addColorStop(0, "#34363e");
  fur.addColorStop(1, "#14151a");
  g.fillStyle = fur;

  // ears (near-black on black, kept just readable)
  g.fillStyle = "#0b0c0f";
  g.beginPath();
  g.ellipse(29, 32, 9, 18, 0.5, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.ellipse(67, 32, 9, 18, -0.5, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = fur;
  // head
  g.beginPath();
  g.arc(48, 42, 22, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(60,40,20,.4)";
  g.lineWidth = 1.6;
  g.stroke();

  // muzzle
  g.fillStyle = "#fbf6ea";
  g.beginPath();
  g.ellipse(48, 56, 12, 9, 0, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = "#141414";
  g.beginPath();
  g.ellipse(48, 52, 4.5, 3.5, 0, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = "#8b4513";
  g.beginPath();
  g.arc(39, 40, 2.4, 0, Math.PI * 2);
  g.arc(57, 40, 2.4, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(255,255,255,.7)";
  g.beginPath();
  g.arc(40, 39, 0.9, 0, Math.PI * 2);
  g.arc(58, 39, 0.9, 0, Math.PI * 2);
  g.fill();

  g.strokeStyle = "rgba(90,60,30,.6)";
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(48, 56);
  g.lineTo(48, 60);
  g.moveTo(42, 60);
  g.quadraticCurveTo(48, 64, 54, 60);
  g.stroke();
}

function fang(g) {
  bg(g, "#3a1410", "#0b0504");
  g.fillStyle = "#3a3a3e";
  g.beginPath();
  g.arc(48, 44, 24, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#26262a";
  g.beginPath();
  g.moveTo(24, 36);
  g.lineTo(34, 12);
  g.lineTo(44, 30);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(72, 36);
  g.lineTo(62, 12);
  g.lineTo(52, 30);
  g.closePath();
  g.fill();

  g.fillStyle = "#ff4a3a";
  g.beginPath();
  g.arc(39, 42, 3, 0, Math.PI * 2);
  g.arc(57, 42, 3, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = "#f5efe0";
  for (const x of [39, 48, 57]) {
    g.beginPath();
    g.moveTo(x - 4, 56);
    g.lineTo(x + 4, 56);
    g.lineTo(x, 70);
    g.closePath();
    g.fill();
  }
  g.fillStyle = "#1a0e0c";
  g.beginPath();
  g.ellipse(48, 54, 12, 6, 0, 0, Math.PI * 2);
  g.fill();
}

// ---------------------------------------------------------------- exports
const PAINTERS = {
  attack: sword,
  bolt,
  ability: (g) => {
    bg(g, "#241a3a", "#080510");
    const glow = g.createRadialGradient(48, 48, 2, 48, 48, 34);
    glow.addColorStop(0, "rgba(168,120,255,.75)");
    glow.addColorStop(1, "rgba(80,40,160,0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, S, S);
    g.fillStyle = gold(g, 14, 84);
    g.beginPath();
    g.moveTo(48, 10);
    g.lineTo(56, 40);
    g.lineTo(86, 48);
    g.lineTo(56, 56);
    g.lineTo(48, 86);
    g.lineTo(40, 56);
    g.lineTo(10, 48);
    g.lineTo(40, 40);
    g.closePath();
    g.fill();
    ink(g, 2);
    g.fillStyle = "#fff6d8";
    g.beginPath();
    g.arc(48, 48, 4.5, 0, Math.PI * 2);
    g.fill();
  },
  defend: shield,
  treat,
  flee,
  ball,
  recall,
  map,
  paw,
  stick,
  leash,
  pouch,
  bed,
  bowl,
  pack,
  collar,
  sweater,
  booties,
  charm,
  bust,
  dog,
  dogGold,
  fang,
};

export function iconURL(name) {
  const paint = PAINTERS[name] || PAINTERS.ability;
  return surface("icon:" + name, paint);
}

export function abilityIcon(cls, spec) {
  if (cls === "Guard") return "defend";
  if (cls === "Spirit") return "bolt";
  if (cls === "Spark") return "bolt";
  if (cls === "Scout") return "attack";
  if (cls === "Ranger") return "attack";
  if (cls === "Brawler") return "defend";
  if (cls === "Mender") return "treat";
  if (cls === "Hex") return "fang";
  if (cls === "Tracker") return "paw";
  if (cls === "Walker") return spec === "Runner" ? "stick" : spec === "Keeper" ? "treat" : "paw";
  return "ability";
}

export function portraitURL(kind, look) {
  if (kind === "bust" && look) {
    const key = `bust:${look.skin || ""}|${look.shirt || ""}|${look.hair || ""}|${look.body || ""}|${look.hairStyle || 0}|${look.hat ? "hat" : "nohat"}`;
    return surface("portrait:" + key, (g) => paintBust(g, look));
  }
  const name = kind === "dog" ? "dog" : kind === "dogGold" ? "dogGold" : kind === "foe" ? "fang" : "bust";
  return surface("portrait:" + name, PAINTERS[name]);
}
