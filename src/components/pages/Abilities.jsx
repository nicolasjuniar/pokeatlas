import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Star, ChevronDown } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, EmptyState } from '../UI'

export default function Abilities() {
  const { abilities, pokemon } = useGame()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [open, setOpen] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return abilities.filter(a => !q || `${a.name} ${a.slug} ${a.description}`.toLowerCase().includes(q))
  }, [query])

  const users = (name) => pokemon.filter(p => p.abilities.includes(name)).length

  return (
    <div className="fade-in">
      <PageHeader eyebrow="Database" title="Generation III Abilities" icon={Star}
        description="All 76 abilities available in Pokémon Emerald. Hidden Abilities did not exist yet — each Pokémon has at most two abilities." />

      <Panel className="mb-6 p-5"><SearchInput value={query} onChange={setQuery} placeholder="Search an ability or its effect..." />
        <div className="mt-3 text-xs text-emerald-100/45"><strong className="text-white">{filtered.length}</strong> abilities found</div>
      </Panel>

      {filtered.length === 0 ? <EmptyState query={query} label="ability" /> : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map(a => {
            const isOpen = open === a.id
            return (
              <Panel key={a.id} className={`overflow-hidden transition ${isOpen ? 'border-emerald-400/40' : ''}`}>
                <button onClick={() => setOpen(isOpen ? null : a.id)} className="flex w-full items-center gap-3 p-4 text-left">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300"><Star size={16} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-white">{a.name}</div>
                    <div className="truncate text-[11px] text-emerald-100/40">{a.description}</div>
                  </div>
                  <ChevronDown size={16} className={`shrink-0 text-emerald-300/40 transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="fade-in border-t border-emerald-400/10 px-4 py-4">
                    <p className="text-sm leading-relaxed text-emerald-100/70">{a.description}</p>
                    <div className="mt-3 text-[11px] font-semibold text-emerald-300/70">Used by {users(a.name)} Pokémon (out of 386)</div>
                  </div>
                )}
              </Panel>
            )
          })}
        </div>
      )}
    </div>
  )
}
