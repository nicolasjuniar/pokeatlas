// Data shared by all Generation III Hoenn games, plus Ruby/Sapphire overrides.
import emeraldData from '../emerald'

const {
  pokemon: emeraldPokemon, moves, abilities, typeChart, typeColors, starters,
  contestCategories, contestRanks, glossary, tips, guideLinks,
  natures, vitamins, evBerries, evRules, ivRules, breedingRules, eggGroupNotes,
  pickupLevels, pyramidFloors, pyramidAllFloors, hiddenItems, machines, baseUrl,
} = emeraldData
import hoennDex from '../emerald/hoennDex.json'
import learnsetsRS from './learnsets-rs.json'
import itemsRS from './items-rs.json'

export {
  moves, abilities, typeChart, typeColors, starters, contestCategories, contestRanks,
  glossary, tips, guideLinks, natures, vitamins, evBerries, evRules, ivRules,
  breedingRules, eggGroupNotes, pickupLevels, pyramidFloors, pyramidAllFloors,
  hiddenItems, machines, baseUrl, hoennDex,
}

export const items = itemsRS

export const pokemon = emeraldPokemon.map(p => {
  const rs = learnsetsRS[p.id] || { level: [], machines: [], egg: [] }
  return {
    ...p,
    level: undefined,
    learnset: rs.level.map(([level, id]) => ({ level, id })),
    machines: rs.machines,
    eggMoves: rs.egg || [],
  }
})

export const versionExclusives = {
  ruby: [273, 274, 275, 303, 335, 338, 381, 383],
  sapphire: [270, 271, 272, 302, 336, 337, 380, 382],
}

// Story skeleton shared by Ruby and Sapphire, with version-specific names injected.
export function makeStory(v) {
  return [
    { no: 1, title: 'Arrival in Littleroot', place: 'Littleroot Town → Route 101',
      body: `Your family moves from Johto to Littleroot. Professor Birch is being chased by a Poochyena on Route 101; save him and choose Treecko, Torchic or Mudkip. After your first battle with ${v.rival}, Birch gives you a Pokédex and Poké Balls, and your mother gives you the Running Shoes.`,
      tips: ['Save before choosing your starter if you want to retry.', 'Hold B outdoors to sprint with the Running Shoes.'] },
    { no: 2, title: 'Wally & Petalburg', place: 'Petalburg City → Route 102',
      body: 'Norman loans Wally a Zigzagoon so he can catch a Ralts on Route 102. After the lesson, Norman encourages you to challenge the eight Hoenn Gym Leaders.',
      tips: ['Wally’s Ralts is low-level — do not rely on it.', 'Norman is the fifth Gym Leader, not now.'] },
    { no: 3, title: `Rustboro & ${v.team}`, place: 'Petalburg Woods → Rustboro City → Rusturf Tunnel',
      body: `${v.team} steals the Devon Goods in Petalburg Woods. Earn the Stone Badge from Roxanne, recover the goods in Rusturf Tunnel, rescue Peeko, and deliver them to Mr. Stone in Slateport for a PokéNav.`,
      tips: ['Roxanne is weak to Water, Grass and Fighting.', 'TM39 Rock Tomb lowers Speed — plan around it.'] },
    { no: 4, title: 'Dewford & Granite Cave', place: 'Dewford Town → Granite Cave',
      body: 'Beat Brawly for the Knuckle Badge and Flash. Explore Granite Cave to find Steven and deliver Mr. Stone’s letter; he rewards you with TM47 Steel Wing.',
      tips: ['Bring Poké Balls for the cave’s wild Pokémon.', 'Flash switches on in dark caves after the second gym.'] },
    { no: 5, title: 'Mauville & Wattson', place: 'Mauville City → Route 110',
      body: 'Navigate the electric-fence switches and defeat Wattson for the Dynamo Badge (TM34 Shock Wave). After Surf, return for TM24 Thunderbolt and New Mauville.',
      tips: ['Ground-types are immune to Electric; Magneton is also weak to Fire/Fighting.'] },
    { no: 6, title: 'Mt. Chimney Showdown', place: 'Meteor Falls → Mt. Chimney → Lavaridge',
      body: `${v.team} steals Professor Cozmo’s Meteorite. At the summit, ${v.team} and ${v.otherTeam} clash; defeat ${v.admin} and then ${v.boss}. Take the southern path to Lavaridge and the Heat Badge.`,
      tips: ['Flannery’s Torkoal has huge Defense — special attacks work better.', 'The Go-Goggles come next from your rival.'] },
    { no: 7, title: 'Norman, Weather Institute & Winona', place: 'Petalburg → Route 119 → Fortree City',
      body: 'Defeat your father Norman for the Balance Badge and Surf. At the Weather Institute, stop the grunts and receive Castform. Your rival gives you Fly, then Steven gives the Devon Scope to reveal the invisible Kecleon blocking Fortree Gym. Beat Winona for the Feather Badge.',
      tips: ['Slaking has Truant but hits very hard on its active turns.', 'Aerial Ace never misses — great against Altaria.'] },
    { no: 8, title: 'Mt. Pyre & the Hideout', place: 'Lilycove City → Mt. Pyre → Slateport → Lilycove Hideout',
      body: `After your last rival battle in Lilycove, follow ${v.team} to Mt. Pyre. ${v.boss} takes the ${v.orb}; the elderly couple gives you its counterpart. Track the team to Slateport, then infiltrate their Lilycove hideout — and pick up the Master Ball on the way.`,
      tips: ['The Master Ball is free in the hideout.', 'Bring Full Heals for status-heavy grunt battles.'] },
    { no: 9, title: 'Mossdeep & Seafloor Cavern', place: 'Mossdeep City → Route 128 → Seafloor Cavern',
      body: 'Get Dive from Steven’s house, beat Tate & Liza for the Mind Badge, then dive to Seafloor Cavern. There, ' + `${v.boss} awakens ${v.legendary}, and the weather across Hoenn goes wild.`,
      tips: ['Lunatone and Solrock are Rock/Psychic — Dark moves help.', 'Stock up on healing items before diving.'] },
    { no: 10, title: 'Sootopolis & Cave of Origin', place: 'Sootopolis City → Cave of Origin → Sootopolis Gym',
      body: `${v.legendary} has reached Sootopolis. Wallace lets you into the Cave of Origin; capture or defeat the legendary to calm the weather. Then defeat Wallace for the Rain Badge and Waterfall.`,
      tips: ['Save before the legendary fight.', 'Bring status moves and False Swipe for a clean catch.'] },
    { no: 11, title: 'Elite Four & Champion Steven', place: 'Victory Road → Pokémon League',
      body: 'Cross Victory Road and beat Sidney (Dark), Phoebe (Ghost), Glacia (Ice) and Drake (Dragon). Then face Champion Steven and his Steel-type team to enter the Hall of Fame.',
      tips: ['Level 50+ recommended.', 'Fighting/Ground and Fire hit Steven’s Steel-types hard; watch out for Metagross.'] },
    { no: 12, title: 'Post-Game: Battle Tower & Sky Pillar', place: 'Battle Tower · Sky Pillar · Southern Island',
      body: 'After the credits, Norman gives you the S.S. Ticket for the Battle Tower. Rayquaza can now be found at Sky Pillar, and your version’s roaming Eon Pokémon appears around Hoenn. The other Eon Pokémon is on Southern Island with the Eon Ticket.',
      tips: ['The Battle Tower has only Lv.50 and Lv.100 modes.', 'Mixing records with the other version helps complete the Pokédex.'] },
  ]
}
