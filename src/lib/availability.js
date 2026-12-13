// Derives how a species can be obtained in each Hoenn version.
const EVENT_ONLY = new Set([151, 249, 250, 251, 385, 386])

export function availabilityFor(pokemon, gameId, allGames, hoennDex) {
  if (EVENT_ONLY.has(pokemon.id)) return 'event'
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
