// Procedural canvas textures — painterly, tileable, no external assets.
import * as THREE from "three";

const S = 256;

function rng(seed) {
  let x = (seed >>> 0) || 1;
  return () => {
    x = (x * 1664525 + 1013904223) >>> 0;
    return x / 4294967296;
  };
}

function canvasTexture(draw) {
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Draw an ellipse 9 times (3x3 wrap) so the tile wraps cleanly.
function blob(g, x, y, rx, ry, rot) {
  for (const dx of [-S, 0, S]) {
    for (const dy of [-S, 0, S]) {
      g.beginPath();
      g.ellipse(x + dx, y + dy, rx, ry, rot, 0, Math.PI * 2);
      g.fill();
    }
  }
}

function dot(g, x, y, s) {
  for (const dx of [-S, 0, S]) {
    for (const dy of [-S, 0, S]) g.fillRect(x + dx, y + dy, s, s);
  }
}

export function groundTexture(p, seed = 1) {
  // p: { base, blobs:[[color, alpha, count, rMin, rMax]], specks:[[color, alpha, count, size]] }
  return canvasTexture((g) => {
    const R = rng(seed);
    g.fillStyle = p.base;
    g.fillRect(0, 0, S, S);
    for (const [color, alpha, count, rMin, rMax] of p.blobs || []) {
      g.fillStyle = color;
      g.globalAlpha = alpha * 0.8;
      for (let i = 0; i < count; i++) {
        blob(g, R() * S, R() * S, rMin + R() * (rMax - rMin), (rMin + R() * (rMax - rMin)) * (0.6 + R() * 0.5), R() * Math.PI);
      }
    }
    for (const [color, alpha, count, size] of p.specks || []) {
      g.fillStyle = color;
      g.globalAlpha = alpha * 0.4;
      for (let i = 0; i < count; i++) dot(g, R() * S, R() * S, size);
    }
    g.globalAlpha = 1;
  });
}

export function barkTexture(p = {}, seed = 7) {
  return canvasTexture((g) => {
    const R = rng(seed);
    g.fillStyle = p.base || "#5c4630";
    g.fillRect(0, 0, S, S);
    const cols = p.cols || ["#6d5439", "#4a3826", "#7d6444", "#3d2c1c"];
    for (let i = 0; i < 110; i++) {
      g.fillStyle = cols[(R() * cols.length) | 0];
      g.globalAlpha = 0.35 + R() * 0.5;
      const x = R() * S, y = R() * S;
      g.save();
      g.translate(x, y);
      g.rotate((R() - 0.5) * 0.15);
      for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
        g.beginPath();
        g.ellipse(dx, dy, 2 + R() * 6, 14 + R() * 40, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }
    g.globalAlpha = 0.5;
    g.fillStyle = p.moss || "#3e6b34";
    for (let i = 0; i < 30; i++) blob(g, R() * S, S * 0.55 + R() * S * 0.45, 3 + R() * 7, 2 + R() * 5, 0);
    g.globalAlpha = 1;
  });
}
