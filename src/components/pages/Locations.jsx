import { useState } from 'react'
import { MapPin, Waves, Mountain, Building2, Sparkles } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, FilterChips, Badge, ExternalLinkItem } from '../UI'

const categories = ['City', 'Route', 'Dungeon & Areas']

export default function Locations() {
  const { cities, dungeons, routeGroups, allRoutesList } = useGame()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')
  const q = query.trim().toLowerCase()
  const match = (s) => !q || s.toLowerCase().includes(q)

  const showCities = cat === 'All' || cat === 'City'
  const showRoutes = cat === 'All' || cat === 'Route'
  const showDungeons = cat === 'All' || cat === 'Dungeon & Areas'

  return (
    <div className="fade-in">
      <PageHeader eyebrow="The Hoenn Region" title="Maps & Locations" icon={MapPin}
        description="Cities, routes (101–134), and dungeons in Hoenn. The location list is adapted from Serebii's Pokéarth; some event areas require special items or conditions." />

      <Panel className="mb-6 space-y-4 p-5">
        <SearchInput value={query} onChange={setQuery} placeholder="Search a city, route, or dungeon..." />
        <FilterChips options={categories} value={cat} onChange={setCat} />
      </Panel>

      {showCities && (
        <section className="mb-9">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white"><Building2 size={17} className="text-emerald-300" /> Cities & Towns ({cities.length})</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cities.filter(c => match(c[0] + c[1])).map(([name, desc, tag]) => (
              <Panel key={name} hover className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-display text-sm font-bold text-white">{name}</div>
                  <Badge color="#34d399">{tag}</Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-emerald-100/50">{desc}</p>
              </Panel>
            ))}
          </div>
        </section>
      )}

      {showRoutes && (
        <section className="mb-9">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white"><Waves size={17} className="text-emerald-300" /> Hoenn Routes ({allRoutesList.length})</div>
          <div className="grid gap-4 lg:grid-cols-2">
            {routeGroups.filter(g => !q || g.label.toLowerCase().includes(q) || g.routes.some(r => match(`route ${r}`))).map(g => (
              <Panel key={g.label} className="p-5">
                <div className="mb-3 text-xs font-bold uppercase tracking-wider text-emerald-300/60">{g.label}</div>
                <div className="flex flex-wrap gap-2">
                  {g.routes.map(r => (
                    <span key={r} className={`rounded-lg border px-2.5 py-1.5 font-display text-xs font-bold transition ${match(`route ${r}`) ? 'border-emerald-400/30 bg-emerald-400/10 text-white' : 'border-emerald-400/10 bg-black/20 text-emerald-100/40'}`}>
                      R-{r}
                    </span>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </section>
      )}

      {showDungeons && (
        <section>
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white"><Mountain size={17} className="text-emerald-300" /> Caves, Towers & Special Areas</div>
          <div className="grid gap-3 sm:grid-cols-2">
            {dungeons.filter(d => match(d.join(' '))).map(([name, desc, wild]) => (
              <Panel key={name} hover className="flex gap-3 p-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lime-400/10 text-lime-300"><Sparkles size={16} /></span>
                <div>
                  <div className="font-display text-sm font-bold text-white">{name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-100/50">{desc}</p>
                  <p className="mt-2 text-[10px] font-semibold text-emerald-300/50">Wild: {wild}</p>
                </div>
              </Panel>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-4 text-xs text-emerald-100/50">
        Location list: <ExternalLinkItem href="https://www.serebii.net/pokearth/hoenn/">Serebii Pokéarth: Hoenn</ExternalLinkItem> and the{' '}
        <ExternalLinkItem href="https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs">GameFAQs map archive</ExternalLinkItem> (32 maps & charts).
      </div>
    </div>
  )
}
