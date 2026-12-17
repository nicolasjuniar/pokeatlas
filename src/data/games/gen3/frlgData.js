// FireRed & LeafGreen specific data from Serebii.net, Bulbapedia and GameFAQs.
export const startersFRLG = [
  { id: 1, name: 'Bulbasaur', type: 'Grass', color: '#4ade80', desc: 'Grass/Poison starter; becomes Venusaur.' },
  { id: 4, name: 'Charmander', type: 'Fire', color: '#fb923c', desc: 'Fire starter; becomes Charizard.' },
  { id: 7, name: 'Squirtle', type: 'Water', color: '#60a5fa', desc: 'Water starter; becomes Blastoise.' },
]

export const gymLeadersFRLG = [
  { no: 1, name: 'Brock', city: 'Pewter City', type: 'Rock', badge: 'Boulder Badge', tm: 'TM39 Rock Tomb', color: '#a8a29e',
    method: 'Short gym with one trainer before Brock. Rock Tomb hits Charmander, Beedrill and Pidgeotto hard.',
    hint: 'Water or Fighting works well. Winning unlocks Flash.',
    team: [{ name: 'Geodude', level: 12, moves: ['Tackle', 'Rock Throw'], item: '—' }, { name: 'Onix', level: 14, moves: ['Rock Tomb', 'Tackle', 'Screech'], item: '—' }] },
  { no: 2, name: 'Misty', city: 'Cerulean City', type: 'Water', badge: 'Cascade Badge', tm: 'TM03 Water Pulse', color: '#60a5fa',
    method: 'Path around a pool; the second trainer cannot be skipped. Staryu and Starmie use Water Pulse and Recover.',
    hint: 'Electric or Grass is strong. Winning unlocks Cut.',
    team: [{ name: 'Staryu', level: 18, moves: ['Water Pulse', 'Confusion', 'Recover'], item: '—' }, { name: 'Starmie', level: 21, moves: ['Water Pulse', 'Confusion', 'Recover'], item: '—' }] },
  { no: 3, name: 'Lt. Surge', city: 'Vermilion City', type: 'Electric', badge: 'Thunder Badge', tm: 'TM34 Shock Wave', color: '#facc15',
    method: 'Search the trash cans for two switches to open the electric door. Cut clears the tree outside.',
    hint: 'Ground-types are immune to Electric. Raichu uses Shock Wave, which never misses.',
    team: [{ name: 'Voltorb', level: 21, moves: ['Shock Wave', 'Thunder Shock'], item: '—' }, { name: 'Pikachu', level: 18, moves: ['Thunder Shock', 'Quick Attack'], item: '—' }, { name: 'Raichu', level: 24, moves: ['Shock Wave', 'Thunderbolt'], item: '—' }] },
  { no: 4, name: 'Erika', city: 'Celadon City', type: 'Grass', badge: 'Rainbow Badge', tm: 'TM19 Giga Drain', color: '#4ade80',
    method: 'Cut is needed to navigate the gym. Erika’s Pokémon heal with Giga Drain.',
    hint: 'Fire or Flying is effective. Winning unlocks Strength.',
    team: [{ name: 'Victreebel', level: 29, moves: ['Giga Drain', 'Sleep Powder'], item: '—' }, { name: 'Tangela', level: 24, moves: ['Giga Drain', 'Ingrain'], item: '—' }, { name: 'Vileplume', level: 29, moves: ['Giga Drain', 'Stun Spore'], item: '—' }] },
  { no: 5, name: 'Koga', city: 'Fuchsia City', type: 'Poison', badge: 'Soul Badge', tm: 'TM06 Toxic', color: '#a040a0',
    method: 'Maze of invisible walls; lighter tiles are blocked. Koga uses only Poison-types.',
    hint: 'Ground hits Muk; the others have Levitate. Toxic ramps up damage each turn.',
    team: [{ name: 'Koffing', level: 37, moves: ['Toxic', 'Sludge'], item: '—' }, { name: 'Muk', level: 39, moves: ['Toxic', 'Body Slam'], item: '—' }, { name: 'Koffing', level: 37, moves: ['Toxic', 'Explosion'], item: '—' }, { name: 'Weezing', level: 43, moves: ['Toxic', 'Sludge Bomb'], item: '—' }] },
  { no: 6, name: 'Sabrina', city: 'Saffron City', type: 'Psychic', badge: 'Marsh Badge', tm: 'TM04 Calm Mind', color: '#f85888',
    method: 'Warp-panel maze, available only after Team Rocket is defeated in Silph Co.',
    hint: 'Bug or Dark (Gen III Dark is special) helps. Kadabra/Alakazam have frail Defense.',
    team: [{ name: 'Kadabra', level: 38, moves: ['Psychic', 'Confusion'], item: '—' }, { name: 'Mr. Mime', level: 37, moves: ['Psychic', 'Light Screen'], item: '—' }, { name: 'Venomoth', level: 38, moves: ['Psychic', 'Sludge Bomb'], item: '—' }, { name: 'Alakazam', level: 43, moves: ['Psychic', 'Recover'], item: '—' }] },
  { no: 7, name: 'Blaine', city: 'Cinnabar Island', type: 'Fire', badge: 'Volcano Badge', tm: 'TM38 Fire Blast', color: '#f08030',
    method: 'Quiz machines open doors; answer wrong and you fight the trainer instead. Find the hidden key in Cinnabar Mansion.',
    hint: 'Water/Ground/Rock is strong. Winning unlocks Waterfall.',
    team: [{ name: 'Growlithe', level: 42, moves: ['Fire Blast', 'Take Down'], item: '—' }, { name: 'Ponyta', level: 40, moves: ['Fire Blast', 'Stomp'], item: '—' }, { name: 'Rapidash', level: 42, moves: ['Fire Blast', 'Bounce'], item: '—' }, { name: 'Arcanine', level: 47, moves: ['Fire Blast', 'ExtremeSpeed'], item: '—' }] },
  { no: 8, name: 'Giovanni', city: 'Viridian City', type: 'Ground', badge: 'Earth Badge', tm: 'TM26 Earthquake', color: '#e0c068',
    method: 'The Team Rocket boss returns after the Sevii Islands quest. Spinning-tile maze like the Rocket Hideout.',
    hint: 'Water/Grass/Ice is effective. Winning lets all traded Pokémon obey and opens Indigo Plateau.',
    team: [{ name: 'Rhyhorn', level: 45, moves: ['Earthquake', 'Rock Slide'], item: '—' }, { name: 'Dugtrio', level: 42, moves: ['Earthquake', 'Slash'], item: '—' }, { name: 'Nidoqueen', level: 44, moves: ['Earthquake', 'Sludge Bomb'], item: '—' }, { name: 'Nidoking', level: 45, moves: ['Earthquake', 'Thrash'], item: '—' }, { name: 'Rhyhorn', level: 50, moves: ['Earthquake', 'Rock Slide'], item: '—' }] },
]

export const eliteFourFRLG = [
  { name: 'Lorelei', type: 'Ice', color: '#98d8d8', epithet: 'Ice-type master',
    tip: 'Ice/Water mix with Hail and Spikes; Rock-type moves are ideal. Fire only hits Jynx super effectively.',
    team: ['Dewgong 52', 'Cloyster 51', 'Slowbro 52', 'Jynx 54', 'Lapras 54'] },
  { name: 'Bruno', type: 'Fighting', color: '#c03028', epithet: 'Fighting-type master',
    tip: 'Rock, Fighting and Ground coverage. Gengar or Weezing shut down Fighting/Ground moves.',
    team: ['Onix 51', 'Hitmonchan 53', 'Hitmonlee 53', 'Onix 54', 'Machamp 56'] },
  { name: 'Agatha', type: 'Ghost', color: '#705898', epithet: 'Ghost-type master',
    tip: 'Her whole team shares Poison; she uses sleep, poison and confusion. Bring Full Heals or the Poké Flute.',
    team: ['Gengar 54', 'Golbat 54', 'Haunter 53', 'Arbok 56', 'Gengar 58'] },
  { name: 'Lance', type: 'Dragon', color: '#7038f8', epithet: 'Dragon-type master',
    tip: 'Hyper Beam and Outrage hit hard; Ice-type moves are very effective overall.',
    team: ['Gyarados 56', 'Dragonair 54', 'Dragonair 54', 'Aerodactyl 58', 'Dragonite 60'] },
  { name: 'Green / Blue', type: 'Varied', color: '#94a3b8', epithet: 'Champion · your rival',
    tip: 'Balanced team that changes with your starter. Three rosters exist (Venusaur / Charizard / Blastoise).',
    team: ['Pidgeot 59', 'Alakazam 57', 'Rhydon 59', 'Gyarados 59', 'Arcanine 61', 'Venusaur 63'] },
]

export const versionExclusivesFRLG = {
  firered: [23, 24, 43, 44, 45, 54, 55, 58, 59, 90, 91, 123, 125, 194, 195, 198, 211, 212, 225, 227, 239],
  leafgreen: [27, 28, 37, 38, 69, 70, 71, 79, 80, 120, 121, 126, 127, 183, 184, 199, 200, 215, 223, 224, 226, 240, 298],
}

export const frlgChanges = [
  ['First remakes', 'FireRed and LeafGreen remake Pokémon Red and Green with Generation III mechanics, graphics and audio.'],
  ['Sevii Islands', 'A new southern region with Generation II Pokémon, Team Rocket’s post-game base and the Ruby/Sapphire quest.'],
  ['Wireless Adapter', 'Bundled with the games for cable-free trading, battling and chatting with the other version and Emerald.'],
  ['Quality of life', 'Vs. Seeker rematches, Fame Checker, Teachy TV, move tutors and updated movelists.'],
  ['Move tutors', 'Blast Burn, Frenzy Plant and Hydro Cannon are taught at Cape Brink to final starter forms.'],
  ['National Pokédex', 'Unlocked after catching 60 Pokémon and completing the Sevii Islands Ruby/Sapphire mission.'],
]

export function makeGameInfo(v) {
  return {
    title: `Pokémon ${v.shortName} Version`,
    jp: v.jp,
    platform: 'Game Boy Advance',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genre: 'Role-Playing (Trainer)',
    players: '1–5 (Game Link Cable & Wireless Adapter)',
    release: [
      { region: 'Japan', date: 'January 29, 2004' },
      { region: 'North America', date: 'September 9, 2004' },
      { region: 'Australia', date: 'September 23, 2004' },
      { region: 'Europe', date: 'October 1, 2004' },
    ],
    blurb: 'Set off on a grand adventure to become a Pokémon Master in Kanto. Catch, train and battle your way through eight Gyms, Team Rocket and the Elite Four.',
    intro: `Pokémon ${v.shortName} is one of the two Generation III remakes set in Kanto. ${v.team} opposes you throughout the story, and the post-game takes you to the Sevii Islands. It is fully compatible with Ruby, Sapphire and Emerald via link cable or Wireless Adapter.`,
    boxLegend: v.legendary,
    villain: v.team,
    champion: 'Green / Blue',
  }
}

export function makeSources(v) {
  return [
    { name: 'GameFAQs', url: v.gamefaqs, color: '#60a5fa',
      desc: 'Guide archive used as a knowledge base for Kanto walkthroughs, encounter lists and version differences.',
      facts: ['Combined FR/LG FAQ page', 'Community guides', 'Maps & charts'] },
    { name: 'Serebii.net', url: 'https://www.serebii.net/fireredleafgreen/', color: '#facc15',
      desc: 'Kanto Pokéarth, Gym Leaders, Elite Four, version exclusives and Sevii Islands data.',
      facts: ['8 Kanto gyms', 'Elite Four + Champion', 'Version exclusives'] },
    { name: 'Bulbapedia', url: 'https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_FireRed_and_LeafGreen_Versions', color: '#a78bfa',
      desc: 'Release dates, remake classification, plot synopsis, version-exclusive lists and changes from Red/Green.',
      facts: ['First core-series remakes', '4 release dates', 'Sevii Islands'] },
    { name: 'Veekun / PokéAPI dataset', url: 'https://github.com/veekun/pokedex', color: '#34d399',
      desc: 'Generation III data filtered to version group 7 (firered-leafgreen) for learnsets, Egg Moves and item descriptions.',
      facts: ['version group: firered-leafgreen (id 7)', 'Kanto Dex 001–151', 'Gen I–III'] },
  ]
}

export function makeStory(v) {
  return [
    { no: 1, title: 'Pallet Town & Professor Oak', place: 'Pallet Town → Route 1',
      body: `Choose Bulbasaur, Charmander or Squirtle from Professor Oak. Your rival picks the type that counters yours and challenges you immediately. Deliver Oak's parcel in Viridian City to receive your Pokédex.`,
      tips: ['Talk to the sign girl in Pallet Town if she blocks you.', "Your rival's team depends on your starter choice."] },
    { no: 2, title: 'Pewter & Brock', place: 'Route 2 → Viridian Forest → Pewter City',
      body: 'Battle through Viridian Forest and earn the Boulder Badge from Brock. Flash becomes usable outside battle.',
      tips: ['Caterpie and Weedle are common here.', 'Water or Fighting handles Brock easily.'] },
    { no: 3, title: 'Cerulean & Misty', place: 'Route 3 → Mt. Moon → Cerulean City',
      body: `Team Rocket tries to steal fossils in Mt. Moon. Choose the Dome or Helix Fossil, then defeat Misty for the Cascade Badge and Cut.`,
      tips: ['Buy Super Potions before Mt. Moon.', 'Electric-types make Misty quick work.'] },
    { no: 4, title: 'Bill, Vermilion & Lt. Surge', place: 'Routes 4–6 → Vermilion City → S.S. Anne',
      body: 'Free Bill from his Clefairy transformation on Route 25 to get the S.S. Anne ticket. Help the captain aboard to receive Cut, then beat Lt. Surge for the Thunder Badge and Fly.',
      tips: ['Ground-types are immune to Electric.', 'Cut the tree outside Vermilion Gym.'] },
    { no: 5, title: 'Rock Tunnel & Lavender', place: 'Routes 9–12 → Rock Tunnel → Lavender Town',
      body: 'Use Flash in the dark Rock Tunnel, reach Lavender Town and solve the haunting at Pokémon Tower after obtaining the Silph Scope in Celadon.',
      tips: ['Bring a Water-type for the long route.', 'Poké Flute wakes Snorlax later.'] },
    { no: 6, title: 'Celadon & Team Rocket', place: 'Celadon City → Rocket Hideout',
      body: 'Erika grants the Rainbow Badge. Infiltrate the Rocket Hideout beneath the Game Corner, defeat Giovanni and take the Silph Scope.',
      tips: ['The Rocket Hideout has a spinning-tile maze.', 'Giovanni uses Ground-types here.'] },
    { no: 7, title: 'Fuchsia & the Safari Zone', place: 'Routes 16–18 → Fuchsia City → Safari Zone',
      body: 'Koga awards the Soul Badge. In the Safari Zone, reach the rest house first for Surf and recover the Warden’s Gold Teeth for Strength.',
      tips: ['Bike past Snorlax on Cycling Road.', 'Safari balls are limited — move carefully.'] },
    { no: 8, title: 'Silph Co. & Sabrina', place: 'Saffron City → Silph Co. → Saffron Gym',
      body: 'After tea from Celadon Mansion frees Saffron City, clear Team Rocket from Silph Co. and defeat Giovanni again. Sabrina then awards the Marsh Badge.',
      tips: ['Fighting Dojo gives Hitmonlee or Hitmonchan.', 'Bring Bug/Dark coverage for Sabrina.'] },
    { no: 9, title: 'Seafoam, Cinnabar & Blaine', place: 'Routes 19–20 → Seafoam Islands → Cinnabar Island',
      body: 'Cross the sea via Seafoam Islands, solve the Cinnabar Mansion key puzzle and beat Blaine for the Volcano Badge and Waterfall.',
      tips: ['Revive fossils at the Cinnabar lab.', 'Blaine’s Fire-types fear Water/Ground/Rock.'] },
    { no: 10, title: 'Sevii Islands & Giovanni', place: 'One–Three Island → Viridian City',
      body: `Bill asks for help in the Sevii Islands. Resolve the crises on Two and Three Island, then return to Kanto. Giovanni waits at the Viridian Gym with an all-Ground team for the Earth Badge.`,
      tips: ['The Sevii Islands hold Generation II Pokémon.', 'Water/Grass/Ice beats Giovanni.'] },
    { no: 11, title: 'Indigo Plateau', place: 'Victory Road → Indigo Plateau',
      body: 'Beat Lorelei (Ice), Bruno (Fighting), Agatha (Ghost/Poison) and Lance (Dragon), then your rival — the Champion — to enter the Hall of Fame.',
      tips: 'Bring Full Heals for Agatha and Ice moves for Lance.',
    },
    { no: 12, title: 'Post-game: Ruby, Sapphire & Mewtwo', place: 'Sevii Islands → Cerulean Cave → Indigo Plateau',
      body: 'After the credits, upgrade to the National Pokédex and complete Celio’s Ruby/Sapphire mission in the Sevii Islands. Cerulean Cave opens with Mewtwo, the Elite Four rematch at higher levels, and a roaming Beast depending on your starter.',
      tips: [`${v.beast} roams Kanto in this version.`, 'Move tutors at Cape Brink teach the three starter ultimate moves.'] },
  ]
}
