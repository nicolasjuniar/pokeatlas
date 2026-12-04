// Knowledge distilled from the GameFAQs breeding/training archive, cross-checked with the Gen III dataset.
export const guideLinks = {
  breeding: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/40538',
  chain: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/53533',
  eggMoves: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/48003',
  mechanics: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/43818',
  pickup: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/34914',
  hiddenItems: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/53176',
  cloning: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/59258',
}

export const natures = [
  ['Adamant', 'Attack', 'Sp. Atk'], ['Bashful', '—', '—'], ['Bold', 'Defense', 'Attack'],
  ['Brave', 'Attack', 'Speed'], ['Calm', 'Sp. Def', 'Attack'], ['Careful', 'Sp. Def', 'Sp. Atk'],
  ['Docile', '—', '—'], ['Gentle', 'Sp. Def', 'Defense'], ['Hardy', '—', '—'],
  ['Hasty', 'Speed', 'Defense'], ['Impish', 'Defense', 'Sp. Atk'], ['Jolly', 'Speed', 'Sp. Atk'],
  ['Lax', 'Defense', 'Sp. Def'], ['Lonely', 'Attack', 'Defense'], ['Mild', 'Sp. Atk', 'Defense'],
  ['Modest', 'Sp. Atk', 'Attack'], ['Naive', 'Speed', 'Sp. Def'], ['Naughty', 'Attack', 'Sp. Def'],
  ['Quiet', 'Sp. Atk', 'Speed'], ['Quirky', '—', '—'], ['Rash', 'Sp. Atk', 'Sp. Def'],
  ['Relaxed', 'Defense', 'Speed'], ['Sassy', 'Sp. Def', 'Speed'], ['Serious', '—', '—'],
  ['Timid', 'Speed', 'Attack'],
].map(([name, plus, minus]) => ({ name, plus, minus }))

export const vitamins = [
  { item: 'HP Up', stat: 'HP' }, { item: 'Protein', stat: 'Attack' },
  { item: 'Iron', stat: 'Defense' }, { item: 'Calcium', stat: 'Sp. Atk' },
  { item: 'Zinc', stat: 'Sp. Def' }, { item: 'Carbos', stat: 'Speed' },
]

export const evBerries = [
  { berry: 'Pomeg Berry', stat: 'HP' }, { berry: 'Kelpsy Berry', stat: 'Attack' },
  { berry: 'Qualot Berry', stat: 'Defense' }, { berry: 'Hondew Berry', stat: 'Sp. Atk' },
  { berry: 'Grepa Berry', stat: 'Sp. Def' }, { berry: 'Tamato Berry', stat: 'Speed' },
]

export const evRules = [
  'A Pokémon can hold at most 510 total Effort Values and 255 in a single stat.',
  'Every 4 EVs add 1 visible stat point at level 100; leftover points below 4 are wasted.',
  'Use 252 / 252 / 6 for a two-stat spread: both maxima stay divisible by 4 and 6 gives one extra point in a third stat.',
  'Vitamins add 10 EVs each and are capped at 10 per stat (100 EVs from vitamins per stat).',
  'Macho Brace doubles EV gains from battle but halves Speed in the move-order calculation while held.',
  'Pokérus also doubles EV gains. Combined with Macho Brace, training runs at 4× speed.',
  'EV-reducing Berries remove 10 EVs from their stat and raise friendship; use them to re-train a Pokémon.',
]

export const ivRules = [
  'Individual Values range from 0 to 31 per stat and are fixed when the Pokémon is generated.',
  'An IV of 31 adds roughly 31 stat points at level 100 compared with an IV of 0.',
  'IVs are inherited during breeding; 24+ is above average and 30–31 is excellent.',
  'Hidden Power type and power are determined by the exact combination of IVs.',
]

export const breedingRules = [
  'Breed for moves first, then for IVs and Nature — it saves a lot of time.',
  'A hatchling is born with moves it would normally learn at levels 1–5.',
  'If the father knows a TM the baby can use, the baby is born with that move.',
  'If both parents know a move the baby can learn by level-up, the baby inherits it.',
  'If the father knows one of the baby’s Egg Moves, the baby inherits that move.',
  'With Ditto, the Ditto must hold the Everstone to pass its Nature (50% chance).',
  'With two non-Ditto parents, the female must hold the Everstone to pass her Nature (50% chance).',
  'Genderless Pokémon can only breed with Ditto; the Ditto’s nature passes via Everstone.',
  'Flame Body or Magma Armor in the party halves the number of steps needed to hatch eggs.',
]

export const eggGroupNotes = [
  'Two Pokémon can breed only if they share at least one Egg Group (and are of opposite genders, or one is Ditto).',
  'Ditto can breed with any breedable Pokémon except other Ditto.',
  'Undiscovered-group Pokémon, including most legendaries, cannot breed.',
  'Egg Groups are shown on each Pokémon’s detail page in the Pokédex.',
]
