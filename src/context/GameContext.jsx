import { createContext, useContext, useEffect, useState } from 'react'
import { games, defaultGameId, supportedGames } from '../data/games/registry'
import { data as emeraldData } from '../data/games/emerald'

const GameContext = createContext(null)

const emptyGameshark = { disclaimer: '', sources: {}, codeSets: [] }

export function GameProvider({ children }) {
  // Ruby/Sapphire datasets, Pokéarth and GameShark codes are loaded in a separate chunk.
  const [extra, setExtra] = useState(null)

  useEffect(() => {
    let alive = true
    Promise.all([
      import('../data/games/ruby'),
      import('../data/games/sapphire'),
      import('../data/games/firered'),
      import('../data/games/leafgreen'),
      import('../data/games/gen3/pokearth.json'),
      import('../data/games/gen3/pokearth-kanto.json'),
      import('../data/games/gen3/gameshark'),
    ]).then(([ruby, sapphire, firered, leafgreen, pokearth, pokearthKanto, gameshark]) => {
      if (!alive) return
      setExtra({
        ruby: ruby.default,
        sapphire: sapphire.default,
        firered: firered.default,
        leafgreen: leafgreen.default,
        pokearth: pokearth.default,
        pokearthKanto: pokearthKanto.default,
        gameshark,
        allGames: {
          emerald: emeraldData,
          ruby: ruby.default,
          sapphire: sapphire.default,
          firered: firered.default,
          leafgreen: leafgreen.default,
        },
      })
    })
    return () => { alive = false }
  }, [])

  const game = games[defaultGameId]
  const value = {
    game,
    gameId: defaultGameId,
    setGameId: () => {},
    supportedGames,
    ready: Boolean(extra),
    allGames: extra?.allGames || { emerald: emeraldData },
    pokearth: extra?.pokearth || [],
    pokearthKanto: extra?.pokearthKanto || [],
    gameshark: extra?.gameshark || emptyGameshark,
    ...emeraldData,
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside GameProvider')
  return ctx
}
