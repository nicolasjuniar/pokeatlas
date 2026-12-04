import { useState } from 'react'
import { Lightbulb, ChevronDown, Grid3X3, AlertTriangle } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SectionTitle, Badge, Callout } from '../UI'

export default function Tips() {
  const { tips, typeChart, typeColors } = useGame()
  const types = Object.keys(typeChart)
  const [open, setOpen] = useState(0)
  const [attack, setAttack] = useState('Fire')
  return (
    <div className="fade-in">
      <PageHeader eyebrow="Guides" title="Hoenn Tips & Tricks" icon={Lightbulb}
        description="Answers to the most common Emerald questions: EV training, legendaries, contests, the cloning glitch, and changes from Ruby/Sapphire." />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <SectionTitle title="Quick FAQ" subtitle={`${tips.length} popular questions`} icon={Lightbulb} />
          <div className="space-y-3">
            {tips.map((t, i) => {
              const isOpen = open === i
              return (
                <Panel key={t.q} className={`overflow-hidden ${isOpen ? 'border-emerald-400/40' : ''}`}>
                  <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-start gap-3 p-4 text-left">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 font-display text-xs font-bold text-emerald-300">{i + 1}</span>
                    <span className="min-w-0 flex-1 text-sm font-bold text-white">{t.q}</span>
                    <ChevronDown size={16} className={`mt-1 shrink-0 text-emerald-300/40 transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="fade-in border-t border-emerald-400/10 px-4 py-4 pl-14">
                      <p className="text-xs leading-relaxed text-emerald-100/65">{t.a}</p>
                      <div className="mt-3"><Badge color="#34d399">{t.tag}</Badge></div>
                    </div>
                  )}
                </Panel>
              )
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <SectionTitle title="Generation III Type Chart" subtitle="Rows = attacking type, columns = defending type" icon={Grid3X3} />
            <Panel className="overflow-x-auto p-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-emerald-100/50">Attacking type:</span>
                <select value={attack} onChange={e => setAttack(e.target.value)} className="rounded-lg border border-emerald-400/20 bg-black/30 px-2 py-1 text-xs font-bold text-white outline-none">
                  {types.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <table className="w-full min-w-[520px] border-collapse text-center text-[10px]">
                <thead>
                  <tr>
                    <th className="sticky left-0 z-10 bg-[#0a1f17] p-1 text-[9px] text-emerald-100/35">↓ / →</th>
                    {types.map(t => <th key={t} className="p-1 font-bold" style={{ color: typeColors[t] }} title={t}>{t.slice(0, 3).toUpperCase()}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {types.map(def => {
                    const m = typeChart[attack]?.[def] ?? 1
                    return (
                      <tr key={def}>
                        <td className="sticky left-0 z-10 bg-[#0a1f17] p-1 text-left font-bold" style={{ color: typeColors[def] }}>{def.slice(0, 3)}</td>
                        {types.map(a => {
                          const v = typeChart[a]?.[def] ?? 1
                          return <td key={a} className={`p-1 font-bold ${v === 2 ? 'text-rose-300' : v === 0.5 ? 'text-emerald-300' : v === 0 ? 'text-slate-500' : 'text-emerald-100/25'}`}>{v === 0 ? '0' : v === 0.5 ? '½' : v}</td>
                        })}
                        <td className="border-l border-emerald-400/20 p-1 font-extrabold text-white">{m === 0 ? '0×' : m === 0.5 ? '½×' : `${m}×`}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-emerald-100/45">
                <span><span className="font-bold text-rose-300">2</span> = super effective</span>
                <span><span className="font-bold text-emerald-300">½</span> = resistant</span>
                <span><span className="font-bold text-slate-500">0</span> = immune</span>
              </div>
            </Panel>
          </div>

          <Callout title="Caution" tone="amber" icon={AlertTriangle}>
            Emerald's cloning glitch can corrupt the internal clock and stop Berries from growing. Back up your save before trying it.
          </Callout>
        </div>
      </div>
    </div>
  )
}
