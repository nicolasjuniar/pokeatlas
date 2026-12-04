// One registry for every game the wiki can host. Only Emerald has a dataset today;
// adding another title means dropping a folder in ./games and registering it here.
export const games = {
  emerald: {
    id: 'emerald',
    name: 'Pokémon Emerald Version',
    shortName: 'Emerald',
    edition: 'Emerald Edition',
    tagline: 'The Ultimate Hoenn Compendium',
    generation: 3,
    region: 'Hoenn',
    platform: 'Game Boy Advance',
    releaseYear: 2005,
    accent: '#34d399',
    accentAlt: '#a3e635',
    status: 'supported',
  },
}

export const defaultGameId = 'emerald'
export const supportedGames = Object.values(games)
export const isSupportedGame = (id) => Boolean(games[id])
