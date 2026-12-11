// Ruby & Sapphire specific data from Serebii.net and Bulbapedia.
export { makeStory } from './shared'

export const gymLeadersRS = [
  { no: 1, name: 'Roxanne', city: 'Rustboro City', type: 'Rock', badge: 'Stone Badge', tm: 'TM39 Rock Tomb', color: '#a8a29e',
    method: 'Short walk to the leader. Watch for Rock Tomb, which always lowers your Speed.',
    hint: 'Treecko and Mudkip have super-effective STAB; Torchic becomes Fire/Fighting later.',
    team: [
      { name: 'Geodude', level: 14, moves: ['Tackle', 'Defense Curl', 'Rock Throw', 'Rock Tomb'], item: '—' },
      { name: 'Nosepass', level: 15, moves: ['Tackle', 'Harden', 'Rock Throw', 'Rock Tomb'], item: '—' },
    ] },
  { no: 2, name: 'Brawly', city: 'Dewford Town', type: 'Fighting', badge: 'Knuckle Badge', tm: 'TM08 Bulk Up', color: '#f97316',
    method: 'A dark gym that lights up as you defeat trainers. Winning unlocks Flash.',
    hint: 'Bulk Up boosts Attack and Defense; Fighting-type moves hit hard after a boost.',
    team: [
      { name: 'Machop', level: 17, moves: ['Leer', 'Karate Chop', 'Seismic Toss', 'Bulk Up'], item: '—' },
      { name: 'Makuhita', level: 18, moves: ['Arm Thrust', 'Knock Off', 'Sand Attack', 'Bulk Up'], item: '—' },
    ] },
  { no: 3, name: 'Wattson', city: 'Mauville City', type: 'Electric', badge: 'Dynamo Badge', tm: 'TM34 Shock Wave', color: '#facc15',
    method: 'Stand on switches to disable electric fences. After Surf he opens New Mauville and gives TM24 Thunderbolt.',
    hint: 'Marshtomp or Geodude are immune to Electric; Magneton is also weak to Fire and Fighting.',
    team: [
      { name: 'Magnemite', level: 22, moves: ['Supersonic', 'Sonic Boom', 'Thunder Shock', 'Thunder Wave'], item: '—' },
      { name: 'Voltorb', level: 20, moves: ['Rollout', 'Self-Destruct', 'Spark', 'Sonic Boom'], item: '—' },
      { name: 'Magneton', level: 23, moves: ['Supersonic', 'Sonic Boom', 'Shock Wave', 'Thunder Wave'], item: '—' },
    ] },
  { no: 4, name: 'Flannery', city: 'Lavaridge Town', type: 'Fire', badge: 'Heat Badge', tm: 'TM50 Overheat', color: '#f87171',
    method: 'Heat vents shoot you between two gym floors. Winning unlocks Strength.',
    hint: 'Overheat sharply lowers Special Attack after use; Torkoal has huge Defense.',
    team: [
      { name: 'Slugma', level: 26, moves: ['Overheat', 'Smog', 'Light Screen', 'Sunny Day'], item: '—' },
      { name: 'Slugma', level: 26, moves: ['Flamethrower', 'Rock Slide', 'Light Screen', 'Sunny Day'], item: '—' },
      { name: 'Torkoal', level: 28, moves: ['Overheat', 'Body Slam', 'Flail', 'Attract'], item: '—' },
    ] },
  { no: 5, name: 'Norman', city: 'Petalburg City', type: 'Normal', badge: 'Balance Badge', tm: 'TM42 Facade', color: '#d6d3d1',
    method: 'Door puzzle with trainers focused on one strong stat each. Winning unlocks Surf.',
    hint: 'Slaking has Truant and rests every other turn; Vigoroth cannot be put to sleep.',
    team: [
      { name: 'Slaking', level: 28, moves: ['Encore', 'Facade', 'Yawn', 'Feint Attack'], item: '—' },
      { name: 'Vigoroth', level: 30, moves: ['Slash', 'Feint Attack', 'Facade', 'Encore'], item: '—' },
      { name: 'Slaking', level: 31, moves: ['Focus Punch', 'Slack Off', 'Facade', 'Feint Attack'], item: '—' },
    ] },
  { no: 6, name: 'Winona', city: 'Fortree City', type: 'Flying', badge: 'Feather Badge', tm: 'TM40 Aerial Ace', color: '#38bdf8',
    method: 'Door puzzle; Steven’s Devon Scope reveals the invisible Kecleon blocking entry. Winning unlocks Fly.',
    hint: 'All her Pokémon use Aerial Ace, which never misses. Electric/Ice/Rock work well.',
    team: [
      { name: 'Swellow', level: 31, moves: ['Quick Attack', 'Aerial Ace', 'Double Team', 'Endeavor'], item: '—' },
      { name: 'Pelipper', level: 30, moves: ['Water Gun', 'Supersonic', 'Protect', 'Aerial Ace'], item: '—' },
      { name: 'Skarmory', level: 32, moves: ['Sand Attack', 'Fury Attack', 'Steel Wing', 'Aerial Ace'], item: '—' },
      { name: 'Altaria', level: 33, moves: ['Earthquake', 'Dragon Breath', 'Dragon Dance', 'Aerial Ace'], item: '—' },
    ] },
  { no: 7, name: 'Tate & Liza', city: 'Mossdeep City', type: 'Psychic', badge: 'Mind Badge', tm: 'TM04 Calm Mind', color: '#c084fc',
    method: 'Conveyor-belt puzzle leading to a Double Battle. Winning unlocks Dive.',
    hint: 'Lunatone sets Light Screen and Calm Mind; Solrock uses Sunny Day + Solar Beam. Dark-types help.',
    team: [
      { name: 'Lunatone', level: 42, moves: ['Light Screen', 'Psychic', 'Hypnosis', 'Calm Mind'], item: '—' },
      { name: 'Solrock', level: 42, moves: ['Sunny Day', 'Solar Beam', 'Psychic', 'Flamethrower'], item: '—' },
    ] },
  { no: 8, name: 'Wallace', city: 'Sootopolis City', type: 'Water', badge: 'Rain Badge', tm: 'TM03 Water Pulse', color: '#38bdf8',
    method: 'Ice-floor puzzle: step on each patch only once. Winning unlocks Waterfall.',
    hint: 'Wallace leads this gym in Ruby/Sapphire; Water Pulse can confuse. Electric/Grass are strong.',
    team: [
      { name: 'Luvdisc', level: 40, moves: ['Water Pulse', 'Attract', 'Sweet Kiss', 'Flail'], item: '—' },
      { name: 'Whiscash', level: 42, moves: ['Rain Dance', 'Water Pulse', 'Amnesia', 'Earthquake'], item: '—' },
      { name: 'Sealeo', level: 40, moves: ['Encore', 'Body Slam', 'Aurora Beam', 'Water Pulse'], item: '—' },
      { name: 'Seaking', level: 42, moves: ['Water Pulse', 'Rain Dance', 'Fury Attack', 'Horn Drill'], item: '—' },
      { name: 'Milotic', level: 43, moves: ['Water Pulse', 'Twister', 'Recover', 'Ice Beam'], item: '—' },
    ] },
]

export const eliteFourRS = [
  { name: 'Sidney', type: 'Dark', color: '#52525b', epithet: 'Dark-type master',
    tip: 'Fast Fighting-types work well, but Mightyena has Intimidate and his team uses lots of status.',
    team: ['Mightyena 46', 'Shiftry 48', 'Cacturne 46', 'Sharpedo 48', 'Absol 49'] },
  { name: 'Phoebe', type: 'Ghost', color: '#a78bfa', epithet: 'Ghost-type master',
    tip: 'Normal-types are immune to Ghost; bring Shadow Ball. Sableye has no weakness in Gen III.',
    team: ['Dusclops 48', 'Banette 49', 'Sableye 50', 'Banette 49', 'Dusclops 51'] },
  { name: 'Glacia', type: 'Ice', color: '#67e8f9', epithet: 'Ice-type master',
    tip: 'Mostly Water/Ice with Thick Fat. Fighting-types are safer; beware Sheer Cold on Walrein.',
    team: ['Glalie 50', 'Sealeo 50', 'Sealeo 52', 'Glalie 52', 'Walrein 53'] },
  { name: 'Drake', type: 'Dragon', color: '#f472b6', epithet: 'Dragon-type master',
    tip: 'Ice Beam hits most of the team for 4× damage; Salamence has Intimidate.',
    team: ['Shelgon 52', 'Altaria 54', 'Flygon 53', 'Flygon 53', 'Salamence 55'] },
  { name: 'Steven', type: 'Steel', color: '#94a3b8', epithet: 'Champion',
    tip: 'Steel/Rock/Ground mix. Fighting and Ground hit hard, but Skarmory and Claydol resist Earthquake.',
    team: ['Skarmory 57', 'Claydol 55', 'Aggron 56', 'Cradily 56', 'Armaldo 56', 'Metagross 58'] },
]

export const frontierRS = [
  { id: 'tower', name: 'Battle Tower', brain: 'None', symbol: 'No Symbols', color: '#60a5fa',
    mechanic: 'The only Battle Frontier-style facility in Ruby/Sapphire. Choose Lv.50 or Lv.100 and win rounds of seven trainers.',
    silver: 'Available after the credits via S.S. Ticket', gold: 'No Gold/Silver Symbols in these games',
    teamSilver: [], teamGold: [],
    banned: ['Mewtwo', 'Mew', 'Lugia', 'Ho-Oh', 'Celebi', 'Kyogre', 'Groudon', 'Rayquaza', 'Jirachi', 'Deoxys'],
    url: 'https://www.serebii.net/rubysapphire/battletower.shtml' },
]

export const frontierNoteRS = 'Ruby and Sapphire have only the Battle Tower. The seven-facility Battle Frontier and Frontier Brains were introduced in Pokémon Emerald.'

export function makeGameInfo(v) {
  return {
    title: `Pokémon ${v.shortName} Version`,
    jp: v.jp,
    platform: 'Game Boy Advance',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genre: 'Role-Playing (Trainer)',
    players: '1–4 (Game Link Cable, Wireless Adapter not supported)',
    release: [
      { region: 'Japan', date: 'November 21, 2002' },
      { region: 'North America', date: 'March 19, 2003' },
      { region: 'Australia', date: 'April 3, 2003' },
      { region: 'Europe', date: 'July 25, 2003' },
    ],
    blurb: 'Immerse yourself in the beautiful region of Hoenn, a place of masterful heroes and mysterious teams. Over 200 Pokémon, double battles, Contests and a whole new adventure await.',
    intro: `Pokémon ${v.shortName} is one of the two original Generation III paired games set in Hoenn. ${v.team} is the villainous team in this version; ${v.legendary} is the legendary Pokémon you must confront. The third version, Pokémon Emerald, later rewrote the story and added the Battle Frontier.`,
    boxLegend: v.legendary,
    villain: v.team,
    champion: 'Steven',
  }
}

export function makeSources(v) {
  return [
    { name: 'GameFAQs', url: v.gamefaqs, color: '#60a5fa',
      desc: 'Guide archive used as a knowledge base: walkthroughs and in-depth FAQs for this version were compared with the structured dataset.',
      facts: ['Version-specific FAQ page', 'Community walkthroughs', 'Maps & charts'] },
    { name: 'Serebii.net', url: 'https://www.serebii.net/rubysapphire/', color: '#facc15',
      desc: 'Hoenn Pokéarth, Gym Leaders, Elite Four, Battle Tower and version-exclusive Pokémon for Ruby and Sapphire.',
      facts: ['8 gyms + Elite Four', 'Battle Tower', 'Version exclusives'] },
    { name: 'Bulbapedia', url: 'https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Ruby_and_Sapphire_Versions', color: '#a78bfa',
      desc: 'Release dates, paired-version classification, plot synopsis and changes introduced by Ruby & Sapphire.',
      facts: ['Paired Generation III games', '4 release dates', 'First Hoenn adventure'] },
    { name: 'Veekun / PokéAPI dataset', url: 'https://github.com/veekun/pokedex', color: '#34d399',
      desc: 'Generation III reference data filtered to version group 5 (ruby-sapphire) for learnsets, Egg Moves and item descriptions.',
      facts: ['version group: ruby-sapphire (id 5)', '386 species', 'Gen I–III'] },
  ]
}
