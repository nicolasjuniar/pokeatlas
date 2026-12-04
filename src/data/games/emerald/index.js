import pokemon from './pokemon.json'
import moves from './moves.json'
import abilities from './abilities.json'
import items from './items.json'
import hoennDex from './hoennDex.json'
import machines from './machines.json'
import hiddenItems from './hiddenItems.json'
import * as training from './training'
import * as pickup from './pickup'
import * as content from './game'

export const data = {
  ...content,
  pokemon,
  moves,
  abilities,
  items,
  hoennDex: new Set(hoennDex),
  machines,
  hiddenItems,
  ...training,
  ...pickup,
  baseUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/',
}

export default data
