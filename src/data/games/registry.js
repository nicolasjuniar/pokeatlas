// Every game supported by PokéAtlas. Add a folder in ./games and register it here.
export const games = {
  emerald: {
    id: 'emerald',
    name: 'Pokémon Emerald Version',
    shortName: 'Emerald',
    generation: 3,
    region: 'Hoenn',
    platform: 'Game Boy Advance',
    releaseYear: 2005,
    boxArtId: 384,
    accent: '#34d399',
    accentAlt: '#a3e635',
    status: 'supported',
  },
  ruby: {
    id: 'ruby',
    name: 'Pokémon Ruby Version',
    shortName: 'Ruby',
    generation: 3,
    region: 'Hoenn',
    platform: 'Game Boy Advance',
    releaseYear: 2003,
    boxArtId: 383,
    accent: '#f87171',
    accentAlt: '#fbbf24',
    status: 'supported',
  },
  sapphire: {
    id: 'sapphire',
    name: 'Pokémon Sapphire Version',
    shortName: 'Sapphire',
    generation: 3,
    region: 'Hoenn',
    platform: 'Game Boy Advance',
    releaseYear: 2003,
    boxArtId: 382,
    accent: '#60a5fa',
    accentAlt: '#38bdf8',
    status: 'supported',
  },
}

export const defaultGameId = 'emerald'
export const supportedGames = Object.values(games)
export const isSupportedGame = (id) => Boolean(games[id])
