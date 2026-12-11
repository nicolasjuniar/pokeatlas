import { Dumbbell, Sparkles, Apple, FlaskConical, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, Badge, Callout, ExternalLinkItem } from '../UI'

export default function Training() {
  const { natures, vitamins, evBerries, evRules, ivRules, guideLinks } = useGame()
  return (
    <div className="fade-in space-y-8">
      <PageHeader eyebrow="Training" title="Stats, EVs, IVs & Natures" icon={Dumbbell}
        description="How Generation III really calculates stats, and how to train a Pokémon deliberately. Distilled from the GameFAQs breeding and mechanics guides." />

      <Callout title="Knowledge base">
        These rules were extracted from community guides and checked against the Generation III dataset. Original guides:{' '}
        <ExternalLinkItem href={guideLinks.breeding}>Breeding/Training FAQ</ExternalLinkItem> and{' '}
        <ExternalLinkItem href={guideLinks.mechanics}>Game Mechanics FAQ</ExternalLinkItem>.
      </Callout>

      <div>
        <SectionTitle title="Natures" subtitle="+10% in one stat, −10% in another; five are neutral" icon={Sparkles} />
        <Panel className="overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-emerald-400/[0.06] text-[10px] uppercase tracking-wider text-emerald-100/40">
              <tr><th className="px-4 py-3">Nature</th><th className="px-4 py-3">Boosted</th><th className="px-4 py-3">Lowered</th></tr>
            </thead>
            <tbody className="divide-y divide-emerald-400/10">
              {natures.map(n => (
                <tr key={n.name} className="transition hover:bg-emerald-400/[0.05]">
                  <td className="px-4 py-2 font-bold text-white">{n.name}</td>
                  <td className="px-4 py-2 font-semibold text-emerald-300">{n.plus}</td>
                  <td className="px-4 py-2 font-semibold text-rose-300/80">{n.minus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white"><Dumbbell size={17} className="text-emerald-300" /> Effort Values</div>
          <ul className="space-y-3 text-xs leading-relaxed text-emerald-100/65">
            {evRules.map(r => <li key={r} className="flex gap-2"><span className="text-lime-400">▸</span>{r}</li>)}
          </ul>
        </Panel>
        <Panel className="p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white"><Sparkles size={17} className="text-emerald-300" /> Individual Values</div>
          <ul className="space-y-3 text-xs leading-relaxed text-emerald-100/65">
            {ivRules.map(r => <li key={r} className="flex gap-2"><span className="text-violet-300">▸</span>{r}</li>)}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <SectionTitle title="Vitamins" subtitle="10 EVs each, 10 per stat maximum" icon={FlaskConical} />
          <Panel className="divide-y divide-emerald-400/10">
            {vitamins.map(v => (
              <div key={v.stat} className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="font-semibold text-white">{v.item}</span><Badge color="#34d399">{v.stat} +10 EV</Badge>
              </div>
            ))}
          </Panel>
        </div>
        <div>
          <SectionTitle title="EV-Reducing Berries" subtitle="−10 EVs in the matching stat" icon={Apple} />
          <Panel className="divide-y divide-emerald-400/10">
            {evBerries.map(b => (
              <div key={b.stat} className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="font-semibold text-white">{b.berry}</span><Badge color="#fb7185">{b.stat} −10 EV</Badge>
              </div>
            ))}
          </Panel>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs font-semibold">
        <ExternalLinkItem href={guideLinks.breeding}>Original breeding FAQ <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href={guideLinks.mechanics}>Original mechanics FAQ <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href={guideLinks.cloning}>Cloning guide <ExternalLink size={12} className="inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
