import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ExternalLink, Users, Package, Bug, ArrowRight } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, FilterChips, Badge, EmptyState, LocationMap } from '../UI'

const categories = ['Routes', 'Towns & Cities', 'Areas & Dungeons']
function categoryOf(slug) {
  if (slug.startsWith('route')) return 'Routes'
  if (/town|city/.test(slug)) return 'Towns & Cities'
  return 'Areas & Dungeons'
}

export default function Locations() {
  const { pokearth, pokearthKanto } = useGame()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')

  const allLocations = useMemo(() => [
    ...pokearth.map(l => ({ ...l, region: 'Hoenn' })),
    ...pokearthKanto.map(l => ({ ...l, region: 'Kanto', slug: `kanto-${l.slug}` })),
  ], [pokearth, pokearthKanto])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allLocations.filter(loc => {
      if (cat !== 'All' && categoryOf(loc.slug) !== cat) return false
      if (!q) return true
      return `${loc.name} ${loc.description} ${loc.items.map(i => i.item).join(' ')} ${loc.encounters.flatMap(e => e.pokemon.map(p => p.name)).join(' ')}`.toLowerCase().includes(q)
    })
  }, [allLocations, query, cat])

  return (
    <div className="fade-in space-y-6">
      <PageHeader eyebrow="The Hoenn Region" title="Maps & Locations" icon={MapPin}
        description="Hoenn and Kanto routes, towns, caves and event areas. Open a location for exits, version-labeled wild Pokémon, items and trainers. Data from Serebii's Pokéarth." />

      <Panel className="mb-4 space-y-4 p-5">
        <SearchInput value={query} onChange={setQuery} placeholder="Search a route, Pokémon or item..." />
        <FilterChips options={categories} value={cat} onChange={setCat} />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/10 pt-3 text-xs text-emerald-100/45">
          <span><strong className="text-white">{filtered.length}</strong> of {allLocations.length} locations</span>
          <a href="https://www.serebii.net/pokearth/hoenn/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-emerald-300 hover:text-emerald-200">
            Serebii Pokéarth <ExternalLink size={12} />
          </a>
        </div>
      </Panel>

      {filtered.length === 0 ? <EmptyState query={query} label="locations" /> : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(loc => {
            const encounterCount = loc.encounters.reduce((n, e) => n + e.pokemon.length, 0)
            return (
              <Link key={loc.slug} to={`/locations/${loc.slug}`} className="glass glass-hover group flex items-center gap-4 rounded-2xl p-4">
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-emerald-400/20 bg-black/30">
                  <LocationMap src={loc.mapImage} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-white group-hover:text-emerald-200">{loc.name}</span>
                    <Badge color="#34d399">{categoryOf(loc.slug)}</Badge>
                    <Badge color="#a78bfa">{loc.region}</Badge>
                  </div>
                  <div className="mt-1 truncate text-[10px] text-emerald-100/40">
                    {Object.entries(loc.exits).map(([k, v]) => `${k}: ${v}`).join(' · ') || '—'}
                  </div>
                  <div className="mt-2 flex gap-3 text-[10px] font-semibold text-emerald-100/45">
                    <span className="flex items-center gap-1"><Bug size={11} /> {encounterCount}</span>
                    <span className="flex items-center gap-1"><Package size={11} /> {loc.items.length}</span>
                    <span className="flex items-center gap-1"><Users size={11} /> {loc.trainerDetails?.length || 0}</span>
                  </div>
                </div>
                <ArrowRight size={15} className="shrink-0 text-emerald-300/40 transition group-hover:translate-x-1 group-hover:text-emerald-300" />
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
