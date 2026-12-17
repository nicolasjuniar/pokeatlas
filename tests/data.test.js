import { describe, expect, it } from 'vitest'
import emerald from '../src/data/games/emerald/index.js'
import ruby from '../src/data/games/ruby/index.js'
import sapphire from '../src/data/games/sapphire/index.js'
import firered from '../src/data/games/firered/index.js'
import leafgreen from '../src/data/games/leafgreen/index.js'
import pokearth from '../src/data/games/gen3/pokearth.json'
import pokearthKanto from '../src/data/games/gen3/pokearth-kanto.json'
import * as gameshark from '../src/data/games/gen3/gameshark.js'
import { availabilityFor } from '../src/lib/availability.js'

describe('Generation III datasets', () => {
  it('keeps the core counts stable', () => {
    expect(emerald.pokemon).toHaveLength(386)
    expect(emerald.moves).toHaveLength(354)
    expect(emerald.abilities).toHaveLength(76)
    expect(emerald.hoennDex.size).toBe(202)
    expect(emerald.machines['317']).toBe('TM39')
  })

  it('keeps Ruby/Sapphire learnsets and item data', () => {
    expect(ruby.pokemon).toHaveLength(386)
    expect(ruby.items.length).toBeLessThan(emerald.items.length)
    const bulbasaur = ruby.pokemon.find(p => p.id === 1)
    expect(bulbasaur.learnset.length).toBeGreaterThan(0)
    expect(bulbasaur.eggMoves.length).toBeGreaterThan(0)
    expect(ruby.gymLeaders[7].name).toBe('Wallace')
    expect(ruby.eliteFour[4].name).toBe('Steven')
    expect(emerald.gymLeaders[7].name).toBe('Juan')
    expect(emerald.eliteFour[4].name).toBe('Wallace')
  })

  it('keeps FireRed/LeafGreen Kanto data', () => {
    expect(firered.kantoDex.size).toBe(151)
    expect(leafgreen.kantoDex.size).toBe(151)
    expect(firered.starters.map(p => p.id)).toEqual([1, 4, 7])
    expect(firered.gymLeaders[0].name).toBe('Brock')
    expect(firered.eliteFour[4].name).toBe('Green / Blue')
    expect(firered.pokemon[0].learnset.length).toBeGreaterThan(0)
    expect(leafgreen.versionExclusives).toContain(27)
    expect(pokearthKanto.length).toBe(90)
  })

  it('keeps version exclusives disjoint', () => {
    const r = new Set(ruby.versionExclusives)
    const s = new Set(sapphire.versionExclusives)
    expect(r).toHaveLength(8)
    expect(s).toHaveLength(8)
    expect([...r].some(id => s.has(id))).toBe(false)
  })

  it('derives availability correctly', () => {
    const allGames = { emerald, ruby, sapphire, firered, leafgreen }
    expect(availabilityFor(emerald.pokemon[0], 'emerald', allGames, emerald.hoennDex)).toBe('trade')
    expect(availabilityFor(emerald.pokemon.find(p => p.id === 382), 'emerald', allGames, emerald.hoennDex)).toBe('available')
    expect(availabilityFor(emerald.pokemon.find(p => p.id === 386), 'emerald', allGames, emerald.hoennDex)).toBe('event')
    expect(availabilityFor(emerald.pokemon.find(p => p.id === 273), 'sapphire', allGames, emerald.hoennDex)).toBe('trade')
    expect(availabilityFor(emerald.pokemon.find(p => p.id === 4), 'firered', allGames, emerald.hoennDex)).toBe('available')
    expect(availabilityFor(emerald.pokemon.find(p => p.id === 27), 'firered', allGames, emerald.hoennDex)).toBe('trade')
    expect(availabilityFor(emerald.pokemon.find(p => p.id === 382), 'firered', allGames, emerald.hoennDex)).toBe('trade')
  })

  it('keeps the Pokéarth and GameShark archives complete', () => {
    expect(pokearth.length).toBe(99)
    expect(pokearth.every(l => l.slug && l.name && l.source)).toBe(true)
    expect(gameshark.codeSets).toHaveLength(3)
    expect(gameshark.codeSets.every(s => s.codes.every(c => c.lines.length > 0))).toBe(true)
  })
})
