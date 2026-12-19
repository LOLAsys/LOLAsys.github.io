// Paper dolls for walker and dog. Equipped: state.equip / state.dogEquip.
// Bag: state.bag (item ids). Saved with the run.

export const GEAR_SLOTS_WALKER = ["leash", "ball", "pouch", "bed", "bowl", "pack"];
export const GEAR_SLOTS_DOG = ["collar", "sweater", "booties", "charm"];

export const WALKER_SLOT_LABEL = {
  leash: "LEASH", ball: "BALL", pouch: "POUCH", bed: "BED", bowl: "BOWL", pack: "PACK",
};
export const DOG_SLOT_LABEL = {
  collar: "COLLAR", sweater: "SWEATER", booties: "BOOTIES", charm: "CHARM",
};

export const BASE_EQUIP = {
  leash: "leashSimple",
  ball: "ballTennis",
  pouch: "pouchCloth",
  bed: "bedStraw",
  bowl: "bowlClay",
  pack: "packCanvas",
};
export const BASE_DOGEQUIP = {
  collar: "collarCloth",
  sweater: null,
  booties: null,
  charm: null,
};

export const GEAR_ITEMS = {
  // ---------- WALKER ----------
  leashSimple: {
    who: "walker", slot: "leash", name: "Simple Leash", icon: "leash", price: 0,
    desc: "Basic control of a big dog on a busy trail.",
  },
  leashBraided: {
    who: "walker", slot: "leash", name: "Braided Leash", icon: "leash", price: 40,
    desc: "Firmer grip. +1 Animal Handling when earning a stray's trust.",
    effect: { handling: +1 },
  },
  ballTennis: {
    who: "walker", slot: "ball", name: "Tennis Ball", icon: "ball", price: 0,
    desc: "Worn but loved. The stray chases it.",
  },
  ballRubber: {
    who: "walker", slot: "ball", name: "Rubber Ball", icon: "ball", price: 25,
    desc: "Bounces higher. +1 trust per toss.",
    effect: { trustBonus: +1 },
  },
  pouchCloth: {
    who: "walker", slot: "pouch", name: "Cloth Pouch", icon: "pouch", price: 0,
    desc: "Holds three treats.",
  },
  pouchLeather: {
    who: "walker", slot: "pouch", name: "Leather Pouch", icon: "pouch", price: 35,
    desc: "Sturdier. Start each run with one extra treat.",
    effect: { treatStart: +1 },
  },
  bedStraw: {
    who: "walker", slot: "bed", name: "Straw Bed", icon: "bed", price: 0,
    desc: "A nap brings the dog back to half health after a wipe.",
  },
  bedWool: {
    who: "walker", slot: "bed", name: "Wool Bed", icon: "bed", price: 50,
    desc: "Warmer rest. Revive at three-quarters health.",
    effect: { revivePct: 0.75 },
  },
  bowlClay: {
    who: "walker", slot: "bowl", name: "Clay Bowl", icon: "bowl", price: 0,
    desc: "Cool water between fights.",
  },
  bowlTin: {
    who: "walker", slot: "bowl", name: "Tin Bowl", icon: "bowl", price: 20,
    desc: "Keeps water cold. Out-of-combat regen +1 per tick.",
    effect: { regenBonus: +1 },
  },
  packCanvas: {
    who: "walker", slot: "pack", name: "Canvas Pack", icon: "pack", price: 0,
    desc: "Carries the day's finds.",
  },
  packLeather: {
    who: "walker", slot: "pack", name: "Leather Pack", icon: "pack", price: 45,
    desc: "Better straps. +10% gold from battles.",
    effect: { goldBonus: 0.10 },
  },

  // ---------- DOG ----------
  collarCloth: {
    who: "dog", slot: "collar", name: "Cloth Collar", icon: "collar", price: 0,
    desc: "Plain and soft.",
  },
  collarStudded: {
    who: "dog", slot: "collar", name: "Studded Collar", icon: "collar", price: 30,
    desc: "Tough leather. +8 max HP.",
    effect: { hpBonus: 8 },
  },
  sweaterWool: {
    who: "dog", slot: "sweater", name: "Wool Sweater", icon: "sweater", price: 40,
    desc: "For cold trails. Armor 1 — hits take one less.",
    effect: { armor: 1 },
  },
  booties: {
    who: "dog", slot: "booties", name: "Booties", icon: "booties", price: 45,
    desc: "Earned by trust — hot pavement doesn't slow them. +SPD.",
    effect: { spdBonus: 1 },
    locked: true,
    req: (s) => s.trust >= 3,
  },
  charmFlower: {
    who: "dog", slot: "charm", name: "Flower Charm", icon: "charm", price: 10,
    desc: "Picked on the trail. Cute, not useful.",
  },
  charmFish: {
    who: "dog", slot: "charm", name: "Fish Charm", icon: "charm", price: 20,
    desc: "A dried bluegill on a string.",
  },
  charmToy: {
    who: "dog", slot: "charm", name: "Toy Charm", icon: "charm", price: 15,
    desc: "A squeaker the dog won't give up.",
  },
};

// Return the item def for an equipped slot, or null.
export function equippedItem(equip, slot) {
  const id = equip && equip[slot];
  return id ? GEAR_ITEMS[id] : null;
}

// Is an item purchasable/usable right now? (price + trust gate for booties)
export function canAcquire(item, state) {
  if (!item) return false;
  if (item.locked && !(item.req ? item.req(state) : false)) return false;
  return state.gold >= item.price;
}

// Walker bonuses from equipped gear.
export function walkerHandlingBonus(equip) {
  const it = equippedItem(equip, "leash");
  return it && it.effect && it.effect.handling ? it.effect.handling : 0;
}
export function walkerTrustBonus(equip) {
  const it = equippedItem(equip, "ball");
  return it && it.effect && it.effect.trustBonus ? it.effect.trustBonus : 0;
}
export function walkerTreatStartBonus(equip) {
  const it = equippedItem(equip, "pouch");
  return it && it.effect && it.effect.treatStart ? it.effect.treatStart : 0;
}
export function walkerRevivePct(equip) {
  const it = equippedItem(equip, "bed");
  return it && it.effect && it.effect.revivePct ? it.effect.revivePct : 0.55;
}
export function walkerRegenBonus(equip) {
  const it = equippedItem(equip, "bowl");
  return it && it.effect && it.effect.regenBonus ? it.effect.regenBonus : 0;
}
export function walkerGoldBonus(equip) {
  const it = equippedItem(equip, "pack");
  return it && it.effect && it.effect.goldBonus ? it.effect.goldBonus : 0;
}

// Dog bonuses from equipped gear (applied when building the combatant).
export function dogHpBonus(dogEquip) {
  const it = equippedItem(dogEquip, "collar");
  return it && it.effect && it.effect.hpBonus ? it.effect.hpBonus : 0;
}
export function dogArmor(dogEquip) {
  const it = equippedItem(dogEquip, "sweater");
  return it && it.effect && it.effect.armor ? it.effect.armor : 0;
}
export function dogSpdBonus(dogEquip) {
  const it = equippedItem(dogEquip, "booties");
  return it && it.effect && it.effect.spdBonus ? it.effect.spdBonus : 0;
}
