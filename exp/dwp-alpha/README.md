# Dog Walker Pro 3D (Alpha)

The 3D wilds. Deployed at `/wild-pack/` on the live site; the porch at `/`
is the front yard. Source also runs standalone from this folder.

## Run it

```
cd exp/dwp-alpha
python -m http.server 8770 --bind 127.0.0.1
```

Open http://127.0.0.1:8770/ — a server is required (ES modules).
`?debug` exposes `window.__dwp` for testing.

## Controls

Desktop: WASD / arrows or click to walk, right-drag to orbit, wheel to zoom.
Click a mob to fight it. Keys 1–5 use the action bar (and battle moves).
Touch: tap to move, drag to look, pinch to zoom.

## What's in here

- Six zones, two trails: Sandy Foothills / Mirror Lake / Timberline Lodge
  (Hood route), Clover Park / Nehalem Bay / Newport (Coast route).
- Character creator shared with the porch: name, discipline (Trainer /
  Runner / Keeper), body, shirt, skin, hair colour + style, hat.
  Make your walker on either side; they carry over.
- Third-person walker, one lead dog, turn-based battles with intent
  telegraphs and one save per boss fight. XP, rupees, level-ups.
- Trust recruit: play ball and share treats with a stray to earn its trust.
- Gear: paper dolls for walker and dog (leash, ball, pouch, bed, bowl,
  pack; collar, sweater, booties, charm) plus a shared bag.
- Shop (Cassini, later Luci), spring healing, fishing, gathering, crafting.
- Shared save (`lolasys_shared`) with the porch — rupees, treats, inventory,
  lead dog, gear and Lou's Ball carry both ways.
- Terrain height is baked from real elevation data (SRTM via Terrarium tiles,
  USGS public-domain): Sandy foothills, Mirror Lake basin, Timberline's south
  flank, Nehalem Bay, and Newport — each zone a real ~6.4 km window with
  per-zone vertical relief. Models/textures are generated at runtime;
  Three.js r160 is vendored in `js/three.module.js`. No licensed assets.

## Not built yet

- Real quest writing (titles/objectives in `js/quests.js` are the plan).
- Progression gates between zones (MAP can jump anywhere for testing).
- Sound, breeds beyond coat colours.
- `_mobile.html` is a 390×844 shell for checking the phone layout.
