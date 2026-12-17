// Derives how a species can be obtained in each Generation III game.
const EVENT_ONLY = new Set([151, 249, 250, 251, 385, 386])

export function availabilityFor(pokemon, gameId, allGames, hoennDex) {
  const game = allGames?.[gameId]
  if (EVENT_ONLY.has(pokemon.id)) return 'event'
  if (!game) return 'available'

  // Kanto remakes: Kanto Dex species are native; Hoenn species need trading.
  if (game.kantoDex) {
    if (game.versionExclusives?.includes(pokemon.id)) return 'available'
    if (game.kantoDex.has(pokemon.id)) {
      const other = gameId === 'firered' ? allGames.leafgreen : allGames.firered
      return other?.versionExclusives?.includes(pokemon.id) ? 'trade' : 'available'
    }
    return hoennDex.has(pokemon.id) ? 'trade' : 'event'
  }

  // Hoenn games: Hoenn Dex species are native, version exclusives need trading.
  if (!hoennDex.has(pokemon.id)) return 'trade'
  if (gameId !== 'emerald') {
    const other = gameId === 'ruby' ? allGames.sapphire : allGames.ruby
    if (other?.versionExclusives?.includes(pokemon.id)) return 'trade'
  }
  return 'available'
}

export const availabilityLabel = {
  available: 'Obtainable',
  trade: 'Trade required',
  event: 'Event only',
}
