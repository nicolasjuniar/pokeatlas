import { Swords, Trophy, Award, Coins, ExternalLink, Sparkles } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SectionTitle, Badge, ExternalLinkItem, Callout, ScopeBadge } from '../UI'

export default function Frontier() {
  const { allGames } = useGame()
  const frontier = allGames.emerald.frontier
  const rsFrontier = allGames.ruby.frontier
  const frontierNote = ''
  return (
    <div className="fade-in">
      <PageHeader eyebrow="The Hoenn Region" title="Battle Frontier" icon={Swords}
        description="Seven post-game facilities with Frontier Brains and Symbols in Emerald. Ruby and Sapphire only have the Battle Tower — both are documented below."
        right={<div className="hidden shrink-0 sm:block"><ScopeBadge scope="emerald" /></div>} />

      <Callout title="How to enter" tone="emerald">
        {frontierNote
          ? 'After the credits, Norman gives you the S.S. Ticket for the Battle Tower. Only Lv.50 and Lv.100 modes exist here.'
          : 'Scott opens the Battle Frontier island after you defeat the Elite Four and watch the credits. Every win earns BP, which can be exchanged at the Battle Frontier Store.'}
      </Callout>

      {frontierNote && <div className="mt-4"><Callout title="Version note" tone="amber">{frontierNote}</Callout></div>}

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Swords, label: 'Facilities', value: String(frontier.length), desc: frontier.map(f => f.name.replace('Battle ', '')).join(', '), color: '#34d399' },
          { icon: Trophy, label: 'Frontier Brains', value: String(frontier.filter(f => f.brain !== 'None').length), desc: frontier.some(f => f.brain !== 'None') ? 'Two teams for Silver & Gold Symbols' : 'Introduced in Pokémon Emerald', color: '#fbbf24' },
          { icon: Award, label: 'Symbols', value: String(frontier.some(f => f.brain !== 'None') ? frontier.length * 2 : 0), desc: frontier.some(f => f.brain !== 'None') ? 'Silver + Gold for every facility' : 'No Symbols in this version', color: '#c084fc' },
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
                {f.brain !== 'None' ? (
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
                ) : (
                  <div className="rounded-xl border border-emerald-400/10 bg-black/20 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-100/40">Rules</div>
                    <p className="mt-1 text-xs text-white">{f.silver}</p>
                    <p className="mt-1 text-xs text-amber-200/70">{f.gold}</p>
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-emerald-100/40">Banned Pokémon</div>
                    <div className="mt-1 flex flex-wrap gap-1">{f.banned.map(t => <span key={t} className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-emerald-100/60">{t}</span>)}</div>
                  </div>
                )}
                <ExternalLinkItem href={f.url} className="text-[11px]">Facility details at Serebii <ExternalLink size={12} className="inline" /></ExternalLinkItem>
              </div>
            </Panel>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {!frontierNote && <Panel className="p-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Coins size={17} className="text-amber-300" /> Battle Point (BP)</div>
          <p className="text-xs leading-relaxed text-emerald-100/60">
            Every facility win earns BP; longer streaks pay more. Trade BP at the Battle Frontier Store for rare items such as Choice Band (48 BP), Focus Band, Scope Lens, and evolution items.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Choice Band · 48 BP', 'Choice Specs · 48 BP', 'Quick Claw · 20 BP', 'Sitrus Berry · 12 BP'].map(x => <Badge key={x} color="#fbbf24">{x}</Badge>)}
          </div>
        </Panel>}
        <Panel className="p-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Sparkles size={17} className="text-emerald-300" /> General tips</div>
          <ul className="space-y-2 text-xs leading-relaxed text-emerald-100/60">
            <li>▸ Bring a team with broad type coverage plus one status absorber.</li>
            <li>▸ {frontierNote ? 'Choose Lv.50 or Lv.100 carefully — your Pokémon are not auto-levelled.' : 'Level 50 is more stable: opponent stats are scaled and EVs matter less.'}</li>
            <li>▸ {frontierNote ? 'You face rounds of seven trainers before a break.' : 'Battle Factory and Battle Pike lean on luck — save before each run.'}</li>
            <li>▸ {frontierNote ? 'Ten legendary Pokémon are banned from the Battle Tower.' : 'Gold Symbols need much longer streaks; stock up on restoration items.'}</li>
          </ul>
        </Panel>
      </div>

      <div className="mt-10">
        <SectionTitle title="Ruby & Sapphire: Battle Tower" subtitle="No Frontier Brains or Symbols in these versions" icon={Swords}
          right={<ScopeBadge scope="ruby-sapphire" />} />
        <Panel className="p-6">
          <p className="text-sm leading-relaxed text-emerald-100/65">{rsFrontier[0].mechanic}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge color="#34d399">{rsFrontier[0].silver}</Badge>
            <Badge color="#fbbf24">{rsFrontier[0].gold}</Badge>
          </div>
          <div className="mt-4 text-[10px] font-bold uppercase tracking-wider text-emerald-100/40">Banned Pokémon</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {rsFrontier[0].banned.map(p => <Badge key={p} color="#94a3b8">{p}</Badge>)}
          </div>
        </Panel>
      </div>

      <div className="mt-10">
        <SectionTitle title="FireRed & LeafGreen" subtitle="No Battle Frontier in these versions" icon={Swords}
          right={<ScopeBadge scope="firered-leafgreen" />} />
        <Panel className="p-6 text-xs leading-relaxed text-emerald-100/60">
          {allGames.firered?.frontierNote}
          {' '}Instead, the post-game focuses on the Sevii Islands, the Ruby/Sapphire mission, Cerulean Cave and Elite Four rematches.
        </Panel>
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold">
        <ExternalLinkItem href={frontier[0].url}>Serebii: Emerald Battle Frontier <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href={rsFrontier[0].url}>Serebii: Ruby & Sapphire Battle Tower <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://serebii.net/emerald/frontierleader.shtml">Serebii: Frontier Brains Trust <ExternalLink size={12} className="inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
