(function () {
  const RPG = window.LolaRPG;
  if (!RPG) return;
  const st = RPG.state, H = 120, GY = 100, LEN = 1500;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const cv = document.getElementById("world"), g = cv.getContext("2d");
  let W = 200, paused = false, attract = true, inGame = false;
  function fit() { const sc = Math.min(innerHeight / H, innerWidth / 160); W = Math.ceil(innerWidth / sc); cv.width = W; cv.height = H; cv.style.width = W * sc + "px"; cv.style.height = H * sc + "px"; g.imageSmoothingEnabled = false; }
  fit(); addEventListener("resize", fit);
  const say = (m) => { const e = document.getElementById("mMsg"); if (e) e.textContent = m; };
  const score = () => { const e = document.getElementById("hudStat"); if (e) e.textContent = `LV.${st.lvl} · XP ${st.xp} · ${st.lead}`; };
  score(); addEventListener("lolasys:rpg-update", score);
 
  // ---- level ----
  const mk = (x, y, t) => ({ x, y, t, got: false });
  const plats = [[210, 22, 44], [280, 44, 44], [520, 24, 60], [640, 46, 44], [900, 22, 50], [970, 44, 50], [1180, 26, 70]].map(([x, h, w]) => ({ x, y: GY - h, w }));
  const items = [mk(120, GY - 8, "ball"), mk(228, GY - 34, "mouse"), mk(298, GY - 56, "cone"), mk(430, GY - 8, "ball"), mk(545, GY - 36, "cone"), mk(660, GY - 58, "mouse"), mk(930, GY - 34, "ball"), mk(990, GY - 56, "cone"), mk(1100, GY - 8, "mouse"), mk(1210, GY - 38, "ball")];
  const slimes = [[360, 330, 420], [760, 700, 820], [1060, 1010, 1140], [1330, 1290, 1380]].map(([x, min, max]) => ({ x, min, max, d: 1, alive: true }));
  const bush = { x: 600, used: false };
  const goalX = LEN - 36;
 
  // ---- sprites from the DEX svgs ----
  const imgs = {};
  const sprite = (id) => {
    if (!imgs[id]) {
      const d = RPG.DEX[id] || RPG.DEX.LOLA, im = new Image();
      im.src = "data:image/svg+xml;utf8," + encodeURIComponent(d.svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"'));
      imgs[id] = im;
    }
    return imgs[id];
  };
 
  // ---- backdrop gradients ----
  const sky = g.createLinearGradient(0, 0, 0, GY);
  sky.addColorStop(0, "#26456e"); sky.addColorStop(0.6, "#6fa8b5"); sky.addColorStop(1, "#f2d7a6");
  const earth = g.createLinearGradient(0, GY, 0, H);
  earth.addColorStop(0, "#52b788"); earth.addColorStop(0.25, "#3d8b63"); earth.addColorStop(1, "#1b4332");
  const fog = g.createLinearGradient(0, GY - 30, 0, GY);
  fog.addColorStop(0, "rgba(242,215,166,0)"); fog.addColorStop(1, "rgba(242,215,166,.35)");
  const tri = (a, b, c, d, e, f) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.lineTo(e, f); g.fill(); };
 
  // ---- input ----
  const keys = {}, touch = {};
  const clearTouch = () => { touch.l = touch.r = touch.j = false; };
  addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (paused || !inGame || !["arrowleft", "arrowright", "arrowup", " ", "a", "d", "w"].includes(k) || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    e.preventDefault(); keys[k] = true;
  });
  addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });
  document.querySelectorAll(".touchpad [data-t]").forEach(b => { const k = b.dataset.t; b.addEventListener("pointerdown", (e) => { e.preventDefault(); touch[k] = true; }); ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, () => { touch[k] = false; })); });
    document.getElementById("shopBtn").onclick = () => RPG.talkNPC("CASSINI");
  document.getElementById("swapBtn").onclick = () => {
    const i = st.party.indexOf(st.lead);
    st.lead = st.party[(i + 1) % st.party.length] || "LOLA";
    RPG.save(); say(`Lead: ${st.lead}`);
  };
 
  // ---- state ----
  const p = { x: 20, y: GY, vx: 0, vy: 0, on: true, face: 1 };
  let hurt = 0, cp = 0, done = false, t = 0, cam = 0, last = performance.now();
  const trail = [], pops = [];
  const pop = (txt, x, y) => pops.push({ txt, x, y, life: 50 });
 
  function complete() {
    const first = !st.badges.includes("meadow");
    st.xp += 30; st.maxFloor = Math.max(st.maxFloor, 2);
    RPG.unlockBadge("meadow"); RPG.save();
    RPG.openModal({
      tag: "SCROLL FOUND", title: first ? "FIRST RUN COMPLETE" : "RUN COMPLETE",
      body: "📜 You reached the scroll. +30 XP. The meadow resets for another lap.",
      actions: [{ label: "OPEN THE SITE", fn: () => window.LolaHub && window.LolaHub.open("about") }]
    });
    setTimeout(() => { p.x = 20; cp = 0; items.forEach(i => i.got = false); slimes.forEach(s => s.alive = true); done = false; }, 1500);
  }
 
  function update(dt) {
    if (paused || document.querySelector(".rpg-modal")) return; // pause during battles/dialogs
    let L = keys.arrowleft || keys.a || touch.l, R = keys.arrowright || keys.d || touch.r, J = keys.arrowup || keys.w || keys[" "] || touch.j;
    if (attract) { L = false; R = true; J = p.on && (slimes.some(s => s.alive && s.x > p.x && s.x - p.x < 36) || Math.random() < 0.006); }
    p.vx = ((R ? 1 : 0) - (L ? 1 : 0)) * 1.7;
    if (p.vx) p.face = p.vx > 0 ? 1 : -1;
    if (J && p.on) { p.vy = -5.6; p.on = false; }
    const prevY = p.y;
    p.vy = Math.min(7, p.vy + 0.4 * dt);
    p.x = clamp(p.x + p.vx * dt, 0, LEN - 12);
    p.y += p.vy * dt; p.on = false;
    if (p.vy >= 0) for (const q of plats) if (p.x + 10 > q.x && p.x + 2 < q.x + q.w && prevY <= q.y + 1 && p.y >= q.y) { p.y = q.y; p.vy = 0; p.on = true; }
    if (p.y >= GY) { p.y = GY; p.vy = 0; p.on = true; }
    if (hurt > 0) hurt -= dt; else cp = Math.floor(p.x / 400) * 400;
 
    if (!attract) for (const it of items) if (!it.got && Math.abs(p.x + 6 - it.x) < 9 && Math.abs(p.y - 7 - it.y) < 10) {
      it.got = true; const pts = it.t === "cone" ? 10 : 5;
      st.xp += pts; RPG.save(); pop(`+${pts}`, it.x, it.y - 6);
    }
    for (const s of slimes) {
      if (!s.alive) continue;
      s.x += s.d * 0.45 * dt; if (s.x < s.min || s.x > s.max) s.d *= -1;
      if (!attract && hurt <= 0 && p.x + 11 > s.x && p.x + 1 < s.x + 10 && p.y > GY - 8) {
        if (p.vy > 0 && p.y < GY - 3) { s.alive = false; p.vy = -3.8; st.xp += 4; RPG.save(); pop("+4", s.x, GY - 12); }
        else { hurt = 60; p.x = cp; p.y = GY; p.vy = 0; say("Oof. Back to the checkpoint."); }
      }
    }
    if (!attract && !bush.used && Math.abs(p.x - bush.x) < 10 && p.y > GY - 6) {
      bush.used = true; setTimeout(() => { bush.used = false; }, 25000);
      const wild = !st.party.includes("SHARK");
      RPG.startBattle({ foeName: wild ? "WILD SHARK" : "MEADOW SLIME", baseHp: 22, catchPet: wild ? "SHARK" : null });
    }
    if (attract && p.x > LEN - 90) { p.x = 20; trail.length = 0; }
    if (!attract && !done && p.x > goalX - 8) { done = true; complete(); }
    trail.unshift({ x: p.x, y: p.y, f: p.face }); if (trail.length > 140) trail.pop();
    for (const q of pops) { q.y -= 0.3 * dt; q.life -= dt; }
    while (pops.length && pops[0].life <= 0) pops.shift();
  }
 
  function pet(id, x, y, f) {
    g.save(); g.translate(Math.round(x + 7 - cam), Math.round(y - 14));
    if (f < 0) g.scale(-1, 1);
    g.drawImage(sprite(id), -7, 0, 14, 14); g.restore();
  }
 
  function draw() {
    cam = Math.round(clamp(p.x - W / 2 + 6, 0, LEN - W));
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = "rgba(255,244,214,.55)"; g.fillRect(Math.round(W * 0.75), 18, 10, 10); // sun
    for (const k of [0, 1, 2]) { // Mt Hood, slow parallax
      const ox = -cam * 0.08 + k * 230 + 10;
      g.fillStyle = "#5d7fa6"; tri(ox, GY - 4, ox + 110, GY - 4, ox + 55, GY - 66);
      g.fillStyle = "#eaf4f4"; tri(ox + 55, GY - 66, ox + 43, GY - 48, ox + 67, GY - 48);
    }
    g.fillStyle = "#2f6b57";
    for (let x = 0; x < W; x += 2) { const h = 16 + Math.sin((x + cam * 0.3) / 22) * 6; g.fillRect(x, GY - h, 2, h); }
    for (let i = -1; i < Math.ceil(W / 34) + 2; i++) { // firs
      const tx = i * 34 - ((cam * 0.55) % 34);
      g.fillStyle = "#1b4332"; tri(tx, GY - 3, tx + 16, GY - 3, tx + 8, GY - 30);
      g.fillStyle = "#245c43"; tri(tx + 3, GY - 12, tx + 13, GY - 12, tx + 8, GY - 30);
    }
    g.fillStyle = fog; g.fillRect(0, GY - 30, W, 30);
    g.fillStyle = earth; g.fillRect(0, GY, W, H - GY);
    g.fillStyle = "#8fd9a8"; g.fillRect(0, GY, W, 1);
    g.fillStyle = "rgba(0,0,0,.18)";
    for (let x = -(cam % 14); x < W; x += 14) g.fillRect(x, GY + 8 + ((x + cam) % 3) * 4, 5, 1);
 
    // signpost near start
    const sx = 70 - cam;
    g.fillStyle = "#5c3a21"; g.fillRect(sx + 9, GY - 14, 2, 14);
    g.fillStyle = "#b08968"; g.fillRect(sx, GY - 20, 36, 8);
    g.fillStyle = "#1b1008"; g.font = "bold 6px monospace"; g.fillText("SCROLL →", sx + 1, GY - 14);
 
    for (const q of plats) {
      const x = q.x - cam; g.fillStyle = "#5c3a21"; g.fillRect(x, q.y, q.w, 5);
      g.fillStyle = "#b08968"; g.fillRect(x, q.y, q.w, 2);
    }
    for (const it of items) {
      if (it.got) continue;
      const x = Math.round(it.x - cam), y = Math.round(it.y + Math.sin((t + it.x) / 12) * 1.5);
      if (it.t === "ball") { g.fillStyle = "#ffd166"; g.fillRect(x - 2, y - 3, 4, 6); g.fillRect(x - 3, y - 2, 6, 4); }
      else if (it.t === "mouse") { g.fillStyle = "#adb5bd"; g.fillRect(x - 3, y - 1, 6, 3); g.fillStyle = "#f1faee"; g.fillRect(x - 3, y - 3, 2, 2); }
      else { g.fillStyle = "#b07d48"; g.fillRect(x - 2, y - 3, 4, 6); g.fillStyle = "#6f4e37"; g.fillRect(x - 1, y - 4, 2, 2); }
    }
    for (const s of slimes) {
      if (!s.alive) continue;
      const x = Math.round(s.x - cam);
      g.fillStyle = "#7b2cbf"; g.fillRect(x, GY - 8, 10, 8); g.fillRect(x + 1, GY - 9, 8, 1);
      g.fillStyle = "#ffd166"; g.fillRect(x + 2, GY - 6, 2, 2); g.fillRect(x + 6, GY - 6, 2, 2);
    }
    const bx = Math.round(bush.x - cam);
    g.fillStyle = "#2d6a4f"; g.fillRect(bx, GY - 10, 14, 10); g.fillStyle = "#40916c"; g.fillRect(bx + 1, GY - 11, 12, 2);
    g.fillStyle = "#ffd166"; g.fillRect(bx + 3, GY - 6, 2, 1); g.fillRect(bx + 9, GY - 6, 2, 1);
 
    const gx = Math.round(goalX - cam), gb = Math.round(Math.sin(t / 14) * 2);
    g.fillStyle = "rgba(244,162,97,.25)"; g.fillRect(gx - 4, GY - 32 + gb, 18, 24);
    g.fillStyle = "#f1e3c0"; g.fillRect(gx, GY - 28 + gb, 10, 16);
    g.fillStyle = "#b07d48"; g.fillRect(gx - 1, GY - 29 + gb, 12, 2); g.fillRect(gx - 1, GY - 13 + gb, 12, 2);
    g.fillStyle = "#6f4e37"; for (let i = 0; i < 3; i++) g.fillRect(gx + 2, GY - 25 + gb + i * 4, 6, 1);
 
    const party = st.party.length ? st.party : ["LOLA"], lead = party.includes(st.lead) ? st.lead : party[0];
    party.filter(id => id !== lead).forEach((id, i) => { const q = trail[(i + 1) * 9] || trail[trail.length - 1] || p; pet(id, q.x, q.y, q.f || 1); });
    if (!(hurt > 0 && Math.floor(t / 4) % 2)) pet(lead, p.x, p.y, p.face);
 
    g.font = "bold 7px monospace"; g.fillStyle = "#ffd166";
    for (const q of pops) g.fillText(q.txt, Math.round(q.x - cam), Math.round(q.y));
  }
 
  (function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(2, (now - last) / 16.667); last = now;
    if (!paused) { t += dt; update(dt); }
    draw();
  })(last);
 
  window.LolaWorld = {
    setPaused(v) { Object.keys(keys).forEach(k => keys[k] = false); clearTouch(); if (v) { paused = inGame; attract = !inGame; } else { paused = false; attract = false; } },
    play() { if (!inGame) { p.x = 20; p.y = GY; p.vy = 0; trail.length = 0; } inGame = true; paused = false; attract = false; },
    isPaused: () => paused
  };
})();
 