// Quest list — 3 per zone, 18 total. Edit titles/text freely; objectives
// are tracked by the game (trust, gather, talk, wins, fish, boss).

export const QUESTS = [
  // Sandy Foothills (Hood starter)
  { id: "mossy-stray", title: "A Hungry Stray", giver: "Trail Keeper", text: "A stray dog's been watching the trailhead. Earn its trust.", objective: "trust", goal: 3, zone: "mossy_starter" },
  { id: "mossy-gather", title: "Trailside Pickings", giver: "Trail Keeper", text: "Gather a couple of things from the grove.", objective: "gather", goal: 2, zone: "mossy_starter" },
  { id: "mossy-talk", title: "Ask Around", giver: "Trail Keeper", text: "Meet the locals by the spawn hub.", objective: "talk", goal: 1, zone: "mossy_starter" },
  // Mirror Lake (Hood)
  { id: "hollow-wins", title: "Clear the Creek Trail", giver: "Warden Hazel", text: "Wild things are blocking the creek trail.", objective: "wins", goal: 4, zone: "hollow_leveling" },
  { id: "hollow-fish", title: "Dinner from the Creek", giver: "Warden Hazel", text: "The creek pond is stocked if you have a rod.", objective: "fish", goal: 1, zone: "hollow_leveling" },
  { id: "hollow-gather", title: "Creekbank Supplies", giver: "Warden Hazel", text: "Gather supplies along the creek.", objective: "gather", goal: 3, zone: "hollow_leveling" },
  // Timberline (Hood summit)
  { id: "ember-wins", title: "Snow and Teeth", giver: "Brand Keeper", text: "Push through the lodge's wild pack.", objective: "wins", goal: 3, zone: "ember_raid" },
  { id: "ember-boss", title: "The Winterkeeper", giver: "Brand Keeper", text: "The boss waiting up the trail.", objective: "boss", goal: 1, zone: "ember_raid" },
  { id: "ember-sage", title: "Words from the Sage", giver: "Kari", text: "Seek Kari's perspective on the summit trails.", objective: "talk", goal: 1, zone: "ember_raid" },
  // Clover Park (starter)
  { id: "clover-gather", title: "Park Pickings", giver: "Keeper Willow", text: "The park grove drops useful things.", objective: "gather", goal: 2, zone: "clover_starter" },
  { id: "clover-talk", title: "Say Hello Properly", giver: "Keeper Willow", text: "Introduce yourself around the park.", objective: "talk", goal: 1, zone: "clover_starter" },
  { id: "clover-wins", title: "Park Patrol", giver: "Keeper Willow", text: "Keep the park path clear.", objective: "wins", goal: 3, zone: "clover_starter" },
  // Nehalem Bay (coast river)
  { id: "tide-fish", title: "Nehalem Supper", giver: "Harbor Moss", text: "Catch something off the dock.", objective: "fish", goal: 1, zone: "tide_leveling" },
  { id: "tide-wins", title: "Dockside Trouble", giver: "Harbor Moss", text: "The docks have been rowdy.", objective: "wins", goal: 3, zone: "tide_leveling" },
  { id: "tide-gather", title: "Shore Finds", giver: "Harbor Moss", text: "Salvage what's washed up.", objective: "gather", goal: 2, zone: "tide_leveling" },
  // Newport (coast finale)
  { id: "moon-wins", title: "Wind and Teeth", giver: "Harbor Keeper", text: "Push through the bayfront's wild pack.", objective: "wins", goal: 3, zone: "moon_raid" },
  { id: "moon-boss", title: "The Harbor Hound", giver: "Harbor Keeper", text: "The boss waiting above the bayfront.", objective: "boss", goal: 1, zone: "moon_raid" },
  { id: "moon-sage", title: "Last Words Before the Wind", giver: "Kari", text: "One more word from the sage.", objective: "talk", goal: 1, zone: "moon_raid" },
];
