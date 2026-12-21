// Quest list — 3 per zone, 18 total. Progress is PER QUEST in the zone
// where the action happens (see questProgressAdd/checkQuest in main.js):
// wins/gather/fish/talk only count toward quests of the current zone.
// Edit titles/text freely; objectives: trust, gather, talk, wins, fish, boss.
export const QUESTS = [
  // Sandy Foothills (Hood starter) - Paul (Cassini's dad) at the Paw, Rich (Luci's dad, Lola's person) at the spring
  { id: "mossy-stray", title: "A Hungry Stray", giver: "Keeper Rowan", text: "A stray's been hanging back by the trailhead, hungry and watching. Take it slow and earn some trust.", objective: "trust", goal: 3, zone: "mossy_starter", reward: { gold: 20, treats: 0 } },
  { id: "mossy-gather", title: "Trailside Pickings", giver: "Paul", text: "Paul - Cassini's dad, up from New York with a crate of cheese - wants a couple of good finds from the grove.", objective: "gather", goal: 2, zone: "mossy_starter", reward: { gold: 20, treats: 1 } },
  { id: "mossy-talk", title: "An Old Friend", giver: "Rich", text: "Rich, Luci's dad, is posted up by the spring asking after Lola. Go say hey.", objective: "talk", goal: 1, zone: "mossy_starter", reward: { gold: 10, treats: 1 } },
  // Mirror Lake (Hood)
  { id: "hollow-wins", title: "Clear the Creek Trail", giver: "Warden Juniper", text: "Too much rowdy wildlife on the creek trail. Walk it with your dog and calm it down.", objective: "wins", goal: 4, zone: "hollow_leveling", reward: { gold: 35, treats: 1 } },
  { id: "hollow-fish", title: "Dinner from the Creek", giver: "Tess", text: "Tess has a table by the lake and swears the pond is biting. Bring a rod, bring cheese, bring back dinner.", objective: "fish", goal: 1, zone: "hollow_leveling", reward: { gold: 25, treats: 1 } },
  { id: "hollow-gather", title: "Creekbank Supplies", giver: "Hazel", text: "Hazel, grey-and-tan and serious about her work, wants creekbank supplies gathered the right way.", objective: "gather", goal: 3, zone: "hollow_leveling", reward: { gold: 25, treats: 1 } },
  // Timberline (Hood summit)
  { id: "ember-wins", title: "Snow and Teeth", giver: "Brand Keeper", text: "The lodge path is rough tonight. Keep your dog close and make it through the wild pack.", objective: "wins", goal: 3, zone: "ember_raid", reward: { gold: 50, treats: 2 } },
  { id: "ember-boss", title: "The Winterkeeper", giver: "Brand Keeper", text: "Something big owns the upper trail. When you're ready, go meet it.", objective: "boss", goal: 1, zone: "ember_raid", reward: { gold: 60, treats: 2 } },
  { id: "ember-sage", title: "Words from the Sage", giver: "Kari", text: "Kari's up near the lodge. Ask her what the mountain teaches old dogs.", objective: "talk", goal: 1, zone: "ember_raid", reward: { gold: 20, treats: 1 } },
  // Clover Park (starter) - Daniel (Lou's dad, from New York) walks the park
  { id: "clover-gather", title: "Park Pickings", giver: "Keeper Willow", text: "The park grove is good for small finds. Pick up what the trail gives you.", objective: "gather", goal: 2, zone: "clover_starter", reward: { gold: 20, treats: 1 } },
  { id: "clover-talk", title: "Lou's Dad", giver: "Daniel", text: "Daniel drove out from New York to see Lou settled in. Say hello before the road calls him back.", objective: "talk", goal: 1, zone: "clover_starter", reward: { gold: 10, treats: 1 } },
  { id: "clover-wins", title: "Park Patrol", giver: "Keeper Willow", text: "Keep the park loop friendly. A few wins and the path feels safe again.", objective: "wins", goal: 3, zone: "clover_starter", reward: { gold: 20, treats: 1 } },
  // Nehalem Bay (coast river) - Larry on the dock, Rita in the pond
  { id: "tide-fish", title: "Nehalem Supper", giver: "Larry", text: "Larry, dock regular and friend to every dog on the crew, wants something fresh from the pond.", objective: "fish", goal: 1, zone: "tide_leveling", reward: { gold: 25, treats: 1 } },
  { id: "tide-wins", title: "Dockside Trouble", giver: "Harbor Moss", text: "The docks are jumpy. Walk it with your dog and settle things down.", objective: "wins", goal: 3, zone: "tide_leveling", reward: { gold: 35, treats: 1 } },
  { id: "tide-gather", title: "Shore Finds", giver: "Rita", text: "Rita dives for shinies and brings them up proud. See what the shore left behind.", objective: "gather", goal: 2, zone: "tide_leveling", reward: { gold: 25, treats: 2 } },
  // Newport (coast finale) - Susan holds court on the bayfront
  { id: "moon-wins", title: "Wind and Teeth", giver: "Harbor Keeper", text: "The bayfront's getting wild. Hold your line and walk it clean.", objective: "wins", goal: 3, zone: "moon_raid", reward: { gold: 50, treats: 2 } },
  { id: "moon-boss", title: "The Harbor Hound", giver: "Harbor Keeper", text: "The Harbor Hound runs the headland. Meet it when your pack is ready.", objective: "boss", goal: 1, zone: "moon_raid", reward: { gold: 60, treats: 2 } },
  { id: "moon-sage", title: "Last Words Before the Wind", giver: "Susan", text: "Susan knows Kari, Oona, Hunter, and the whole Portland crew. Catch her before the wind changes.", objective: "talk", goal: 1, zone: "moon_raid", reward: { gold: 20, treats: 1 } },
];
