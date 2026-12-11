import { useMemo, useState } from 'react'
import { Search, MapPin, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SearchInput, Callout, ExternalLinkItem, EmptyState } from '../UI'

export default function HiddenItems() {
  const { hiddenItems, guideLinks } = useGame()
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return hiddenItems.filter(h => !q || `${h.location} ${h.text}`.toLowerCase().includes(q))
  }, [hiddenItems, query])

  return (
    <div className="fade-in space-y-6">
      <PageHeader eyebrow="Items" title="Hidden Items & Itemfinder" icon={MapPin}
        description="Every hidden item location in Hoenn, recovered from the GameFAQs Itemfinder FAQ. Use the Itemfinder key item or face the exact spot and press A." />

      <Callout title="Knowledge base">
        Source: <ExternalLinkItem href={guideLinks.hiddenItems}>Itemfinder FAQ (GameFAQs, Emerald)</ExternalLinkItem>. {hiddenItems.length} locations are indexed; hidden-item placement can differ between versions.
      </Callout>

      <Panel className="p-5"><SearchInput value={query} onChange={setQuery} placeholder="Search a location or item..." /></Panel>

      {filtered.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {filtered.map(h => (
            <Panel key={h.location} className="p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-white"><MapPin size={15} className="text-emerald-300" /> {h.location}</div>
              <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-emerald-100/60">{h.text}</p>
            </Panel>
          ))}
        </div>
      ) : <EmptyState query={query} label="locations" />}

      <div className="text-xs font-semibold"><ExternalLinkItem href={guideLinks.hiddenItems}>Open original Itemfinder FAQ <ExternalLink size={12} className="inline" /></ExternalLinkItem></div>
    </div>
  )
}
