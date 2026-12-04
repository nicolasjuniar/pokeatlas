import { Swords, Trophy, Award, Coins, ExternalLink, Sparkles } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SectionTitle, Badge, ExternalLinkItem, Callout } from '../UI'

export default function Frontier() {
  const { frontier } = useGame()
  return (
    <div className="fade-in">
      <PageHeader eyebrow="The Hoenn Region" title="Battle Frontier" icon={Swords}
        description="Seven post-game facilities, seven Frontier Brains, and Gold/Silver Symbols. Facility details, streaks, and Brain teams come from Serebii.net." />

      <Callout title="How to enter" tone="emerald">
        Scott opens the Battle Frontier island after you defeat the Elite Four and watch the credits. Every win earns BP, which can be exchanged at the Battle Frontier Store.
      </Callout>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Swords, label: 'Facilities', value: '7', desc: 'Tower, Dome, Palace, Arena, Factory, Pike, Pyramid', color: '#34d399' },
          { icon: Trophy, label: 'Frontier Brains', value: '7', desc: 'Two teams for Silver & Gold Symbols', color: '#fbbf24' },
          { icon: Award, label: 'Symbols', value: '14', desc: 'Silver + Gold for every facility', color: '#c084fc' },
        ].map(s => (
          <Panel key={s.label} className="p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${s.color}22`, color: s.color }}><s.icon size={18} /></div>
            <div className="mt-3 font-display text-2xl font-extrabold text-white">{s.value}</div>
            <div className="text-xs font-bold text-emerald-100/70">{s.label}</div>
            <div className="mt-1 text-[11px] text-emerald-100/40">{s.desc}</div>
          </Panel>
        ))}
      </div>

      <div className="mt-10">
        <SectionTitle title="Seven Facilities" subtitle="Open the Serebii links for full mechanics" icon={Swords} />
        <div className="grid gap-5 lg:grid-cols-2">
          {frontier.map(f => (
            <Panel key={f.id} className="overflow-hidden">
              <div className="flex items-start gap-3 border-b border-emerald-400/10 p-5" style={{ background: `${f.color}0d` }}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-extrabold text-white" style={{ background: `${f.color}33`, border: `1px solid ${f.color}66` }}>⚔</div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold text-white">{f.name}</h3>
                  <div className="mt-0.5 text-xs font-semibold" style={{ color: f.color }}>{f.brain}</div>
                </div>
                <Badge color={f.color}>{f.symbol}</Badge>
              </div>
              <div className="space-y-4 p-5">
                <p className="text-xs leading-relaxed text-emerald-100/60">{f.mechanic}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-400/10 bg-black/20 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300/60">Silver Symbol</div>
                    <div className="mt-1 text-xs font-bold text-white">{f.silver}</div>
                    <div className="mt-2 flex flex-wrap gap-1">{f.teamSilver.map(t => <span key={t} className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-emerald-100/60">{t}</span>)}</div>
                  </div>
                  <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300/70">Gold Symbol</div>
                    <div className="mt-1 text-xs font-bold text-white">{f.gold}</div>
                    <div className="mt-2 flex flex-wrap gap-1">{f.teamGold.map(t => <span key={t} className="rounded bg-amber-400/10 px-1.5 py-0.5 text-[10px] text-amber-100/70">{t}</span>)}</div>
                  </div>
                </div>
                <ExternalLinkItem href={f.url} className="text-[11px]">Facility details at Serebii <ExternalLink size={12} className="inline" /></ExternalLinkItem>
              </div>
            </Panel>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Coins size={17} className="text-amber-300" /> Battle Point (BP)</div>
          <p className="text-xs leading-relaxed text-emerald-100/60">
            Every facility win earns BP; longer streaks pay more. Trade BP at the Battle Frontier Store for rare items such as Choice Band (48 BP), Focus Band, Scope Lens, and evolution items.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Choice Band · 48 BP', 'Choice Specs · 48 BP', 'Quick Claw · 20 BP', 'Sitrus Berry · 12 BP'].map(x => <Badge key={x} color="#fbbf24">{x}</Badge>)}
          </div>
        </Panel>
        <Panel className="p-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Sparkles size={17} className="text-emerald-300" /> General tips</div>
          <ul className="space-y-2 text-xs leading-relaxed text-emerald-100/60">
            <li>▸ Bring a team with broad type coverage plus one status absorber.</li>
            <li>▸ Level 50 is more stable: opponent stats are scaled and EVs matter less.</li>
            <li>▸ Battle Factory and Battle Pike lean on luck — save before each run.</li>
            <li>▸ Gold Symbols need much longer streaks; stock up on restoration items.</li>
          </ul>
        </Panel>
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold">
        <ExternalLinkItem href="https://serebii.net/emerald/frontier.shtml">Serebii: Battle Frontier <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://serebii.net/emerald/frontierleader.shtml">Serebii: Frontier Brains Trust <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/45481">GameFAQs: Battle Frontier Guide <ExternalLink size={12} className="inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
