// HUD, panels, toast/banner, minimap and battle DOM.
import { iconURL, portraitURL } from "./icons.js";
import { QUESTS } from "./quests.js";

export const $ = (id) => document.getElementById(id);

export function toast(msg, ms = 2400) {
  const t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  t.classList.remove("in");
  void t.offsetWidth;
  t.classList.add("in");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.classList.remove("in"); setTimeout(() => (t.hidden = true), 280); }, ms);
}

export function banner(title, sub) {
  const b = $("banner");
  if (!b) return;
  $("bannerTitle").textContent = title;
  $("bannerSub").textContent = sub;
  b.hidden = false;
  b.classList.remove("in");
  void b.offsetWidth;
  b.classList.add("in");
  clearTimeout(banner._t);
  banner._t = setTimeout(() => { b.classList.remove("in"); setTimeout(() => (b.hidden = true), 400); }, 2200);
}

export function setZoneHeader(name, sub) {
  $("zoneName").textContent = name;
  $("zoneSub").textContent = sub;
}

const bar = (pct, cls) => `<span class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></span>`;

export function renderPartyFrames(state) {
  const box = $("partyFrames");
  const frames = [];
  if (state.companion) {
    const c = state.companion;
    frames.push(`
      <div class="frame pet">
        <div class="portrait" style="background-image:url(${portraitURL(c.class === "Guard" ? "dogGold" : "dog")})"></div>
        <div class="frame-body">
          <div class="frame-name"><b>${c.name}</b><span>${c.class.toUpperCase()}</span></div>
          ${bar((c.hp / c.maxHp) * 100, "hp")}
          <div class="frame-hp">${Math.max(0, Math.round(c.hp))} / ${c.maxHp}</div>
        </div>
      </div>`);
  }
  frames.push(`
    <div class="frame main">
      <div class="portrait" style="background-image:url(${portraitURL("bust", state.look)})"></div>
      <div class="frame-body">
        <div class="frame-name"><b>${state.name || "WALKER"}</b><span>${(state.spec || "TRAINER").toUpperCase()} · LV.${state.lvl || 1}</span></div>
        ${bar((state.hp / state.maxHp) * 100, "hp")}
        <div class="frame-hp">${Math.max(0, Math.round(state.hp))} / ${state.maxHp}</div>
      </div>
    </div>`);
  box.innerHTML = frames.join("");
}

export function renderTarget(mob) {
  const box = $("targetFrame");
  if (!box || !mob) return;
  box.hidden = false;
  box.innerHTML = `
    <div class="tf-portrait" style="background-image:url(${portraitURL("foe")})"></div>
    <div class="tf-body">
      <div class="tf-name">${mob.name}</div>
      ${bar((mob.hp / mob.maxHp) * 100, "hp")}
      <div class="tf-num">${Math.max(0, Math.round(mob.hp))} / ${mob.maxHp}</div>
    </div>`;
}

export function hideTarget() {
  const box = $("targetFrame");
  if (box) box.hidden = true;
}

export function questProgressText(q, state) {
  const delta = (v, start) => Math.max(0, Math.min((v || 0) - (start || 0), q.goal));
  const bosses = Object.keys(state.bossesDown || {}).length;
  if (q.objective === "trust") return `Earn the stray's trust: ball &amp; treats <b>(${Math.min(state.trust, state.trustGoal)}/${state.trustGoal})</b>`;
  if (q.objective === "wins") return `Win battles with your dog <b>(${delta(state.questWins, state.questStartWins)}/${q.goal})</b>`;
  if (q.objective === "gather") return `Gather from grove nodes <b>(${delta(state.gatherCount, state.questStartGather)}/${q.goal})</b>`;
  if (q.objective === "fish") return `Catch a fish (rod + cheese, creek/tide ponds) <b>(${delta(state.caughtCount, state.questStartCaught)}/${q.goal})</b>`;
  if (q.objective === "talk") return `Talk to someone <b>(${delta(state.talkCount, state.questStartTalk)}/${q.goal})</b>`;
  if (q.objective === "boss") return `Defeat a trail boss <b>(${delta(bosses, state.questStartBosses)}/1)</b>`;
  return "";
}

export function renderQuestTracker(zone, state) {
  const lines = [];
  const q = QUESTS[state.questIndex];
  if (q) {
    lines.push(`<b>${q.title}</b>`);
    lines.push(q.objective === "trust" && zone.tier !== "starter"
      ? `Earn a stray's trust on a starter trail first`
      : questProgressText(q, state));
  } else {
    lines.push(`All quests complete — more to come.`);
  }
  lines.push(`<span class="dim">Zone: ${zone.name}</span>`);
  $("questTracker").innerHTML = `
    <div class="qt-head">ADVENTURE LOG</div>
    <div class="qt-body">${lines.map((l) => `<div class="qt-line">${l}</div>`).join("")}</div>`;
}

export function renderWorldBar(actions) {
  const barEl = $("actionBar");
  barEl.innerHTML = actions.map((a, i) => `
    <button class="slot" data-i="${i}" ${a.disabled ? "disabled" : ""} title="${a.label}${a.hint ? " — " + a.hint : ""}">
      <span class="key">${i + 1}</span>
      <span class="ico" style="background-image:url(${iconURL(a.icon)})"></span>
      <span class="lbl">${a.label}</span>
    </button>`).join("");
  barEl.querySelectorAll(".slot").forEach((btn) => {
    btn.onclick = () => actions[+btn.dataset.i].run?.();
  });
}

const miniCache = new Map();

// One hand-painted-looking terrain plate per zone. Cached; the live dots move on top.
function miniBackground(world, W, H) {
  const z = world.zone;
  if (miniCache.has(z.id)) return miniCache.get(z.id);

  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d");

  let seed = 2166136261;
  for (const ch of z.id) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const rnd = () => {
    seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  };

  g.fillStyle = z.ground.base;
  g.fillRect(0, 0, W, H);

  // Broad biome wash, using the same palette the 3D ground texture uses.
  const blobPatch = (color, alpha, rMin, rMax) => {
    g.globalAlpha = alpha;
    g.fillStyle = color;
    const x = rnd() * W, y = rnd() * H;
    const r = rMin + rnd() * (rMax - rMin);
    g.beginPath();
    g.ellipse(x, y, r, r * (0.45 + rnd() * 0.9), rnd() * Math.PI, 0, Math.PI * 2);
    g.fill();
  };
  for (const [color, a] of z.ground.blobs || []) {
    for (let i = 0; i < 26; i++) blobPatch(color, (a || 0.4) * (0.5 + rnd() * 0.5), 10, 34);
  }
  const palette = [z.leaf, z.leaf2, z.ground.base, z.rock, z.bark.base];
  for (let i = 0; i < 60; i++) blobPatch(palette[(rnd() * palette.length) | 0], 0.16 + rnd() * 0.22, 7, 30);
  g.globalAlpha = 1;

  // Ground grain from the zone's own speckle colours.
  for (const [color, a, n] of z.ground.specks || []) {
    g.globalAlpha = Math.min(0.85, (a || 0.4) + 0.2);
    g.fillStyle = color;
    const count = Math.round((n || 120) / 3);
    for (let i = 0; i < count; i++) g.fillRect(rnd() * W, rnd() * H, 1.5, 1.5);
  }
  g.globalAlpha = 1;

  // water: creek and tide zones get a bank
  if (/creek|tidewalk/i.test(z.name)) {
    g.strokeStyle = "rgba(48,92,110,.7)";
    g.lineWidth = 13;
    g.beginPath();
    g.moveTo(-12, H * 0.26);
    g.bezierCurveTo(W * 0.28, H * 0.12, W * 0.38, H * 0.54, W * 0.58, H * 0.6);
    g.bezierCurveTo(W * 0.74, H * 0.66, W * 0.82, H * 0.9, W + 12, H * 0.84);
    g.stroke();
    g.strokeStyle = "rgba(120,182,198,.55)";
    g.lineWidth = 6;
    g.stroke();
    g.strokeStyle = "rgba(205,238,246,.4)";
    g.lineWidth = 2;
    g.stroke();
  }

  // a worn trail through the middle: dark edge, pale worn centre
  const trailPath = () => {
    g.beginPath();
    g.moveTo(W * 0.5, H + 8);
    g.bezierCurveTo(W * 0.36, H * 0.72, W * 0.64, H * 0.42, W * 0.5, H * 0.06);
  };
  g.strokeStyle = "rgba(74,56,32,.5)";
  g.lineWidth = 7;
  trailPath(); g.stroke();
  g.strokeStyle = "rgba(176,144,96,.55)";
  g.lineWidth = 4;
  trailPath(); g.stroke();

  // Rocky patches.
  for (let i = 0; i < 20; i++) {
    const x = rnd() * W, y = rnd() * H, r = 2 + rnd() * 3.5;
    g.fillStyle = "rgba(20,18,14,.5)";
    g.beginPath(); g.arc(x + 1, y + 1, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = z.rock;
    g.beginPath(); g.arc(x, y, r * 0.8, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(235,230,215,.28)";
    g.beginPath(); g.arc(x - r * 0.25, y - r * 0.25, r * 0.3, 0, Math.PI * 2); g.fill();
  }

  // Tree cover in clustered woods, not confetti: groves of overlapping canopies.
  const treeAt = (x, y) => {
    const r = 2 + rnd() * 3.6;
    g.fillStyle = "rgba(6,10,5,.6)";
    g.beginPath(); g.arc(x + 1.2, y + 1.4, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = rnd() < 0.3 ? z.leaf2 : z.leaf;
    g.beginPath(); g.arc(x, y, r * 0.85, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(210,232,165,.3)";
    g.beginPath(); g.arc(x - r * 0.25, y - r * 0.28, r * 0.34, 0, Math.PI * 2); g.fill();
  };
  for (let c = 0; c < 16; c++) {
    const cx = rnd() * W, cy = rnd() * H;
    const inGrove = 4 + ((rnd() * 6) | 0);
    for (let i = 0; i < inGrove; i++) {
      treeAt(cx + (rnd() + rnd() - 1) * 13, cy + (rnd() + rnd() - 1) * 13);
    }
  }
  for (let i = 0; i < z.trees * 0.35; i++) treeAt(rnd() * W, rnd() * H);

  // flowers / embers
  for (let i = 0; i < 44; i++) {
    g.globalAlpha = 0.42 + rnd() * 0.35;
    g.fillStyle = z.flowers[(rnd() * z.flowers.length) | 0];
    g.fillRect(rnd() * W, rnd() * H, 1.4, 1.4);
  }
  g.globalAlpha = 1;

  const vg = g.createRadialGradient(W / 2, H / 2, W * 0.2, W / 2, H / 2, W * 0.56);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,.38)");
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);

  miniCache.set(z.id, cv);
  return cv;
}

export function drawMinimap(world, player, yaw, companion) {
  const cv = $("minimap");
  if (!cv || !world) return;
  const g = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  const R = 92; // world radius mapped (zones are 4x area vs. the originals)
  const px = (x) => W / 2 + (x / R) * (W / 2 - 8);
  const pz = (z) => H / 2 + (z / R) * (H / 2 - 8);
  g.clearRect(0, 0, W, H);

  g.save();
  g.beginPath();
  g.rect(0, 0, W, H);
  g.clip();
  g.drawImage(miniBackground(world, W, H), 0, 0);

  g.strokeStyle = "rgba(20,16,8,.22)";
  g.lineWidth = 1;
  for (let i = -R; i <= R; i += 10) {
    g.beginPath(); g.moveTo(px(i), 0); g.lineTo(px(i), H); g.stroke();
    g.beginPath(); g.moveTo(0, pz(i)); g.lineTo(W, pz(i)); g.stroke();
  }

  world.mobs.forEach((m) => {
    if (m.dead) return;
    const x = px(m.node.position.x), y = pz(m.node.position.z);
    g.fillStyle = m.boss ? "#ff4a36" : "#c9553f";
    g.beginPath();
    g.arc(x, y, m.boss ? 4.5 : 2.4, 0, Math.PI * 2);
    g.fill();
  });
  if (world.npc) {
    const x = px(world.npc.position.x), y = pz(world.npc.position.z);
    g.fillStyle = "#e8c76a";
    g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
  }
  if (companion) {
    const x = px(companion.pos.x), y = pz(companion.pos.z);
    g.fillStyle = "#8fb8d8";
    g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
  }

  // player arrow
  const x = px(player.x), y = pz(player.z);
  g.save();
  g.translate(x, y);
  g.rotate(Math.PI - yaw);
  g.fillStyle = "#f2ead6";
  g.beginPath();
  g.moveTo(0, -6);
  g.lineTo(4.5, 5);
  g.lineTo(0, 2.6);
  g.lineTo(-4.5, 5);
  g.closePath();
  g.fill();
  g.restore();
  g.restore();

  g.strokeStyle = "#6b5426";
  g.lineWidth = 2;
  g.strokeRect(1, 1, W - 2, H - 2);
}

export function openPanel(id) {
  const p = $(id);
  if (!p) return;
  p.hidden = false;
  p.classList.remove("in");
  void p.offsetWidth;
  p.classList.add("in");
}
export function closePanel(id) {
  const p = $(id);
  if (p) p.hidden = true;
}

// ---------------- BATTLE ----------------
const portraitKindFor = (c) =>
  c.id === "foe" ? "foe" : c.class === "Walker" ? "bust" : c.class === "Guard" ? "dogGold" : "dog";

const cfCard = (c, extra = "") => {
  const hpPct = (c.hp / c.maxHp) * 100;
  const resPct = (c.resource / c.maxResource) * 100;
  const kind = portraitKindFor(c);
  return `<div class="cf ${c.alive ? "" : "dead"} ${extra}" data-cf="${c.id}">
    <div class="cf-portrait" style="background-image:url(${portraitURL(kind, c.look)})"></div>
    <div class="cf-body">
      <div class="cf-name"><b>${c.name}</b><span>${(c.spec || c.class).toUpperCase()}</span></div>
      ${bar(hpPct, "hp")}
      <div class="cf-num">${Math.max(0, Math.round(c.hp))} / ${c.maxHp}</div>
      ${c.id !== "foe" ? bar(resPct, "res") : ""}
      <div class="cf-tags">${c.guard ? '<span class="tag guard">GUARD</span>' : ""}${c.shield ? `<span class="tag shield">SHIELD ${c.shield}</span>` : ""}${c.stun ? '<span class="tag stun">STUNNED</span>' : ""}${c.buff ? `<span class="tag buff">+${c.buff} ATK</span>` : ""}${c.mark ? '<span class="tag buff">MARKED</span>' : ""}</div>
    </div>
  </div>`;
};

export function battleStart(battle) {
  // White flash while the camera swings into formation over the live scene.
  const f = $("flash");
  if (f) { f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); }
  // Show immediately (the white flash covers the swap); delaying this made
  // the first battleUpdate early-return and eat the opening turn prompt.
  $("battle").classList.remove("ending");
  $("battle").hidden = false;
  $("battleVignette").hidden = false;
  $("battleLog").innerHTML = "";
  $("battleTitle").textContent = battle.enemy.name;
  $("battleRound").textContent = "ROUND 1";
  $("allySide").innerHTML = battle.allies.map((c) => cfCard(c)).join("");
  $("enemySide").innerHTML = cfCard(battle.enemy, "foe");
}

export function battleUpdate(battle) {
  if ($("battle").hidden) return;
  $("battleRound").textContent = "ROUND " + battle.round;
  $("allySide").innerHTML = battle.allies.map((c) => cfCard(c, battle.order[battle.idx] === c ? "acting" : "")).join("");
  $("enemySide").innerHTML = cfCard(battle.enemy, "foe " + (battle.order[battle.idx] === battle.enemy ? "acting" : ""));

  const intent = battle.intent;
  let txt = "";
  if (intent) {
    const t = intent.target ? battle.allies.find((a) => a.id === intent.target) : null;
    txt = intent.special
      ? `WARNING — ${battle.enemy.name} is winding up a SPECIAL on ${t ? t.name : "the pack"} — SAVE DC 12`
      : `${battle.enemy.name} eyes ${t ? t.name : "the pack"} for a strike.`;
  }
  const intentEl = $("intentLine");
  intentEl.textContent = battle.over ? "" : txt;
  intentEl.className = "intent" + (intent?.special && !battle.over ? " special" : "");

  // Turn prompt: whose turn it is, with stamina for the pack's moves.
  const cur = battle.order[battle.idx];
  const prompt = $("turnPrompt");
  if (prompt) {
    if (battle.over) {
      prompt.className = "turnprompt done";
      prompt.innerHTML = `<span class="tp-text"><b>${
        battle.result === "win" ? "Victory" : battle.result === "lose" ? "The pack is worn out" : "Got away safely"
      }</b></span>`;
    } else if (cur) {
      const isFoe = cur === battle.enemy;
      prompt.className = "turnprompt " + (isFoe ? "foe" : "ally");
      prompt.innerHTML = `
        <span class="tp-portrait" style="background-image:url(${portraitURL(portraitKindFor(cur), cur.look)})"></span>
        <span class="tp-text"><b>${cur.name}</b><span>${
          isFoe
            ? `${cur.name} is acting…`
            : `${(cur.spec || cur.class).toUpperCase()} · ${cur.resName} ${Math.round(cur.resource)}/${cur.maxResource} · what will ${cur.name} do?`
        }</span></span>`;
    }
    // No stale menu during the enemy's turn: it vanishes, then the next
    // ally's kit replaces it — so the buttons always belong to the prompt.
    if (cur === battle.enemy && !battle.over) $("battleBar").innerHTML = "";
  }

  $("turnStrip").innerHTML = battle.order.map((c) => {
    const cur = battle.order[battle.idx] === c;
    return `<span class="turn ${cur ? "cur" : ""} ${c === battle.enemy ? "foe" : ""} ${c.alive ? "" : "dead"}">${c.name}</span>`;
  }).join('<span class="arrow">›</span>');
}

export function battleLog(text, kind = "") {
  const log = $("battleLog");
  if (!log) return;
  const line = document.createElement("div");
  line.className = "log-line " + kind;
  line.innerHTML = text;
  log.appendChild(line);
  while (log.children.length > 40) log.removeChild(log.firstChild);
  log.scrollTop = log.scrollHeight;
}

export function battleActions(list, onPick) {
  const bar = $("battleBar");
  bar.innerHTML = list.map((a) => `<button class="bslot" data-k="${a.key}" ${a.disabled ? "disabled" : ""}>
      <span class="bslot-ico" style="background-image:url(${iconURL(a.icon || "ability")})"></span>
      <span class="bl">${a.label}</span><span class="bsub">${a.sub || ""}</span>
      <span class="key">${a.key}</span>
    </button>`).join("");
  bar.querySelectorAll(".bslot").forEach((btn) => {
    btn.onclick = () => {
      if (btn.disabled) return;
      const act = list.find((x) => x.key === btn.dataset.k);
      if (act && !act.disabled) {
        bar.querySelectorAll(".bslot").forEach((b) => (b.disabled = true));
        onPick(act);
      }
    };
  });
  bar._pick = onPick;
}

export function battleKey(key) {
  const bar = $("battleBar");
  const btn = bar && bar.querySelector(`[data-k="${key}"]`);
  if (btn && !btn.disabled) btn.click();
}

export function battleEnd() {
  const b = $("battle");
  b.classList.add("ending"); // quick fade back to the overworld, no second wipe
  $("battleBar").innerHTML = "";
  setTimeout(() => { b.hidden = true; b.classList.remove("ending"); $("battleVignette").hidden = true; }, 260);
}

export function battleFloat(combatant, amount, kind = "") {
  const card = document.querySelector(`[data-cf="${combatant.id}"]`);
  if (!card) return;
  const f = document.createElement("span");
  f.className = "float " + kind;
  f.textContent = "-" + amount;
  f.style.left = 20 + Math.random() * 60 + "%";
  card.appendChild(f);
  setTimeout(() => f.remove(), 900);
}
