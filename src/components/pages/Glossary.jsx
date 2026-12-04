import { useMemo, useState } from 'react'
import { ListChecks } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, EmptyState } from '../UI'

export default function Glossary() {
  const { glossary } = useGame()
  const [query, setQuery] = useState('')
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return glossary.filter(g => !q || `${g.term} ${g.def}`.toLowerCase().includes(q))
  }, [query])
  return (
    <div className="fade-in">
      <PageHeader eyebrow="Guides" title="Emerald Glossary" icon={ListChecks}
        description="Terms and mechanics used throughout this wiki — from EVs and IVs to the Battle Frontier and upper versions." />
      <Panel className="mb-6 p-5"><SearchInput value={query} onChange={setQuery} placeholder="Search terms..." />
        <div className="mt-3 text-xs text-emerald-100/45"><strong className="text-white">{list.length}</strong> terms</div>
      </Panel>
      {list.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {list.map(g => (
            <Panel key={g.term} hover className="p-4">
              <div className="font-display text-sm font-bold text-emerald-200">{g.term}</div>
              <p className="mt-2 text-xs leading-relaxed text-emerald-100/55">{g.def}</p>
            </Panel>
          ))}
        </div>
      ) : <EmptyState query={query} label="terms" />}
    </div>
  )
}
