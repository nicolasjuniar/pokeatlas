import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Zap, SlidersHorizontal, ArrowUpDown, Info } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, FilterChips, TypeBadge, Pagination, EmptyState, Badge, Callout } from '../UI'

const PAGE_SIZE = 30

export default function Attackdex() {
  const { moves, typeColors, game } = useGame()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [gen, setGen] = useState('All')
  const [type, setType] = useState('All')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('number')
  const [page, setPage] = useState(1)

  useEffect(() => setPage(1), [query, gen, type, category, sort])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = moves.filter(m => {
      if (q && !`${m.name} ${m.slug} ${m.description} ${m.effect}`.toLowerCase().includes(q)) return false
      if (gen !== 'All' && m.gen !== Number(gen.replace('Gen ', ''))) return false
      if (type !== 'All' && m.type !== type) return false
      if (category !== 'All' && m.category !== category) return false
      return true
    })
    list = [...list]
    if (sort === 'Name') list.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'Power') list.sort((a, b) => (b.power || 0) - (a.power || 0))
    if (sort === 'Accuracy') list.sort((a, b) => (b.accuracy || 0) - (a.accuracy || 0))
    return list
  }, [moves, query, gen, type, category, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const genCounts = [1, 2, 3].map(g => moves.filter(m => m.gen === g).length)

  return (
    <div className="fade-in">
      <PageHeader eyebrow="Database" title="Attackdex" icon={Zap}
        description={`Every move available in ${game.name}, organized by Generation like Serebii's Attackdex. Select a move for its full effect, target, contest data, and learners.`} />

      <Callout title="Generation III rules">
        There are {moves.length} moves in this dataset. No Fairy-type moves exist yet, and move effects follow the Emerald version group.
      </Callout>

      <Panel className="mb-6 mt-6 space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput value={query} onChange={setQuery} placeholder="Search moves, effects, descriptions..." className="flex-1" />
          <div className="flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-black/25 px-3 py-2 text-xs text-emerald-100/50">
            <ArrowUpDown size={14} />
            <select value={sort} onChange={e => setSort(e.target.value)} className="bg-transparent pr-2 text-white outline-none">
              <option value="number">Move number</option>
              <option value="Name">Name A–Z</option>
              <option value="Power">Power</option>
              <option value="Accuracy">Accuracy</option>
            </select>
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35"><SlidersHorizontal size={12} /> Introduced in</div>
          <FilterChips options={[1, 2, 3].map(g => `Gen ${g}`)} value={gen} onChange={setGen} />
          <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-emerald-100/30">
            {genCounts.map((n, i) => <span key={i}>Gen {i + 1}: {n} moves</span>)}
          </div>
        </div>
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Type</div>
          <FilterChips options={Object.keys(typeColors)} value={type} onChange={setType} />
        </div>
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Category</div>
          <FilterChips options={['Physical', 'Special', 'Status']} value={category} onChange={setCategory} allLabel="All categories" />
        </div>
        <div className="flex items-center justify-between border-t border-emerald-400/10 pt-3 text-xs text-emerald-100/45">
          <span>Showing <strong className="text-white">{shown.length}</strong> of <strong className="text-white">{filtered.length}</strong> moves</span>
          <span className="hidden sm:inline">Emerald version group</span>
        </div>
      </Panel>

      {shown.length === 0 ? <EmptyState query={query} label="moves" /> : (
        <Panel className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-emerald-400/[0.06] text-[10px] uppercase tracking-wider text-emerald-100/40">
                <tr>
                  <th className="w-14 px-4 py-3">#</th><th className="px-2 py-3">Move</th><th className="px-2 py-3">Type</th>
                  <th className="px-2 py-3">Cat.</th><th className="px-2 py-3 text-right">Pwr</th>
                  <th className="px-2 py-3 text-right">Acc.</th><th className="px-2 py-3 text-right">PP</th><th className="px-4 py-3 text-right">Gen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-400/10">
                {shown.map(m => (
                  <tr key={m.id} className="group cursor-pointer transition hover:bg-emerald-400/[0.07]">
                    <td className="px-4 py-2.5 font-display font-bold text-emerald-300/60">{String(m.id).padStart(3, '0')}</td>
                    <td className="px-2 py-2.5">
                      <Link to={`/attackdex/${m.id}`} className="font-bold text-white transition group-hover:text-emerald-200">{m.name}</Link>
                      <div className="max-w-[280px] truncate text-[10px] text-emerald-100/35">{m.shortEffect}</div>
                    </td>
                    <td className="px-2 py-2.5"><TypeBadge type={m.type} size="sm" /></td>
                    <td className="px-2 py-2.5 text-emerald-100/55">{m.category}</td>
                    <td className="px-2 py-2.5 text-right font-bold text-white">{m.power || '—'}</td>
                    <td className="px-2 py-2.5 text-right text-emerald-100/65">{m.accuracy ? `${m.accuracy}%` : '—'}</td>
                    <td className="px-2 py-2.5 text-right text-emerald-100/65">{m.pp}</td>
                    <td className="px-4 py-2.5 text-right"><Badge color="#34d399">{['', 'I', 'II', 'III'][m.gen]}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}
      <Pagination page={page} pages={pages} onChange={setPage} />

      <div className="mt-8 flex items-center gap-2 text-[11px] text-emerald-100/35">
        <Info size={13} /> Modeled after <a className="font-semibold text-emerald-300 hover:text-emerald-200" href="https://www.serebii.net/attackdex/" target="_blank" rel="noreferrer">Serebii's Attackdex</a>.
      </div>
    </div>
  )
}
