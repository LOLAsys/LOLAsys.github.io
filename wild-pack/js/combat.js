// Turn-based combat: initiative, 5-slot bar, intent telegraphs, one save/fight.
import { battleStart, battleUpdate, battleLog, battleActions, battleEnd, battleFloat } from "./ui.js";
import { abilityIcon } from "./icons.js";

// Dog archetypes: HP, attack, speed, and a shared stamina pool for moves.
export const CLASS_STATS = {
  Scout:   { hp: 84, atk: 10, spd: 13, res: "STAMINA" },
  Guard:   { hp: 106, atk: 8, spd: 6, res: "STAMINA" },
  Mender:  { hp: 78, atk: 7, spd: 8, res: "STAMINA" },
  Brawler: { hp: 122, atk: 9, spd: 6, res: "STAMINA" },
  Tracker: { hp: 96, atk: 8, spd: 8, res: "STAMINA" },
  Ranger:  { hp: 88, atk: 10, spd: 11, res: "STAMINA" },
  Spark:   { hp: 74, atk: 12, spd: 9, res: "STAMINA" },
  Hex:     { hp: 86, atk: 11, spd: 8, res: "STAMINA" },
  Spirit:  { hp: 92, atk: 10, spd: 9, res: "STAMINA" },
  Walker:  { hp: 112, atk: 8, spd: 10, res: "STAMINA" },
};

// Signature move per archetype. Cost is stamina; desc shows in the battle bar.
export const ABILITIES = {
  Scout:   { name: "SNAP", cost: 30, desc: "Quick bite, big crit chance" },
  Guard:   { name: "STAND", cost: 30, desc: "Shield + heal weakest ally" },
  Mender:  { name: "TEND", cost: 25, desc: "Big heal on weakest ally" },
  Brawler: { name: "BARK", cost: 20, desc: "Guard and draw the enemy" },
  Tracker: { name: "SNUFF", cost: 30, desc: "Heal self + attack up" },
  Ranger:  { name: "AIM", cost: 30, desc: "Piercing shot, ignores guard" },
  Spark:   { name: "ZAP", cost: 30, desc: "Damage + chance to stun" },
  Hex:     { name: "DRAIN", cost: 30, desc: "Damage + heal self" },
  Spirit:  { name: "YIP", cost: 30, desc: "Two quick strikes" },
};

// Walker disciplines are passive-only pack modifiers. The walker never fights.
export const WALKER_SPECS = {
  Trainer: {
    name: "TRAINER", blurb: "Support the pack",
    hp: 114,
    passive: "Dogs start with +2 ATK for 2 rounds · +1 treat per victory",
  },
  Runner: {
    name: "RUNNER", blurb: "Strike first",
    hp: 100,
    passive: "+2 initiative for the whole pack every round",
  },
  Keeper: {
    name: "KEEPER", blurb: "Outlast and mend",
    hp: 124,
    passive: "Dogs start shielded · carry +2 treats",
  },
};

export function abilityFor(c) {
  return ABILITIES[c.class];
}

// Animal Handling (d20 + mod): the walker steadies the pack at battle start
// and wins a stray's trust by playing with it.
export const HANDLING_MOD = { Trainer: 4, Keeper: 3, Runner: 2 };

const d = (n) => 1 + Math.floor(Math.random() * n);
const d20 = () => d(20);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function makeCombatant(base) {
  const s = CLASS_STATS[base.class] || CLASS_STATS.Walker;
  const maxHp = base.maxHp ?? s.hp;
  return {
    id: base.id,
    name: base.name,
    class: base.class,
    spec: null,
    look: base.look || null,
    isPlayer: !!base.isPlayer,
    hp: Math.min(base.hp ?? maxHp, maxHp),
    maxHp,
    atk: s.atk + (base.atkBonus || 0),
    spd: s.spd + (base.spdBonus || 0),
    resource: base.resource ?? 50,
    maxResource: 100,
    resName: s.res,
    guard: false,
    shield: 0,
    stun: false,
    buff: 0,
    critBonus: base.critBonus || 0,
    armor: base.armor || 0,
    alive: true,
  };
}

export class Battle {
  constructor({ party, enemy, onEnd, treats = 2, fx = null, trainerSpec = "Trainer", trainerName = "WALKER", trainerHandlingBonus = 0, godMode = false, oneShot = false }) {
    this.onEnd = onEnd;
    this.trainerSpec = trainerSpec;
    this.trainerName = trainerName;
    this.trainerHandlingBonus = trainerHandlingBonus;
    this.godMode = godMode;   // debug: allies take no damage
    this.oneShot = oneShot;   // debug: ally hits deal x4
    this.fx = fx;
    this.allies = party.map(makeCombatant);
    this.enemy = makeCombatant({
      id: "foe", name: enemy.name, class: enemy.kind || "Walker",
      hp: enemy.hp, atkBonus: (enemy.atk || 8) - (CLASS_STATS.Walker.atk || 8),
    });
    this.enemy.hp = this.enemy.maxHp = enemy.maxHp || enemy.hp;
    this.enemy.atk = enemy.atk || 8;
    this.enemy.spd = enemy.spd || 8;
    this.enemy.boss = !!enemy.boss;
    this.enemy.mark = 0;
    // Discipline passives (walker never acts in battle).
    if (trainerSpec === "Trainer") this.allies.forEach((a) => (a.buff = 2));
    if (trainerSpec === "Keeper") this.allies.forEach((a) => (a.shield = 8));
    this.reward = { xp: enemy.xp || 12, gold: enemy.gold || 6, name: enemy.name };
    this.round = 1;
    this.treats = treats;
    this.specialUsed = false;
    this.over = false;
    this.intent = null;
    this.order = [];
    this.idx = -1;
    this.forceTarget = null;
    this.waits = 0;
  }

  begin() {
    battleStart(this);
    battleLog(`${this.enemy.name} blocks the trail!`, "bad");
    const mod = (HANDLING_MOD[this.trainerSpec] ?? 2) + (this.trainerHandlingBonus || 0);
    const roll = d20();
    const total = roll + mod;
    if (total >= 11) {
      this.allies.forEach((a) => (a.resource = clamp(a.resource + 15, 0, a.maxResource)));
      battleLog(`${this.trainerName} steadies the pack (d20 ${roll}+${mod}=${total} vs 11 — SUCCESS: +15 stamina).`, "good");
    } else {
      battleLog(`${this.trainerName} tries to steady the pack (d20 ${roll}+${mod}=${total} vs 11 — fail).`, "warn");
    }
    this.rollRound();
  }

  rollRound() {
    if (this.round > 1 && this.enemy.mark > 0) this.enemy.mark--;
    this.order = [...this.allies.filter((a) => a.alive), this.enemy].map((c) => ({
      c,
      init: d20() + c.spd + (c !== this.enemy && this.trainerSpec === "Runner" ? 2 : 0),
    })).sort((a, b) => b.init - a.init).map((x) => x.c);
    this.idx = -1;
    this.decideIntent();
    this.next();
  }

  decideIntent() {
    const e = this.enemy;
    const special = e.boss && !this.specialUsed && this.round >= 3;
    const living = this.allies.filter((a) => a.alive);
    let target = this.forceTarget && this.forceTarget.alive ? this.forceTarget : living[(Math.random() * living.length) | 0];
    this.intent = { special, target: target ? target.id : null };
    this.forceTarget = null;
  }

  next() {
    if (this.over) return;
    if (this.checkEnd()) return;
    this.idx++;
    if (this.idx >= this.order.length) {
      this.round++;
      this.rollRound();
      return;
    }
    const c = this.order[this.idx];
    if (!c.alive) return this.next();
    if (c.stun) {
      c.stun = false;
      battleLog(`${c.name} is stunned and loses the turn.`, "warn");
      this.update();
      setTimeout(() => this.next(), 700);
      return;
    }
    if (c === this.enemy) {
      this.update();
      setTimeout(() => this.enemyTurn(), 750);
    } else {
      this.update();
      this.actionsFor(c);
    }
  }

  actionsFor(c) {
    const ab = abilityFor(c);
    const allFull = this.allies.filter((a) => a.alive).every((a) => a.hp >= a.maxHp);
    const treatTarget = [...this.allies].filter((a) => a.alive).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
    const kit = [
      { key: "1", icon: "attack", label: "ATTACK", sub: `vs ${this.enemy.name} · +15 stamina`, run: () => this.basic(c) },
      {
        key: "2", icon: abilityIcon(c.class, c.spec), label: ab.name, sub: `${ab.cost} ${c.resName} · ${ab.desc}`,
        disabled: c.resource < ab.cost, run: () => this.ability(c, ab),
      },
      { key: "3", icon: "defend", label: "DEFEND", sub: "guard · +10 stamina", run: () => this.defend(c) },
      { key: "4", icon: "treat", label: "TREAT", sub: allFull ? "pack is full" : `${this.treats} left · heals ${treatTarget ? treatTarget.name : "pack"} 24`, disabled: this.treats <= 0 || allFull, run: () => this.treat(c) },
      { key: "5", icon: "flee", label: "FLEE", sub: "escape · d20+SPD vs 12", run: () => this.flee(c) },
    ];
    battleActions(kit, (action) => action.run());
  }

  spend(c, amt) { c.resource = clamp(c.resource - amt, 0, c.maxResource); }

  hit(target, amount, opts = {}) {
    if (!target.alive) return 0;
    if (this.godMode && target !== this.enemy) return 0; // debug god mode: pack untouched
    if (this.oneShot && target === this.enemy) amount *= 4; // debug one-shot
    let dmg = Math.max(1, Math.round(amount));
    if (target.armor) dmg = Math.max(1, dmg - target.armor);
    if (target.guard && !opts.pierce) dmg = Math.max(1, Math.round(dmg * 0.5));
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, dmg);
      target.shield -= absorbed;
      dmg -= absorbed;
    }
    target.hp = clamp(target.hp - dmg, 0, target.maxHp);
    if (target.hp <= 0) {
      target.alive = false;
      battleLog(`${target.name} goes down!`, target === this.enemy ? "good" : "bad");
    }
    battleFloat(target, dmg, opts.crit ? "crit" : "");
    if (opts.from) this.fx?.(target, opts.from, "hit", dmg, !!opts.crit);
    return dmg;
  }

  strike(c, amount, opts = {}) {
    const mult = c !== this.enemy && this.enemy.mark > 0 ? 1.4 : 1;
    return this.hit(this.enemy, Math.round(amount * mult), { ...opts, from: c });
  }

  heal(target, amount) {
    if (!target.alive) return;
    const before = target.hp;
    target.hp = clamp(target.hp + amount, 0, target.maxHp);
    battleLog(`${target.name} recovers ${target.hp - before} HP.`, "good");
    if (target.hp > before) this.fx?.(target, null, "heal");
  }

  basic(c) {
    c.resource = clamp(c.resource + 15, 0, c.maxResource);
    const roll = d20();
    const crit = roll >= Math.max(8, 18 - (c.critBonus || 0));
    const dmg = d(6) + c.atk + (c.buff || 0);
    battleLog(`${c.name} bites (d20 ${roll})${crit ? " — CRIT!" : ""}.`);
    this.fx?.(c, this.enemy, "lunge");
    this.strike(c, crit ? dmg * 2 : dmg, { crit });
    this.after(c);
  }

  ability(c, ab) {
    this.spend(c, ab.cost);
    const roll = d20();
    if (["Scout", "Ranger", "Spark", "Hex", "Spirit"].includes(c.class)) this.fx?.(c, this.enemy, "lunge");
    switch (c.class) {
      case "Scout": {
        const crit = roll >= Math.max(8, 14 - (c.critBonus || 0));
        battleLog(`${c.name} uses SNAP (d20 ${roll})${crit ? " — CRIT!" : ""}.`);
        this.strike(c, (d(6) + c.atk) * (crit ? 2.2 : 1.5), { crit });
        break;
      }
      case "Guard": {
        const low = [...this.allies].filter((a) => a.alive).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
        if (low) {
          this.heal(low, 16);
          low.shield += 12;
          battleLog(`${c.name} STANDS GUARD — ${low.name} shielded.`, "good");
        }
        break;
      }
      case "Mender": {
        const low = [...this.allies].filter((a) => a.alive).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
        if (low) this.heal(low, 40);
        break;
      }
      case "Brawler": {
        c.guard = true;
        this.forceTarget = c;
        const enemyIdx = this.order.indexOf(this.enemy);
        if (this.intent && enemyIdx > this.idx) this.intent.target = c.id;
        battleLog(`${c.name} BARKS — the enemy focuses them.`, "warn");
        break;
      }
      case "Tracker":
        this.heal(c, 12);
        c.buff = 3;
        c.buffFresh = true;
        battleLog(`${c.name} SNUFFS — +3 ATK for 3 rounds.`, "good");
        break;
      case "Ranger":
        battleLog(`${c.name} takes AIM.`);
        this.strike(c, (d(6) + c.atk) * 1.6, { pierce: true });
        break;
      case "Spark": {
        const stun = roll >= 14;
        battleLog(`${c.name} ZAPs (d20 ${roll})${stun ? " — the enemy is stunned!" : ""}.`);
        this.strike(c, (d(6) + c.atk) * 1.4);
        if (stun) this.enemy.stun = true;
        break;
      }
      case "Hex": {
        const dmg = (d(6) + c.atk) * 1.3;
        battleLog(`${c.name} DRAINs ${this.enemy.name}.`);
        this.strike(c, dmg);
        this.heal(c, Math.round(dmg * 0.5));
        break;
      }
      case "Spirit":
        battleLog(`${c.name} YIPs — two quick strikes!`);
        this.strike(c, (d(6) + c.atk) * 0.9);
        if (this.enemy.alive) this.strike(c, (d(6) + c.atk) * 0.9);
        break;
      default:
        break;
    }
    this.after(c);
  }

  defend(c) {
    c.guard = true;
    c.resource = clamp(c.resource + 10, 0, c.maxResource);
    this.fx?.(c, null, "hop");
    battleLog(`${c.name} braces. Next hit is halved.`, "warn");
    this.after(c);
  }

  treat(c) {
    this.treats--;
    const low = [...this.allies].filter((a) => a.alive).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
    if (low) this.heal(low, 24);
    battleLog(`${c.name} gets a treat.`, "good");
    this.after(c);
  }

  flee(c) {
    const roll = d20() + c.spd;
    battleLog(`${c.name} runs (d20+SPD = ${roll} vs 12).`, "warn");
    if (roll >= 12) {
      this.finish("flee");
    } else {
      battleLog("The way is blocked!", "bad");
      this.after(c);
    }
  }

  after(c) {
    if (c.buffFresh) c.buffFresh = false;
    else if (c.buff) c.buff = Math.max(0, c.buff - 1);
    this.update();
    if (this.checkEnd()) return;
    setTimeout(() => this.next(), 620);
  }

  enemyTurn() {
    if (this.over) return;
    const e = this.enemy;
    if (!e.alive) return this.next();
    const living = this.allies.filter((a) => a.alive);
    if (!living.length) return this.finish("lose");

    let target = this.intent?.target ? this.allies.find((a) => a.id === this.intent.target && a.alive) : null;
    if (!target) target = living[0];

    const special = !!this.intent?.special;
    if (special) {
      this.specialUsed = true;
      const roll = d20() + target.spd;
      const save = roll >= 12;
      battleLog(`${e.name} unleashes a SPECIAL — ${target.name} SAVE (d20+SPD ${roll} vs 12): ${save ? "SUCCESS" : "FAIL"}.`, save ? "good" : "bad");
      const raw = d(10) + e.atk + 4;
      this.fx?.(e, target, "special");
      this.hit(target, save ? Math.round(raw * 0.5) : raw, { crit: !save, from: e });
    } else {
      const roll = d20();
      const crit = roll >= 18;
      const raw = d(6) + e.atk;
      battleLog(`${e.name} attacks ${target.name} (d20 ${roll})${crit ? " — CRIT!" : ""}.`, "bad");
      this.fx?.(e, target, "lunge");
      this.hit(target, crit ? raw * 2 : raw, { crit, from: e });
    }
    this.allies.forEach((a) => (a.guard = false));
    this.update();
    if (this.checkEnd()) return;
    setTimeout(() => this.next(), 620);
  }

  checkEnd() {
    if (this.over) return true;
    if (!this.enemy.alive) { this.finish("win"); return true; }
    if (!this.allies.some((a) => a.alive)) { this.finish("lose"); return true; }
    return false;
  }

  finish(result) {
    if (this.over) return;
    this.over = true;
    this.result = result;
    this.forceTarget = null;
    if (result === "win") {
      battleLog(`${this.reward.name} is defeated! +${this.reward.xp} XP, +${this.reward.gold} gold.`, "good");
    } else if (result === "lose") {
      battleLog("The pack is worn out — you wake up back at the trailhead.", "bad");
    } else {
      battleLog("You slip away from the fight.", "warn");
    }
    const snapshot = {
      allies: this.allies.map((a) => ({ id: a.id, hp: a.hp, maxHp: a.maxHp })),
      enemyHp: this.enemy.hp,
      reward: this.reward,
      treats: this.treats,
    };
    setTimeout(() => {
      battleEnd();
      this.onEnd(result, snapshot);
    }, 1100);
  }

  update() {
    battleUpdate(this);
  }
}
