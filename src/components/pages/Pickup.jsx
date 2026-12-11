import { useState } from 'react'
import { Package, Info, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, Badge, Callout, ExternalLinkItem } from '../UI'

const rarities = [
  ['most', 'Most common', '#34d399'],
  ['common', 'Common', '#a3e635'],
  ['uncommon', 'Uncommon', '#fbbf24'],
  ['rare', 'Rare', '#fb923c'],
  ['almostNever', 'Almost never', '#f87171'],
]

export default function Pickup() {
  const { pickupLevels, pyramidFloors, pyramidAllFloors, guideLinks } = useGame()
  const [tab, setTab] = useState('Overworld')

  return (
    <div className="fade-in space-y-8">
      <PageHeader eyebrow="Abilities" title="Pickup Reward Guide" icon={Package}
        description="What a Pokémon with Pickup finds, by level in the field — and by floor inside the Battle Pyramid. Transcribed from the Emerald Pickup List." />

      <Callout title="Knowledge base">
        Source: <ExternalLinkItem href={guideLinks.pickup}>Pickup List by seanolan (GameFAQs)</ExternalLinkItem>. Points are shared across Generation III; the Battle Pyramid section applies to Emerald.
      </Callout>

      <div className="flex gap-2">
        {['Overworld', 'Battle Pyramid'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${tab === t ? 'border-emerald-400/50 bg-emerald-500/20 text-white' : 'border-emerald-400/15 bg-white/[0.03] text-emerald-100/45 hover:text-white'}`}>{t}</button>
        ))}
      </div>

      {tab === 'Overworld' ? (
        <>
          <SectionTitle title="Rewards by Pokémon Level" subtitle="Every 10-level band from 1 to 100" icon={Package} />
          <div className="space-y-3">
            {pickupLevels.map(band => (
              <Panel key={band.range} className="overflow-hidden">
                <div className="flex items-center justify-between border-b border-emerald-400/10 bg-emerald-400/[0.05] px-5 py-3">
                  <span className="font-display text-lg font-bold text-white">Lv {band.range}</span>
                  <Badge color="#34d399">{band.most[0]}</Badge>
                </div>
                <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rarities.filter(([key]) => band[key]?.length).map(([key, label, color]) => (
                    <div key={key}>
                      <div className="mb-2 text-[10px] font-bold uppercase tracking-wider" style={{ color }}>{label}</div>
                      <div className="flex flex-wrap gap-1.5">{band[key].map(i => <span key={i} className="rounded-md border border-emerald-400/15 bg-black/20 px-2 py-1 text-[11px] text-emerald-100/70">{i}</span>)}</div>
                    </div>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </>
      ) : (
        <>
          <Callout title="Battle Pyramid" tone="amber">
            In the Pyramid, floor number replaces level. Items found here do <strong>not</strong> leave the facility with you.
          </Callout>
          <Panel className="mb-4 p-5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-100/40">Every floor</div>
            <div className="mt-2 flex flex-wrap gap-1.5">{pyramidAllFloors.common.map(i => <Badge key={i} color="#34d399">{i}</Badge>)}</div>
          </Panel>
          <SectionTitle title="Rewards by Floor" subtitle="Pattern repeats every 7 floors" icon={Info} />
          <div className="grid gap-3 sm:grid-cols-2">
            {pyramidFloors.map(f => (
              <Panel key={f.range} className="p-4">
                <div className="font-display text-sm font-bold text-white">Floors {f.range}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-lime-300/70">Common</div>
                <div className="mt-1 flex flex-wrap gap-1">{f.common.map(i => <span key={i} className="rounded bg-black/20 px-1.5 py-0.5 text-[10px] text-emerald-100/65">{i}</span>)}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-orange-300/70">Rare</div>
                <div className="mt-1 flex flex-wrap gap-1">{f.rare.map(i => <span key={i} className="rounded bg-orange-400/10 px-1.5 py-0.5 text-[10px] text-orange-100/70">{i}</span>)}</div>
              </Panel>
            ))}
          </div>
        </>
      )}

      <div className="text-xs font-semibold"><ExternalLinkItem href={guideLinks.pickup}>Open original Pickup List <ExternalLink size={12} className="inline" /></ExternalLinkItem></div>
    </div>
  )
}
