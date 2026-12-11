import {
  pokemon, moves, abilities, typeChart, typeColors, starters, contestCategories, contestRanks,
  glossary, tips, guideLinks, natures, vitamins, evBerries, evRules, ivRules, breedingRules,
  eggGroupNotes, pickupLevels, pyramidFloors, pyramidAllFloors, hiddenItems, machines,
  baseUrl, hoennDex, items, versionExclusives,
} from '../gen3/shared'
import {
  gymLeadersRS, eliteFourRS, frontierRS, frontierNoteRS, makeGameInfo, makeSources, makeStory,
} from '../gen3/rsData'
import { navGroups, pageTitles } from '../emerald/game'

const v = {
  shortName: 'Sapphire', jp: 'ポケットモンスターサファイア / Pocket Monsters Sapphire',
  team: 'Team Aqua', otherTeam: 'Team Magma', boss: 'Archie', admin: 'Matt',
  rival: 'Brendan or May', legendary: 'Kyogre', orb: 'Blue Orb',
  gamefaqs: 'https://gamefaqs.gamespot.com/gba/563596-pokemon-sapphire-version/faqs',
}

export const data = {
  pokemon, moves, abilities, items, typeChart, typeColors, starters,
  contestCategories, contestRanks, glossary, tips, guideLinks,
  natures, vitamins, evBerries, evRules, ivRules, breedingRules, eggGroupNotes,
  pickupLevels, pyramidFloors, pyramidAllFloors, hiddenItems, machines,
  baseUrl, hoennDex, navGroups, pageTitles,
  gameInfo: makeGameInfo(v),
  statsAtGlance: [
    { label: 'National Pokémon', value: '386', note: 'Generations I–III' },
    { label: 'Hoenn Pokédex', value: '202', note: 'No. 001–202' },
    { label: 'Available moves', value: '354', note: 'Generations I–III' },
    { label: 'Abilities', value: '76', note: 'Generation III' },
    { label: 'Gym Leaders', value: '8', note: 'Hoenn' },
    { label: 'Battle Tower', value: '1', note: 'Post-game' },
  ],
  gymLeaders: gymLeadersRS,
  eliteFour: eliteFourRS,
  frontier: frontierRS,
  frontierNote: frontierNoteRS,
  storyChapters: makeStory(v),
  sources: makeSources(v),
  version: v,
  versionExclusives: versionExclusives.sapphire,
}

export default data
