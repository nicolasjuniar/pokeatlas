import { lazy, Suspense } from 'react'
import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useGame } from './context/GameContext'
import Layout from './components/Layout'

const page = (name) => lazy(() => import(`./components/pages/${name}.jsx`))
const Home = page('Home')
const Overview = page('Overview')
const Story = page('Story')
const Pokedex = page('Pokedex')
const PokemonDetail = page('PokemonDetail')
const Attackdex = page('Attackdex')
const AttackdexDetail = page('AttackdexDetail')
const Abilities = page('Abilities')
const Items = page('Items')
const Locations = page('Locations')
const LocationDetail = page('LocationDetail')
const Gyms = page('Gyms')
const Frontier = page('Frontier')
const Contests = page('Contests')
const Training = page('Training')
const Breeding = page('Breeding')
const Pickup = page('Pickup')
const HiddenItems = page('HiddenItems')
const VersionExclusives = page('VersionExclusives')
const GameShark = page('GameShark')
const Tips = page('Tips')
const Glossary = page('Glossary')
const Sources = page('Sources')

function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div className="relative h-14 w-14 animate-spin-slow rounded-full border-2 border-dashed border-emerald-400/50" />
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-300/60">Loading page...</p>
    </div>
  )
}

export default function App() {
  const { ready, pageTitles } = useGame()
  const location = useLocation()

  useEffect(() => {
    const label = pageTitles[location.pathname]
      || (location.pathname.startsWith('/pokedex/') ? 'Pokédex Entry'
        : location.pathname.startsWith('/attackdex/') ? 'Attackdex Entry'
          : location.pathname.startsWith('/locations/') ? 'Hoenn Location' : 'Wiki')
    document.title = `${label} · PokéAtlas`
    document.querySelector('meta[name="description"]')?.setAttribute('content',
      `${label} in the Pokémon Ruby, Sapphire & Emerald wiki. Offline Generation III data, guides and references.`)
  }, [location.pathname, pageTitles])

  if (!ready) return <Loading />

  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="overview" element={<Overview />} />
          <Route path="story" element={<Story />} />
          <Route path="pokedex" element={<Pokedex />} />
          <Route path="pokedex/:id" element={<PokemonDetail />} />
          <Route path="attackdex" element={<Attackdex />} />
        <Route path="attackdex/:id" element={<AttackdexDetail />} />
        <Route path="moves" element={<Navigate to="/attackdex" replace />} />
          <Route path="abilities" element={<Abilities />} />
          <Route path="items" element={<Items />} />
          <Route path="locations" element={<Locations />} />
          <Route path="locations/:slug" element={<LocationDetail />} />
          <Route path="gyms" element={<Gyms />} />
          <Route path="frontier" element={<Frontier />} />
          <Route path="contests" element={<Contests />} />
          <Route path="training" element={<Training />} />
          <Route path="breeding" element={<Breeding />} />
          <Route path="pickup" element={<Pickup />} />
          <Route path="hidden-items" element={<HiddenItems />} />
          <Route path="exclusives" element={<VersionExclusives />} />
          <Route path="gameshark" element={<GameShark />} />
          <Route path="tips" element={<Tips />} />
          <Route path="glossary" element={<Glossary />} />
          <Route path="sources" element={<Sources />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
