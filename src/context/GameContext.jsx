import { createContext, useContext, useEffect, useState } from 'react'
import { games, defaultGameId, supportedGames } from '../data/games/registry'
import { data as emeraldData } from '../data/games/emerald'
import { data as rubyData } from '../data/games/ruby'
import { data as sapphireData } from '../data/games/sapphire'
import pokearth from '../data/games/gen3/pokearth.json'

// Add future games here; the rest of the wiki reads everything from this context.
const gameData = { emerald: emeraldData, ruby: rubyData, sapphire: sapphireData }

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [gameId, setGameId] = useState(() => {
    try {
      const saved = localStorage.getItem('pokeatlas.game')
      return games[saved] ? saved : defaultGameId
    } catch {
      return defaultGameId
    }
  })

  useEffect(() => {
    try { localStorage.setItem('pokeatlas.game', gameId) } catch { /* storage disabled */ }
  }, [gameId])

  const game = games[gameId] || games[defaultGameId]
  const value = { game, gameId, setGameId, supportedGames, allGames: gameData, pokearth, ...gameData[game.id] }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside GameProvider')
  return ctx
}
