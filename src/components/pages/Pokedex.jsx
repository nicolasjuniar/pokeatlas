import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Dna, SlidersHorizontal, ArrowUpDown, Sparkles } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, FilterChips, TypeBadge, PokemonSprite, Pagination, EmptyState, Badge, AvailabilityBadge } from '../UI'
import { availabilityFor } from '../../lib/availability'

const PAGE_SIZE = 24

export default function Pokedex() {
  const { pokemon, hoennDex, typeColors, baseUrl, gameId, allGames } = useGame()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [type, setType] = useState('All')
  const [gen, setGen] = useState('All')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('number')
  const [page, setPage] = useState(1)

  useEffect(() => setPage(1), [query, type, gen, status, sort])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = pokemon.filter(p => {
      if (q && !`${p.id} ${p.name} ${p.slug} ${p.genus} ${p.abilities.join(' ')} ${p.types.join(' ')}`.toLowerCase().includes(q)) return false
      if (type !== 'All' && !p.types.includes(type)) return false
      if (gen !== 'All' && String(p.gen) !== gen) return false
      if (status === 'Legendary' && !p.legendary) return false
      if (status === 'Mythical' && !p.mythical) return false
      if (status === 'Hoenn Dex' && !hoennDex.has(p.id)) return false
      return true
    })
    list = [...list]
    if (sort === 'BST') list.sort((a, b) => b.bst - a.bst)
    if (sort === 'Name') list.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'HP') list.sort((a, b) => b.stats.hp - a.stats.hp)
    return list
  }, [query, type, gen, status, sort, pokemon, hoennDex])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="fade-in">
      <PageHeader eyebrow="Database" title="National Pokédex" icon={Dna}
        description="All 386 Pokémon of the Generation III Hoenn games, with types, base stats, abilities and size data. Click a card for its version-specific learnset." />

      <Panel className="mb-6 space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput value={query} onChange={setQuery} placeholder="Search name, number, ability, genus..." className="flex-1" />
          <div className="flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-black/25 px-3 py-2 text-xs text-emerald-100/50">
            <ArrowUpDown size={14} />
            <select value={sort} onChange={e => setSort(e.target.value)} className="bg-transparent pr-2 text-white outline-none">
              <option value="number">Pokédex No.</option>
              <option value="BST">Highest BST</option>
              <option value="Name">Name A–Z</option>
              <option value="HP">Highest HP</option>
            </select>
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35"><SlidersHorizontal size={12} /> Filter by type</div>
          <FilterChips options={Object.keys(typeColors)} value={type} onChange={setType} />
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterChips options={['1', '2', '3'].map(g => `Gen ${g}`)} value={gen === 'All' ? 'All' : `Gen ${gen}`} onChange={v => setGen(v === 'All' ? 'All' : v.replace('Gen ', ''))} />
          <span className="mx-1 hidden w-px bg-emerald-400/15 sm:block" />
          <FilterChips options={['Legendary', 'Mythical', 'Hoenn Dex']} value={status} onChange={setStatus} />
        </div>
        <div className="flex items-center justify-between border-t border-emerald-400/10 pt-3 text-xs text-emerald-100/45">
          <span>Showing <strong className="text-white">{shown.length}</strong> of <strong className="text-white">{filtered.length}</strong> Pokémon</span>
          <span className="hidden sm:inline">Generation III · version-specific learnsets</span>
        </div>
      </Panel>

      {shown.length === 0 ? <EmptyState query={query} label="Pokémon" /> : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {shown.map(p => (
            <Link key={p.id} to={`/pokedex/${p.id}`} className="glass glass-hover shine group relative overflow-hidden rounded-2xl p-3 text-center">
              {(p.legendary || p.mythical) && <span className="absolute right-2 top-2 z-10 text-[11px]" title={p.legendary ? 'Legendary' : 'Mythical'}>✦</span>}
              <div className="absolute -top-8 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-emerald-400/10 blur-2xl" />
              <div className="relative font-display text-[10px] font-bold text-emerald-300/50">#{String(p.id).padStart(3, '0')}</div>
              <div className="relative flex h-20 items-center justify-center">
                <PokemonSprite id={p.id} name={p.name} baseUrl={baseUrl} className="h-20 w-20 drop-shadow-[0_6px_8px_rgba(0,0,0,.5)] transition group-hover:scale-110" />
              </div>
              <div className="relative mt-1 truncate text-[13px] font-bold text-white">{p.name}</div>
              <div className="relative mt-1.5 flex flex-wrap justify-center gap-1">
                {p.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}
              </div>
              <div className="relative mt-2 flex flex-wrap items-center justify-center gap-1">
                <span className="text-[10px] font-semibold text-emerald-100/35">BST {p.bst} · Gen {p.gen}</span>
                <AvailabilityBadge status={availabilityFor(p, gameId, allGames, hoennDex)} compact />
              </div>
            </Link>
          ))}
        </div>
      )}
      <Pagination page={page} pages={pages} onChange={setPage} />

      <div className="mt-8 flex flex-wrap gap-2 text-[11px] text-emerald-100/35">
        <Badge color="#fbbf24">✦ Legendary / Mythical</Badge>
        <span className="flex items-center gap-1"><Sparkles size={12} /> Click a card for full details and movesets</span>
      </div>
    </div>
  )
}
