import {
  pokemon as basePokemon, moves, abilities, typeChart, typeColors, contestCategories, contestRanks,
  glossary, tips, guideLinks, natures, vitamins, evBerries, evRules, ivRules, breedingRules,
  eggGroupNotes, pickupLevels, pyramidFloors, pyramidAllFloors, hiddenItems, machines, baseUrl, hoennDex,
} from '../gen3/shared'
import learnsets from '../gen3/learnsets-frlg.json'
import items from '../gen3/items-frlg.json'
import kantoDex from '../gen3/kantoDex.json'
import { navGroups, pageTitles } from '../emerald/game'
import {
  startersFRLG, gymLeadersFRLG, eliteFourFRLG, versionExclusivesFRLG, frlgChanges,
  makeGameInfo, makeSources, makeStory,
} from '../gen3/frlgData'

const pokemon = basePokemon.map(p => {
  const rs = learnsets[p.id] || { level: [], machines: [], egg: [] }
  return {
    ...p,
    learnset: rs.level.map(([level, id]) => ({ level, id })),
    machines: rs.machines,
    eggMoves: rs.egg,
  }
})

const v = {
  shortName: 'LeafGreen', jp: 'ポケットモンスターリーフグリーン / Pocket Monsters Leafgreen',
  team: 'Team Rocket', legendary: 'Venusaur', beast: 'Entei',
  gamefaqs: 'https://gamefaqs.gamespot.com/gba/918915-pokemon-fireredleafgreen-version/faqs',
}

export const data = {
  pokemon, moves, abilities, items, typeChart, typeColors,
  starters: startersFRLG, contestCategories, contestRanks, glossary, tips, guideLinks,
  natures, vitamins, evBerries, evRules, ivRules, breedingRules, eggGroupNotes,
  pickupLevels, pyramidFloors, pyramidAllFloors, hiddenItems, machines, baseUrl,
  hoennDex, kantoDex: new Set(kantoDex), navGroups, pageTitles,
  gameInfo: makeGameInfo(v),
  statsAtGlance: [
    { label: 'Kanto Pokémon', value: '151', note: 'No. 001–151' },
    { label: 'National Pokémon', value: '386', note: 'Generations I–III' },
    { label: 'Available moves', value: '354', note: 'Generations I–III' },
    { label: 'Abilities', value: '76', note: 'Generation III' },
    { label: 'Gym Leaders', value: '8', note: 'Kanto' },
    { label: 'Sevii Islands', value: '7', note: 'Post-game' },
  ],
  gymLeaders: gymLeadersFRLG,
  eliteFour: eliteFourFRLG,
  frontier: [],
  frontierNote: 'FireRed and LeafGreen have no Battle Frontier. The post-game takes place in the Sevii Islands, with Elite Four rematches and Cerulean Cave.',
  storyChapters: makeStory(v),
  sources: makeSources(v),
  version: v,
  versionExclusives: versionExclusivesFRLG.leafgreen,
  changes: frlgChanges,
  region: 'Kanto',
}

export default data
