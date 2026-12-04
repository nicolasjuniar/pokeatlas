import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Package, Coins } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, FilterChips, Pagination, EmptyState } from '../UI'

const PAGE_SIZE = 24
const pockets = ['Poké Balls', 'Items', 'Key Items', 'TMs & HMs', 'Berries', 'Battle Items', 'Mail', 'Other']

export default function Items() {
  const { items } = useGame()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [pocket, setPocket] = useState('All')
  const [page, setPage] = useState(1)
  useEffect(() => setPage(1), [query, pocket])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter(i => {
      if (q && !`${i.name} ${i.slug} ${i.description}`.toLowerCase().includes(q)) return false
      if (pocket !== 'All' && i.pocket !== pocket) return false
      return true
    })
  }, [query, pocket, items])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="fade-in">
      <PageHeader eyebrow="Database" title="Emerald Items & Berries" icon={Package}
        description="309 items with descriptions specific to Emerald — from Poké Balls and TMs/HMs to Berries and key story items. Descriptions come straight from the Emerald version data." />

      <Panel className="mb-6 space-y-4 p-5">
        <SearchInput value={query} onChange={setQuery} placeholder="Search an item or its effect..." />
        <FilterChips options={pockets} value={pocket} onChange={setPocket} />
        <div className="border-t border-emerald-400/10 pt-3 text-xs text-emerald-100/45"><strong className="text-white">{filtered.length}</strong> items found</div>
      </Panel>

      {shown.length === 0 ? <EmptyState query={query} label="item" /> : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(i => (
            <Panel key={i.id} hover className="flex gap-3 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                <Package size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-bold text-white">{i.name}</div>
                  {i.cost > 0 && <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-amber-300"><Coins size={11} />{i.cost}</span>}
                </div>
                <div className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300/50">{i.pocket}</div>
                <p className="mt-2 text-[11px] leading-relaxed text-emerald-100/50">{i.description}</p>
              </div>
            </Panel>
          ))}
        </div>
      )}
      <Pagination page={page} pages={pages} onChange={setPage} />
    </div>
  )
}
