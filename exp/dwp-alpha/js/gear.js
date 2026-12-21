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
    color: "#7a5a3a", desc: "Basic control of a big dog on a busy trail.",
  },
  leashBraided: {
    who: "walker", slot: "leash", name: "Braided Leash", icon: "leash", price: 40,
    color: "#b03a2e", desc: "Firmer grip. +1 Animal Handling when earning a stray's trust.",
    effect: { handling: +1 },
  },
  ballTennis: {
    who: "walker", slot: "ball", name: "Tennis Ball", icon: "ball", price: 0,
    color: "#cde64a", desc: "Worn but loved. The stray chases it.",
  },
  ballRubber: {
    who: "walker", slot: "ball", name: "Rubber Ball", icon: "ball", price: 25,
    color: "#e63946", desc: "Bounces higher. +1 trust per toss.",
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
    color: "#9a8a68", desc: "Carries the day's finds.",
  },
  packLeather: {
    who: "walker", slot: "pack", name: "Leather Pack", icon: "pack", price: 45,
    color: "#7a4a35", desc: "Better straps. +10% gold from battles.",
    effect: { goldBonus: 0.10 },
  },

  // ---------- DOG ----------
  collarCloth: {
    who: "dog", slot: "collar", name: "Cloth Collar", icon: "collar", price: 0,
    color: "#7a4a35", desc: "Plain and soft.",
  },
  collarStudded: {
    who: "dog", slot: "collar", name: "Studded Collar", icon: "collar", price: 30,
    color: "#4a2f22", desc: "Tough leather. +8 max HP.",
    effect: { hpBonus: 8 },
  },
  sweaterWool: {
    who: "dog", slot: "sweater", name: "Wool Sweater", icon: "sweater", price: 40,
    color: "#b03a2e", desc: "For cold trails. Armor 1 — hits take one less.",
    effect: { armor: 1 },
  },
  booties: {
    who: "dog", slot: "booties", name: "Booties", icon: "booties", price: 45,
    color: "#e8b64c", desc: "Earned by trust — hot pavement doesn't slow them. +SPD.",
    effect: { spdBonus: 1 },
    locked: true,
    req: (s) => s.trust >= 3,
  },
  charmFlower: {
    who: "dog", slot: "charm", name: "Flower Charm", icon: "charm", price: 10,
    color: "#f28bb4", desc: "Picked on the trail. Cute, not useful.",
  },
  charmFish: {
    who: "dog", slot: "charm", name: "Fish Charm", icon: "charm", price: 20,
    color: "#9fd8e8", desc: "A dried bluegill on a string.",
  },
  charmToy: {
    who: "dog", slot: "charm", name: "Toy Charm", icon: "charm", price: 15,
    color: "#e63946", desc: "A squeaker the dog won't give up.",
  },

  // ---------- CITY WARDROBE (2026-12-20): city colors / likeness only ----------
  // Portland (home), Boston, Seattle, Buffalo, Chicago. No team names,
  // no logos, no trademarked marks or slogans — colors and vibe only.
  // Dog sweaters share the wool sweater's Armor 1; caps are charm-slot
  // minis; walker packs share the leather pack's gold bonus; balls share
  // the rubber ball's trust bonus. Fashion first, sidegrades only.
  sweaterPdxRed: {
    who: "dog", slot: "sweater", name: "Portland Red Sweater", icon: "sweater", price: 45,
    color: "#c8102e", desc: "Portland red-and-black. Home trails, home colors.",
    effect: { armor: 1 },
  },
  sweaterPdxGreen: {
    who: "dog", slot: "sweater", name: "Portland Green Sweater", icon: "sweater", price: 45,
    color: "#005f3f", desc: "Portland green-and-gold, for rainy-day walks.",
    effect: { armor: 1 },
  },
  sweaterBosRed: {
    who: "dog", slot: "sweater", name: "Boston Red Sweater", icon: "sweater", price: 65,
    color: "#bd3039", desc: "Boston red, shipped all the way out. Road-trip colors.",
    effect: { armor: 1 },
  },
  sweaterBosGreen: {
    who: "dog", slot: "sweater", name: "Boston Green Sweater", icon: "sweater", price: 65,
    color: "#007a33", desc: "Boston green. A lucky color, worn small.",
    effect: { armor: 1 },
  },
  sweaterSeaGreen: {
    who: "dog", slot: "sweater", name: "Seattle Green Sweater", icon: "sweater", price: 55,
    color: "#69be28", desc: "Seattle bright green. Loud at a respectable distance.",
    effect: { armor: 1 },
  },
  sweaterSeaTeal: {
    who: "dog", slot: "sweater", name: "Seattle Teal Sweater", icon: "sweater", price: 55,
    color: "#006a6d", desc: "Seattle navy-and-teal, for dogs who watch the tide charts.",
    effect: { armor: 1 },
  },
  sweaterBufBlue: {
    who: "dog", slot: "sweater", name: "Buffalo Blue Sweater", icon: "sweater", price: 70,
    color: "#00338d", desc: "Buffalo blue. Shipped in. Still worth it.",
    effect: { armor: 1 },
  },
  sweaterBufGold: {
    who: "dog", slot: "sweater", name: "Buffalo Gold Sweater", icon: "sweater", price: 70,
    color: "#f2b705", desc: "Buffalo blue-and-gold, worn gold-first by small dogs everywhere.",
    effect: { armor: 1 },
  },
  sweaterChiRed: {
    who: "dog", slot: "sweater", name: "Chicago Red Sweater", icon: "sweater", price: 70,
    color: "#ce1141", desc: "Chicago red. You will hear about it all winter.",
    effect: { armor: 1 },
  },
  sweaterChiBlue: {
    who: "dog", slot: "sweater", name: "Chicago Blue Sweater", icon: "sweater", price: 70,
    color: "#0e3386", desc: "Chicago blue, for dogs who believe in next year, sincerely.",
    effect: { armor: 1 },
  },
  capPortland: {
    who: "dog", slot: "charm", name: "Portland Cap", icon: "charm", price: 35,
    cap: "#111111", brim: "#c8102e", desc: "A tiny black cap with a red brim. Portland colors.",
  },
  capBoston: {
    who: "dog", slot: "charm", name: "Boston Cap", icon: "charm", price: 45,
    cap: "#0c2340", brim: "#bd3039", desc: "Navy cap, red brim. Boston colors.",
  },
  capSeattle: {
    who: "dog", slot: "charm", name: "Seattle Cap", icon: "charm", price: 40,
    cap: "#0c2c56", brim: "#006a6d", desc: "Navy and teal, for serious dogs.",
  },
  capBuffalo: {
    who: "dog", slot: "charm", name: "Buffalo Cap", icon: "charm", price: 50,
    cap: "#00338d", brim: "#e63946", desc: "Blue cap, red brim. Good in lake-effect weather.",
  },
  capChicago: {
    who: "dog", slot: "charm", name: "Chicago Cap", icon: "charm", price: 50,
    cap: "#0b162a", brim: "#ef7d00", desc: "Midnight cap, orange brim. Wind optional.",
  },
  packPortland: {
    who: "walker", slot: "pack", name: "Portland Pack", icon: "pack", price: 50,
    color: "#c8102e", desc: "Portland red straps. Better straps - +10% gold from battles.",
    effect: { goldBonus: 0.10 },
  },
  packBoston: {
    who: "walker", slot: "pack", name: "Boston Pack", icon: "pack", price: 65,
    color: "#007a33", desc: "Boston green pack. +10% gold from battles.",
    effect: { goldBonus: 0.10 },
  },
  packSeattle: {
    who: "walker", slot: "pack", name: "Seattle Pack", icon: "pack", price: 55,
    color: "#69be28", desc: "Seattle green pack. +10% gold from battles.",
    effect: { goldBonus: 0.10 },
  },
  packBuffalo: {
    who: "walker", slot: "pack", name: "Buffalo Pack", icon: "pack", price: 70,
    color: "#00338d", desc: "Buffalo blue pack. +10% gold from battles.",
    effect: { goldBonus: 0.10 },
  },
  packChicago: {
    who: "walker", slot: "pack", name: "Chicago Pack", icon: "pack", price: 70,
    color: "#0b162a", desc: "Midnight navy pack. +10% gold from battles.",
    effect: { goldBonus: 0.10 },
  },
  ballPortland: {
    who: "walker", slot: "ball", name: "Portland Ball", icon: "ball", price: 35,
    color: "#222222", desc: "Black ball, Portland colors. +1 trust per toss.",
    effect: { trustBonus: +1 },
  },
  ballBoston: {
    who: "walker", slot: "ball", name: "Boston Ball", icon: "ball", price: 45,
    color: "#bd3039", desc: "Boston red ball. +1 trust per toss.",
    effect: { trustBonus: +1 },
  },
  ballSeattle: {
    who: "walker", slot: "ball", name: "Seattle Ball", icon: "ball", price: 40,
    color: "#69be28", desc: "Seattle green ball, hard to lose in the grass. +1 trust per toss.",
    effect: { trustBonus: +1 },
  },
  ballBuffalo: {
    who: "walker", slot: "ball", name: "Buffalo Ball", icon: "ball", price: 50,
    color: "#00338d", desc: "Buffalo blue ball. +1 trust per toss.",
    effect: { trustBonus: +1 },
  },
  ballChicago: {
    who: "walker", slot: "ball", name: "Chicago Ball", icon: "ball", price: 50,
    color: "#ef7d00", desc: "Chicago orange ball, easy to spot. +1 trust per toss.",
    effect: { trustBonus: +1 },
  },
};;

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
