# LOLAsys // Dog Walker Pro 3D (Alpha) — Concept & Locked Design Bible

Working 3D prototype lives in `exp/dwp-alpha/` and is not yet deployed. When it
passes the replacement gate it becomes the main Dog Walker experience and
the 2D homepage remains as the living Portland front porch (see
"LOCKED DESIGN BIBLE" below). Sections further down are older notes kept
for history where they conflict with the bible.

# LOCKED DESIGN BIBLE (production source of truth)

Last locked: 2026-12-13. If code and this section disagree, fix the code
(or deliberately update this section).

## Fantasy

> **A story-led dog-walker adventure set in a whimsical, Oregon-inspired
> Portland.** Explore a living place, meet its people and dogs, earn trust,
> resolve the problem.

The player is a trusted human walker, not a warrior collecting battle pets.
Dogs have personalities and histories; most conflicts should be readable
from the environment before a fight starts.

## Pillars (in priority order)

1. **Story & lore** — one mystery under many local, human problems.
2. **Environment & characters** — places with landmarks and residents.
3. **Tight gameplay** that supports them: travel, trust, turn-based battle,
   light gear/items, Handling checks.

One-line filter for any new feature:
> Does this make the player feel like a dog walker traveling through Oregon,
> earning trust, and helping people and dogs?

## Core loop

Arrive → hear a local problem → explore / talk / track / fetch / feed /
Handling check → resolve a battle or social encounter → earn trust, gear,
information, or a route key → unlock the next landmark.

Fishing, gathering, shopping, and crafting are support systems, not
competing progression pillars.

## Combat

- Real-time exploration, **turn-based battle** (no real-time combat).
- Walker never fights directly. One dog is the **lead battler**.
- Player commands, uses treats/items, retreats, encourages, and applies
  Handling knowledge. Enemies telegraph intent; one dramatic save per fight.
- 5-slot bar stays: Attack, Signature, Defend, Treat, Flee.
- Target fight length: normal 3–5 rounds, boss 8–12.
- **No second simultaneous battle dog.** No fixed WoW classes.

## Dog model (character-first)

Every named dog = five layers:

1. **Character / role** (story identity)
2. **Signature ability** (from the live-site DEX identity)
3. **Breed trait** (exploration checks, world interactions)
4. **Universal stats** (HP, ATK, SPD, DEF/LUCK)
5. **Training talents + gear** (player-built variety)

Live-site identities to preserve:
- Lola — Pack Leader / Rally
- Lou — Speedster / Zoomies
- Mia — Dart / Vanish
- LD — Sniffer / Sniff Out
- Shark — Tank / Taunt
- Trudie — Forager / Forage
- Cassini — Healer / Tonic Toss (cat shopkeeper; camp/shop expression)
- Luci — Void Striker / Void Pound (cat shopkeeper; camp/shop expression)

Battle archetypes (Tank/Striker/Support/Scout) emerge from talents, not
locks. Builds come from a compact shared **training board** (Bond / Body /
Instinct) plus pet-specific signature nodes and one accessory each. No
giant PoE web in v1.

## Dogs as NPCs *and* fighters

- In the world: dogs are characters (react, hint, help checks, live at camp).
- On the trail: the chosen lead follows you.
- In battle: only the lead fights.
- At camp/shrines/towns: swap leads; talk to the rest.
- Outside battle: non-lead dogs help via traits (track, find, retrieve,
  squeeze through, etc.).

## Route structure (Zelda-like)

Portland hub → **Hood route** (Hollow Creek → Ember Yard → Root King) and
**Coast route** (Tidewalk → Moon Kennel → Pale Hound), both required →
return to a transformed Portland → final boss / source of the Quiet.

Real Oregon is inspiration, never a literal map: Barlow Road corridor and
Tollgate for Hood; Astoria/Fort Clatsop, Ecola, Tillamook Head for the Coast.
Include Indigenous history respectfully in signs and environmental
storytelling. The literal Oregon Trail history is the romance; the video
game only donates the best bits (route choice, landmarks, journal,
weather, light supply pressure).

## The Quiet (central mystery, working rules)

- Takes away what bonds dogs and people: voice, scent memory, attachment.
- Spreads along the trails; different areas show different symptoms.
- The Winterkeeper (Timberline summit) and the Harbor Hound (Newport
  bayfront) are the two route bosses; beating both opens the finale.
- Portland finale reveals the source; what changes afterward is earned.

## Shared profile contract (2D site ↔ 3D game)

Shared (canonical core):
- player name/look, rupees, treats, inventory, dog roster, dog HP/XP/level,
  gear, Lou's Ball, resume stamp, Hood/Coast progress, shopkeeper state.

Mode-specific (kept separate):
- 2D: town interactions, floors, Walking Three lineup, legacy state.
- 3D: current zone, quests, lead dog, training choices, camp followers.

Implementation: same domain, JSON save with a schema version and migration.
The 2D homepage stays interactive (ball, fishing, talk, mini-games) but is
no longer a second full battle RPG once the 3D game ships.

## Vertical slice (replacement gate)

Portland hub essentials (Kari, Paw, Oona, Hunter) → earn Lola by trust →
learn move/camera/battle → use the Paw meaningfully → travel the Hood
transition → one character quest + one place quest → polished mini-boss or
Root King → earn the Hood ward → return to Portland with persistent
progress.

Gate: a new player can understand, recruit, fight, shop, heal, save and
continue, and finish the slice with no placeholder text or dead ends on the
main path, on desktop and phone.

## Explicit cut list (until the slice proves the loop)

Generic shelter-dog roster · New Game+ · full passive web · fishing and
gathering as *major* progression · camp customization · second battle dog ·
extra zones beyond the slice · more champions until the current cast works.

## Remaining open questions

- Exact talent-board size and node count.
- Whether Cassini/Luci ever fight or stay shop-only.
- How much of Kari's old "healer at the shrine" role returns to the hub.
- Final Quiet source and finale staging.
- Save migration details from the live `lolasys_rpg` key.

---

## Pitch (older note)

You create a **human dog walker** and explore a Vanilla-WoW-shaped world in
real-time 3D. The dogs are your pack: each named dog is an NPC with a breed
and one of the nine Vanilla classes, earned through **trust** and fighting
beside you. Turn-based party combat, D&D checks woven through both.
Less Pokémon (no catching wild dogs), more journey + earned pack.

## Locked decisions

- **Player = human walker.** Create name/look and pick a walker discipline.
  There is no faction/allegiance choice. The human is the avatar; the nine
  Vanilla classes belong to the **dogs**, not the human.
- **Human kit:** a small command-based bar (throw ball, treat, recall,
  brace/defend + one signature) — the human directs the pack rather than
  carrying a full RPG class kit. Depth lives in the dogs.
- **Dogs = NPC companions, earned.** Lola, Lou, Mia, Kari, etc. have their
  own breed + class. Recruited via **trust** (quest chains, reputation,
  gifts, story beats) — WoW-pet / D&D-companion style, never caught.
- **Party (superseded by the bible):** walker + ONE lead dog in turn-based
  battles; the rest of the roster lives at camp/town, assists in the world,
  and can be swapped outside battle. The older "up to 2 dogs" note is kept
  only as history.
- **Combat spine: turn-based** (reuses the current battle bones).
  **5-slot action bar:** 4 combat buttons (basic attack, class signature,
  second ability, flex) + 1 utility/item slot. Diablo-like "few buttons,
  big consequences" — depth from loadout, gear and passives, not rotation.
  One resource per class (build & spend). Enemy intent telegraphed before
  it acts; turn-order strip from initiative.
  D&D layer: initiative from SPD, one saving throw per fight, status
  effects, ability checks in exploration (stealth past the goose, persuade
  the squirrel gang, climb for flowers, swim the pond). No real-time
  combat — mixing both spines is the trap to avoid.
- **Presentation: desktop-first, phone-safe.** The resume page is the main
  stage, so design the HUD for desktop (WASD + mouse camera, hover
  tooltips, keyboard shortcuts) and keep it fully usable at phone width
  (390px). Must feel like a game, not a
  website: fullscreen game shell, no page chrome/nav/footer, splash →
  loading → HUD, custom cursor, floating damage numbers, screen shake,
  synth SFX, framed "screen" look.
- **Quests carry progression**, not grinding: chained story quests with
  real payoffs (gear, hub access, new zones), breadcrumb flow between zones.
- **Death:** fade to Kari/shrine patch-up (cheap death tax, no corpse run).

## Two trails & dogs (no factions)

**No factions at all — removed.** No allegiance pick, no badge under the
minimap, no locked classes, no warring sides. (The old shorthand names are
gone too: copying the war/versus framing *and* those side names is exactly
the rip-off this project avoids.)

What stays is the fun part underneath: **two different starter experiences
that converge on one common enemy.** Two trails run in parallel — different
zones, palettes, NPCs, first dogs — then meet for the finale, where the
packs effectively team up against the shared enemy. Single-player, not an
MMO: "two experiences combine at the end," not two servers at war.

On the class names people may notice: in the game this riffs on, **Paladin
belonged to one side and Shaman to the other**. We keep both classes, assign
them to individual dogs (Lou the Paladin, Lola the Shaman), and drop the
side-lock entirely — the walker is never told they cannot earn either.

Four separate layers — don't collapse them:

1. **Human walker = player** (look + discipline, command kit)
2. **Breed = dog race** (look + racial traits)
3. **Class = one of the nine Vanilla classes** (a dog's role)
4. **Named dog = companion** (breed + class, earned via trust)

Breed is *not* class. A breed can host different dogs of different classes;
a class can have dogs of different breeds. The human is not a Vanilla class:
the walker has three handler disciplines — **Trainer** (support), **Runner**
(initiative/mark), **Keeper** (sustain) — chosen at creation. They change the
walker's combat action and passive, not the dogs' nine kits.

### Content tiers (3 per trail → 6 total)

| Trail | 1 · Starter | 2 · Leveling | 3 · Boss/Raid |
|---|---|---|---|
| **Mossy trail** | Mossy Lane | Hollow Creek | The Ember Yard |
| **Clover trail** | Clover Park | Tidewalk | The Moon Kennel |

Each trail gets its own three-step ladder: its own starting zone, its own
mid-level zone, and its own capstone raid. Same skeleton, different story
and skin per trail. The trails are places to walk, not teams to join; the
endgame converges both on the common enemy.

**Tentative Oregon direction (not locked — playtest first):** later we may
overlay a real-geography spine on this same six-zone skeleton: start in
Portland (the two starter zones as two sides of the city), then choose a
branch — west toward the Coast or east toward Mt. Hood — traversing an
intermediate zone before that branch's raid, with the shared finale
converging back on Portland. Current zone names, ordering, and internal
IDs stay as-is unless/until playtesting says the Oregon version flows
better. See "Tentative Oregon spine" under World below.

### Breeds (races)

| Breed | Availability | Flavor / racial direction (TBD) |
|---|---|---|
| Jack Russell Terrier | TBD | scrappy, quick |
| Labrador | TBD | sturdy, loyal |
| Pitbull | TBD | powerful, tough |
| Mutt | TBD | adaptable, hybrid-ish |

Breed gives look + racial perks only. The old instinct ("JRT = rogue,
Lab = tank, Pitbull = healer, Mutt = hybrid") becomes **flavor/bonus**,
not a locked class.

### Classes (the nine base classes)

No faction locks, no side-only classes:
- Warrior, Rogue, Priest, Hunter, Mage, Warlock, Druid, Shaman, Paladin —
  all nine are available to dogs you earn, on either trail.
- (Historical note only: Shaman was Horde-side and Paladin Alliance-side in
  the source game. That mapping was only ever useful as a sanity check that
  Lola-Shaman / Lou-Paladin are the right way round; the lock is dropped.)

No class is tied to a progression tier. Whether a breed can play every
class (fully free) or has a WoW-style allowed-class list is still open.

### NPC companions (named dogs = breed + class, earned)

| Companion | Breed | Class | First met on |
|---|---|---|---|
| **Lola** | TBD | Shaman | Mossy trail |
| **Lou** | TBD | Paladin | Clover trail |
| **Mia** | Jack Russell Terrier (per live site) | Rogue | Endgame (TBD) |
| **Kari** | Yellow Labrador | — (sage NPC, endgame; not party) | Raid trails |

Each is recruited through a **trust chain** on their trail: reputation/quest
rewards, gifts, and story beats unlock them as a party companion. Walking
the Mossy trail earns Lola first; walking Clover earns Lou first; as the
trails converge at the endgame the packs combine, so neither dog is locked
away by an allegiance you never picked. No catching — trust is the gate.

**Named dogs vs generic dogs (design call):** named dogs are the party —
they are met first as stray/NPC dogs with their own little trust beats
(fetch/feed Handling rolls), then join the pack. They are *not* permanent
quest-givers; main quests come from humans (owners, keepers, neighbors),
which fits a dog walker: you work for people, dogs are family. Generic
dogs are **not caught wild Pokemon-style**; if the roster ever expands
beyond the named cast, it is via shelter/kennel adoptions (any breed —
JRT, Lab, Pit, Cane Corso, Chihuahua, mutt...) earned the same trust way,
into a bench beyond the 2-dog party cap. Named cast first; generic roster
is an expansion lever, not the core loop.

**Cats & lab NPCs (no philosophy clash):** Cassini and Luci are *cat*
shopkeepers at the Wandering Paw — merchants, not party members, not dogs;
the cat/dog split actually reinforces the roster. Luci takes over the stall
after a full clear (both trail bosses), like the live site. Kari, Oona, and
Hunter are yellow-lab NPC dogs (healer/shrine, journal/info, fishing/info
roles) — modeled from one lab rig, told apart by nameplate and shade. Kari
and Oona are female. Kari is the sage — wise and endgame-facing, like Mia
(also endgame): you earn her perspective late, on the raid trails, rather
than finding her at the starter shrine (the shrine itself still heals).
Hunter is male, big and sweet-dumb, motivated almost entirely by food and
sleep (Garfield rules: eats everything, naps professionally). Oona &
Hunter are a bonded pair: they join as a team the way dogs actually do it
— Oona bounds over and licks your face, Hunter is asleep until the smell
of a treat resurrects him — as camp followers (hub life, not extra battle
slots). The Priest-class slot in the party roster is a *future* dog, not
Kari.

**Remind to spec later:** Tibbet and Maude — characters to add when ready
(species/roles TBD by user). Do not invent them in the meantime.

Open: each party companion's breed and whether breeds restrict playable classes.

## Inspirations (what to steal, not copy)

- **WoW 1.12:** zones, quest chains, hub reveal, 9 classes, HUD. (Its
  faction war is deliberately *not* copied — see "Two trails" above.)
- **Diablo:** few buttons, build/spend resource, readable telegraphs, loot,
  dark painterly art, dungeon runs.
- **D&D:** initiative, saving throws, ability checks, party of three.
- **Zelda-like (The Ballad of Bubba):** cozy dog adventure, dungeons as the
  zone payload, fetch quests, hats/collectibles as charm. Same soul, better body.
- **Pokémon:** dropped except turn-based clarity and the party trio.

## World (fictional Portland, fantasy skin)

Real neighborhood streets are the skeleton/easter eggs only — houses are a
starter village, not a zone. Compressed Vanilla journey (~20–30 min to the
capital reveal, not an hour). **Both trails run separately, then converge
for the finale** (parallel-pattern): same skeleton, different starter
zone, story and NPC roster per trail; the late shared zone is where the
two experiences combine to fight the common enemy together.

1. **Starter street** (Elwynn role): safe houses/hub NPCs, first quests,
   first gear. ~Levels 1–6.
2. **The Reveal:** starter chain winds to a river/bridge overlook where the
   capital skyline fills the screen — first entry is a guided quest.
   (Road back is open at level 1 for runners; mobs punish it.)
3. **Capital hub** (Thunder Bluff role): vendors, trainers, banks of quests,
   rested-XP home base. Our Portland Sanctuary, scaled up.
4. **Second zone** (Westfall role): farmland/pond wilds, tougher chain,
   first "real" story payoff.
5. **Later:** sprawling contested-feeling zone (Barrens role) with a
   crossroads-style hub and roaming elites. Not in the first slice.

### Tentative Oregon spine (playtest first — do not build yet)

Idea, parked until the current build has been played for a while: give the
six zones a readable Oregon journey instead of purely generic fantasy
names. Keep the existing 3-per-trail skeleton; only the identity/flow
layer changes if adopted.

- **Start: Portland** — Mossy Lane and Clover Park as two starter
  experiences on opposite sides of the city (west hills / eastside park).
- **West branch to the Coast:** Portland → Tidewalk (river/gorge-coast
  transition) → The Moon Kennel (coast finale).
- **East branch to Hood:** Portland → Hollow Creek (Sandy River / Gorge
  transition) → The Ember Yard (Mt. Hood / Timberline finale).
- **Convergence:** the two raid bosses read as lieutenants/symptoms of the
  common enemy; the shared endgame returns the packs to Portland rather
  than making Hood and the Coast literally meet.
- Reaching a branch finale should require traversing its intermediate
  zone (quest-gated later; prototype zones remain open for testing).

**Real spots as level-design inspiration (not literal recreations, not
committed zones):** Ecola State Park (forested headland trail opening to
cliffs/cove) and Silent Rock (quiet landmark/viewpoint — research/spec
when/if we get there), plus the broader Portland → Gorge → Hood and
Portland → Coast corridors for palette, landmarks, and route shape.
Use them to judge which current areas feel interchangeable, then decide
whether to retheme names/props/palettes or keep the generic fantasy skin.

Decision gate: play the current build first (pacing, camera, battle feel,
zone-to-zone flow). Only adopt/rename after that pass says the Oregon
spine solves a real problem we felt while playing.

## Art direction (the screenshot target)

Vanilla's painterly low-poly look, all original/procedural or CC0:

- Canvas-painted ground/bark/rock textures, flat-shaded chunky forms
- Free human-made sources (verified CC0, legal to use/modify/ship):
  **ambientCG** and **Poly Haven** (textures + models). Workflow: download
  albedo → downscale → posterize/tint toward the biome palette → tile.
  Avoid textures.com free tier (redistribution limits) and mixed-license
  OpenGameArt unless each asset is checked.
- Oversized flora (giant roots, huge trees) — characters small in the world
- Heavy per-zone fog + weather (rain in the mossy zone), sky-matched fog color
- Saturated but dark palettes per biome; layered near/mid/far silhouettes
- Mobs looming at fog edges with red nameplates (giant squirrel, goose,
  ravasaur-energy wildlife) — comedy enemies, dog-walker tone
- 1.12 HUD: unit frames, action bar, minimap, quest tracker, bags

## Scope honesty (read before building)

- Four zones at once is dumb scope. **One block proven playable first**;
  zones are added as blocks that each prove the loop (move → quest → fight →
  loot → level), not as continents.
- Generators (heightmaps) can seed terrain, but collision, props, spawns,
  and quests are hand-built regardless. No generator carries content.
- Nine classes defined later is fine; only ONE dog needs to fully play in
  the foundation slice. The human walker uses the small command kit.

## Foundation slice (first experiment build)

1. Human creator: name + look + walker discipline (no faction choice)
2. One starter block: street + park edge, third-person walker + camera
3. 1.12-style HUD shell, desktop-first/phone-safe: unit frames, 5-slot action bar,
   minimap, quest tracker
4. One short quest chain ending at the capital-reveal overlook
5. One trust quest that recruits a named dog (e.g., Lola) as a companion
6. One turn-based battle (existing bones) with intent telegraph + one save,
   plus XP/loot/level-up
7. One D&D check in the open world (e.g., stealth or climb for a reward)

## Open questions for later

- Oregon spine: after playtesting the current build, decide keep-generic
  vs. Portland → Coast/Hood retheme; if adopted, spec Ecola/Silent Rock
  inspired set pieces (inspiration only, no literal map copies).
- Companion roster: which two of the remaining dogs join early, and do
  companions level independently?
- Professions (fishing/first aid/truffle-herbalism) — in or out of v1?
- Mount equivalent (scooter/bike at level ~10 in compressed scale)?
- Real-time gathering nodes vs. check-gated harvest spots?
