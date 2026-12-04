// Pokémon Emerald guide archive from the GameFAQs page (accessed 2026).
// Format: [title, author, version/size/year, GameFAQs id, badge]
const base = 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/'

const raw = {
  'Full Game Guides': [
    ['Guide and Walkthrough', 'dmon2', 'v0.42 · 508KB · 2006', '37539', 'Most Recommended'],
    ['Guide and Walkthrough', 'iamhungry', 'v1.2 · 483KB · 2007', '46560', 'Most Recommended'],
    ['Guide and Walkthrough', 'KeyBlade999', 'v2.00 · 740KB · 2012', '63204', 'Most Recommended'],
    ['Guide and Walkthrough', 'peach_freak', 'v1.30 · 500KB · 2016', '44694'],
    ['Guide and Walkthrough', 'ShinigamiMiroku', 'v1.5 · 135KB · 2009', '37740'],
    ['Guide and Walkthrough', 'RammItDowwn', 'v4.1 · 396KB · 2007', '48972'],
    ['Guide and Walkthrough (Incomplete)', 'kirbyroks', 'v0.5 · 250KB · 2005', '35988'],
    ['Guide and Walkthrough (Incomplete)', 'Zenus1', 'v0.8 · 219KB · 2005', '32543'],
    ['Guide and Walkthrough (Incomplete)', 'Grouchu', 'v0.03 · 206KB · 2005', '37205'],
    ['Guide and Walkthrough (Incomplete)', 'WakkaX2', 'v2.1 · 192KB · 2005', '37320'],
  ],
  'In-Depth Guides': [
    ['Abilities FAQ', 'seanolan', 'v1.0 · 28KB · 2005', '34944'],
    ['Base Stats FAQ', 'dchiuch', 'v1.12 · 29KB · 2007', '45831'],
    ['Battle Frontier Guide', 'Ultima_Sabre', 'v0.9 · 47KB · 2005', '37722'],
    ['Battle Frontier Guide', 'Chaet_legend', 'v0.9 · 67KB · 2007', '45481'],
    ['Berry FAQ', 'verbalillusion', 'v0.991 · 38KB · 2006', '38369'],
    ['Breeding Chain FAQ', 'Plombo_', 'v0.3 · 450KB · 2008', '53533'],
    ['Breeding/Training FAQ', 'Wyrlwynd', 'v1.02 · 60KB · 2006', '40538'],
    ['Catch Rate FAQ', 'dchiuch', 'v1.15 · 16KB · 2007', '45253'],
    ['Changes FAQ', 'DonaldMick', 'v1.10 · 38KB · 2005', '36012', 'Highest Rated'],
    ['Cloning Guide', 'Marter', 'v1.01 · 14KB · 2010', '59258'],
    ['Contests & Berries FAQ', 'Mew_Jadester & Azura_Stardust', 'v9.0 · 182KB · 2004', '22585'],
    ['Egg Move Fathers Guide', '1gnore', 'HTML · 351KB · 2025', '81548'],
    ['Egg Move Guide', 'KoldofCaelin', 'v2 · 65KB · 2007', '48003'],
    ['Emerald Encounters Guide', '1gnore', 'HTML v1.31 · 79KB · 2024', '81483'],
    ['Game Mechanics FAQ', 'Rain_Dance', 'v1.211 · 156KB · 2008', '43818'],
    ['Gym Leader Guide', 'Expandy', '46KB · 2005', '39455'],
    ['Item Guide', 'daisytwisted', 'v0.92 · 47KB · 2005', '36689'],
    ['Itemfinder FAQ', 'Liquefy', 'vC · 23KB · 2014', '53176'],
    ['Learnset Guide', '1gnore', 'HTML v1.1 · 305KB · 2024', '81525'],
    ['Legendary Catching Guide', 'NitemareDragon', 'HTML v1.73 · 44KB · 2011', '63192'],
    ['Match Call FAQ', 'tiakalla & ShadowsWrath0', 'v0.62 · 134KB · 2009', '44825'],
    ['Move List', 'kirbyroks', 'v1.0 · 55KB · 2004', '34236'],
    ['Moveset Guide', 'blueshirt32', 'v2.0 · 398KB · 2007', '30755'],
    ['Pickup List', 'seanolan', 'v1.0 · 10KB · 2005', '34914'],
    ['Pokeblocks Guide', '1gnore', 'v1 · 22KB · 2024', '81484'],
    ['Pokedex', 'slifer_2006', 'v1.5 · 221KB · 2007', '49758'],
    ['Pokemon Level-Up Stats Guide', 'Princess_Eev', '11044KB · 2025', '81802'],
    ['Pokemon Locations FAQ', 'seanolan', 'v1.1 · 32KB · 2005', '34808', 'Most Recommended'],
    ['Pokemon Type/Weaknesses FAQ', '211kyle211', 'v1.2 · 143KB · 2007', '46982'],
    ['Secret Base FAQ', 'Mew_Jadester', 'v9.0 · 33KB · 2004', '32473'],
    ['Series Pokemon Catching Guide', 'SpoonMan54321', 'v3.3 · 202KB · 2008', '45052', 'Most Recommended'],
    ['Team Building FAQ', 'RishMister', 'v1.7 · 43KB · 2007', '47328'],
    ['TM/HM List', 'GhostOfChaos', 'v1.01 · 15KB · 2006', '41549'],
  ],
  'Foreign Language Guides': [
    ['Guide and Walkthrough (Spanish)', 'gnoblis', 'v1.5 · 166KB · 2006', '38943'],
    ['Walkthrough (Portuguese)', 'maguix', 'HTML v1.0 · 225KB · 2019', '77433'],
  ],
  'Patch Codes': [
    ['Pro Action Replay Codes', 'labmaster', 'v0.20 · 102KB · 2005', '38469', 'Most Recommended'],
  ],
}

const rawMaps = [
  ['Abandoned Ship Map', 'StarFighters76', '2017', '13390-abandoned-ship-map'],
  ['Artisan Cave Map', 'StarFighters76', '2017', '13393-artisian-cave-map'],
  ['Dewford Gym Map', 'kirbyroks', '2005', '2092-dewford-gym-map', 'Highest Rated'],
  ['Eastern Sea Map', 'Rain_Dance', 'v1.0 · 2006', '3383-eastern-sea-map'],
  ['Egg Group Links', 'Myst_Erik_Ery', '2005', '2233-egg-group-links'],
  ['Fiery Path Map', 'StarFighters76', '2017', '13398-fiery-path-map'],
  ['Granite Cave Map', 'StarFighters76', '2017', '13392-granite-cave-map'],
  ['Hoenn World Map', 'ShinyCelebi', '2004', '1621-hoenn-world-map'],
  ['Land Caves Map', 'Mew_Jadester', '2004', '1623-land-caves-map'],
  ['Lavaridge Town Gym Warps Map', 'Mew_Jadester', '2004', '1651-lavaridge-town-gym-warps-map'],
  ['Mauville Gym Map', 'kirbyroks', 'v1.0 · 2005', '2118-mauville-gym-map'],
  ['Meteor Falls Map', 'StarFighters76', '2017', '13391-meteor-falls-map'],
  ['Mirage Tower Map', 'StarFighters76', '2017', '13396-mirage-tower-map'],
  ['Mossdeep City Gym Warps Map', 'Mew_Jadester', '2004', '1608-mossdeep-city-gym-warps-map'],
  ['Mount Pyre Map', 'StarFighters76', '2017', '13395-mount-pyre-map'],
  ['New Mauville Map', 'StarFighters76', '2017', '13397-new-mauville-map'],
  ['Petalburg Woods Map', 'StarFighters76', '2017', '13399-petalburg-woods-map'],
  ['Route 124: Underwater Maze Map', 'StarFighters76', '2017', '13389-route-124-underwater-maze-map', 'Highest Rated'],
  ['Rusturf Tunnel Map', 'StarFighters76', '2017', '13401-rusturf-tunnel-map'],
  ['S.S. Tidal Map', 'StarFighters76', '2017', '13402-ss-tidal-map'],
  ['Safari Zone Map', 'StarFighters76', '2017', '13383-safari-zone-map', 'Highest Rated'],
  ['Sea Caves Map', 'Mew_Jadester', '2004', '1622-sea-caves-map'],
  ['Seafloor Cavern Map', 'StarFighters76', '2017', '13386-seafloor-cavern-map'],
  ['Shoal Cave Map', 'StarFighters76', '2017', '13387-shoal-cave-map'],
  ['Sky Pillar Map', 'StarFighters76', '2017', '13400-sky-pillar-map'],
  ['Sootopolis City Gym Map', 'Mew_Jadester', '2004', '1607-sootopolis-city-gym-map'],
  ['Team Aqua Hideout Map', 'StarFighters76', '2017', '13394-team-aqua-hideout-map'],
  ['Team Magma Hideout Map', 'StarFighters76', '2017', '13384-team-magma-hideout-map', 'Highest Rated'],
  ['Trick House Map', 'StarFighters76', '2017', '13385-trick-house-map'],
  ['Trick House Puzzle 8 Solution', 'LuigiSan', '2011', '7462-trick-house-puzzle-8-solution'],
  ['Type Chart', 'Mew_Jadester', '2004', '1625-type-chart'],
  ['Victory Road Map', 'StarFighters76', '2017', '13388-victory-road-map'],
]

const mapGuideUrl = (id) => `https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/map/${id}`

export const guideCategories = Object.entries(raw).map(([category, list]) => ({
  category,
  guides: list.map(([title, author, meta, id, badge]) => ({
    title, author, meta, badge: badge || null, url: base + id,
  })),
}))

export const mapGuides = rawMaps.map(([title, author, meta, id, badge]) => ({
  title, author, meta, badge: badge || null, url: mapGuideUrl(id),
}))

export const allGuides = [
  ...guideCategories.flatMap(c => c.guides.map(g => ({ ...g, category: c.category }))),
  ...mapGuides.map(g => ({ ...g, category: 'Maps and Charts' })),
]

export const guidesUrl = 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs'
