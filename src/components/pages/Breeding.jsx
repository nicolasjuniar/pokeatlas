import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Egg, Baby, Dna, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, Badge, Callout, ExternalLinkItem, SearchInput, FilterChips, TypeBadge, PokemonSprite, EmptyState } from '../UI'

export default function Breeding() {
  const { pokemon, breedingRules, eggGroupNotes, guideLinks, baseUrl } = useGame()
  const [group, setGroup] = useState('All')
  const [query, setQuery] = useState('')

  const allGroups = useMemo(() => [...new Set(pokemon.flatMap(p => p.eggGroups))].sort(), [pokemon])
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pokemon.filter(p =>
      (group === 'All' || p.eggGroups.includes(group)) &&
      (!q || `${p.name} ${p.id} ${p.eggGroups.join(' ')}`.toLowerCase().includes(q)),
    ).slice(0, 120)
  }, [pokemon, group, query])

  return (
    <div className="fade-in space-y-8">
      <PageHeader eyebrow="Breeding" title="Egg Groups & Egg Moves" icon={Egg}
        description="How inheritance works in Generation III, plus a searchable Egg Group index for all 386 Pokémon. Compiled from the GameFAQs breeding and egg-move guides." />

      <Callout title="Knowledge base">
        Rules distilled from <ExternalLinkItem href={guideLinks.breeding}>Breeding/Training FAQ</ExternalLinkItem>,{' '}
        <ExternalLinkItem href={guideLinks.eggMoves}>Egg Move Guide</ExternalLinkItem> and{' '}
        <ExternalLinkItem href={guideLinks.chain}>Breeding Chain FAQ</ExternalLinkItem>. Egg Groups come from the Generation III dataset.
      </Callout>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <SectionTitle title="How Breeding Works" icon={Baby} />
          <Panel className="divide-y divide-emerald-400/10">
            {breedingRules.map(r => <div key={r} className="flex gap-3 p-4 text-xs leading-relaxed text-emerald-100/65"><span className="text-lime-400">▸</span>{r}</div>)}
          </Panel>
        </div>
        <div>
          <SectionTitle title="Egg Group Rules" icon={Dna} />
          <Panel className="divide-y divide-emerald-400/10">
            {eggGroupNotes.map(r => <div key={r} className="flex gap-3 p-4 text-xs leading-relaxed text-emerald-100/65"><span className="text-violet-300">▸</span>{r}</div>)}
          </Panel>
          <Panel className="mt-4 p-5">
            <div className="text-sm font-bold text-white">Egg Moves on each Pokémon</div>
            <p className="mt-2 text-xs leading-relaxed text-emerald-100/55">
              Every Pokémon detail page has an <strong className="text-white">Egg Moves</strong> table with the exact moves it can inherit in this game’s version.
              Move names link straight to the Attackdex.
            </p>
          </Panel>
        </div>
      </div>

      <div>
        <SectionTitle title="Egg Group Index" subtitle={`${allGroups.length} groups · showing ${filtered.length} of 386`} icon={Dna}
          right={<div className="w-56"><SearchInput value={query} onChange={setQuery} placeholder="Search Pokémon..." /></div>} />
        <Panel className="mb-4 p-4"><FilterChips options={allGroups} value={group} onChange={setGroup} /></Panel>
        {filtered.length ? (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(p => (
              <Link key={p.id} to={`/pokedex/${p.id}`} className="glass glass-hover flex items-center gap-3 rounded-xl p-3">
                <PokemonSprite id={p.id} name={p.name} className="h-12 w-12 shrink-0" baseUrl={baseUrl} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-white">#{String(p.id).padStart(3, '0')} {p.name}</div>
                  <div className="mt-1 flex flex-wrap gap-1">{p.eggGroups.map(g => <Badge key={g} color="#a78bfa">{g}</Badge>)}</div>
                </div>
                <div className="hidden shrink-0 flex-col gap-1 sm:flex">{p.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}</div>
              </Link>
            ))}
          </div>
        ) : <EmptyState query={query} label="Pokémon" />}
      </div>

      <div className="flex flex-wrap gap-4 text-xs font-semibold">
        <ExternalLinkItem href={guideLinks.eggMoves}>Egg Move Guide <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href={guideLinks.chain}>Breeding Chain FAQ <ExternalLink size={12} className="inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
