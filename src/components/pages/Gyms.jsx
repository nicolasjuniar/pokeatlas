import { useState } from 'react'
import { Trophy, Swords, Lightbulb, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, Badge, TypeBadge, ExternalLinkItem, ScopeBadge, SectionTitle } from '../UI'

function TeamTable({ team }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] text-left text-xs">
        <thead className="bg-black/25 text-[10px] uppercase tracking-wider text-emerald-100/35">
          <tr><th className="px-3 py-2">Pokémon</th><th className="px-2 py-2">Lv</th><th className="px-2 py-2">Move</th><th className="px-3 py-2">Item</th></tr>
        </thead>
        <tbody className="divide-y divide-emerald-400/10">
          {team.map((p, i) => (
            <tr key={i} className="hover:bg-emerald-400/[0.05]">
              <td className="px-3 py-2 font-bold text-white">{p.name}</td>
              <td className="px-2 py-2 font-display font-bold text-emerald-300">{p.level}</td>
              <td className="px-2 py-2 text-emerald-100/55">{p.moves.join(' · ')}</td>
              <td className="px-3 py-2 text-emerald-100/45">{p.item}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Gyms() {
  const { gymLeaders, eliteFour, typeColors, allGames } = useGame()
  const [tab, setTab] = useState('Gym Leaders')
  return (
    <div className="fade-in">
      <PageHeader eyebrow="The Hoenn Region" title="Gym Leaders & Elite Four" icon={Trophy}
        description="Version-specific rosters, movesets and held items from Serebii's Hoenn pages. Exclusive differences are labeled below."
        right={<div className="hidden shrink-0 sm:block"><ScopeBadge scope="emerald" /></div>} />

      <div className="mb-6 flex gap-2">
        {['Gym Leaders', 'Elite Four'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${tab === t ? 'border-emerald-400/50 bg-emerald-500/20 text-white' : 'border-emerald-400/15 bg-white/[0.03] text-emerald-100/45 hover:text-white'}`}>
            {t} <span className="ml-1 text-[11px] opacity-60">{t === 'Gym Leaders' ? '8' : '5'}</span>
          </button>
        ))}
      </div>

      {tab === 'Gym Leaders' ? (
        <div className="space-y-5">
          {gymLeaders.map(g => (
            <Panel key={g.name} className="overflow-hidden">
              <div className="flex flex-wrap items-center gap-3 border-b border-emerald-400/10 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border font-display text-lg font-extrabold text-white" style={{ borderColor: `${g.color}66`, background: `${g.color}22` }}>{g.no}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold text-white">{g.name}</h2>
                    <TypeBadge type={g.type} size="sm" />
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-100/40">{g.city} · {g.badge} · {g.tm}</div>
                </div>
                <Badge color="#fbbf24">Gym #{g.no}</Badge>
              </div>
              <div className="grid gap-4 p-5 lg:grid-cols-[1fr_1.3fr]">
                <div className="space-y-3">
                  <div className="rounded-xl border border-emerald-400/10 bg-black/20 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Puzzle gym</div>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-100/60">{g.method}</p>
                  </div>
                  <div className="flex gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.05] p-3">
                    <Lightbulb size={15} className="mt-0.5 shrink-0 text-lime-300" />
                    <p className="text-xs leading-relaxed text-emerald-100/65">{g.hint}</p>
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-400/10"><TeamTable team={g.team} /></div>
              </div>
            </Panel>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {eliteFour.map(e => (
            <Panel key={e.name} className="overflow-hidden">
              <div className="flex items-center gap-3 border-b border-emerald-400/10 p-5" style={{ background: `${typeColors[e.type]}12` }}>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${typeColors[e.type]}30`, color: '#fff' }}><Swords size={20} /></div>
                <div><h2 className="font-display text-lg font-bold text-white">{e.name}</h2><div className="text-[11px] text-emerald-100/45">{e.epithet}</div></div>
                <TypeBadge type={e.type} className="ml-auto" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35"><Lightbulb size={12} className="text-lime-300" /> Strategy</div>
                <p className="mt-2 text-xs leading-relaxed text-emerald-100/60">{e.tip}</p>
                <div className="mt-4 grid grid-cols-2 gap-1.5">
                  {e.team.map(t => <div key={t} className="rounded-lg border border-emerald-400/10 bg-black/20 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-100/70">{t}</div>)}
                </div>
              </div>
            </Panel>
          ))}
        </div>
      )}

      <div className="mt-10">
        <SectionTitle title="Ruby & Sapphire rosters" subtitle="The paired versions use different teams and a different Champion" icon={Trophy}
          right={<ScopeBadge scope="ruby-sapphire" />} />
        <Panel className="overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-emerald-400/[0.06] text-[10px] uppercase tracking-wider text-emerald-100/40">
              <tr><th className="px-4 py-3">Gym</th><th className="px-4 py-3">Leader</th><th className="px-4 py-3">Team levels</th></tr>
            </thead>
            <tbody className="divide-y divide-emerald-400/10">
              {allGames.ruby.gymLeaders.map(g => (
                <tr key={g.no} className="hover:bg-emerald-400/[0.05]">
                  <td className="px-4 py-2 text-emerald-100/50">#{g.no}</td>
                  <td className="px-4 py-2 font-semibold text-white">{g.name} <span className="text-emerald-100/40">· {g.city}</span></td>
                  <td className="px-4 py-2 text-emerald-100/60">{g.team.map(p => `Lv ${p.level}`).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="border-t border-emerald-400/10 px-4 py-3 text-xs text-emerald-100/60">
            Champion: <strong className="text-white">Steven</strong> (Steel) — Robo, Claydol, Aggron, Cradily, Armaldo, Metagross.
          </div>
        </Panel>
      </div>

      <div className="mt-10">
        <SectionTitle title="FireRed & LeafGreen — Kanto Gyms" subtitle="The classic eight Gym Leaders, remade with Generation III teams" icon={Trophy}
          right={<ScopeBadge scope="firered-leafgreen" />} />
        <Panel className="overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-emerald-400/[0.06] text-[10px] uppercase tracking-wider text-emerald-100/40">
              <tr><th className="px-4 py-3">Gym</th><th className="px-4 py-3">Leader</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Team levels</th></tr>
            </thead>
            <tbody className="divide-y divide-emerald-400/10">
              {allGames.firered?.gymLeaders.map(g => (
                <tr key={g.no} className="hover:bg-emerald-400/[0.05]">
                  <td className="px-4 py-2 text-emerald-100/50">#{g.no}</td>
                  <td className="px-4 py-2 font-semibold text-white">{g.name} <span className="text-emerald-100/40">· {g.city}</span></td>
                  <td className="px-4 py-2"><TypeBadge type={g.type} size="sm" /></td>
                  <td className="px-4 py-2 text-emerald-100/60">{g.team.map(p => `Lv ${p.level}`).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="border-t border-emerald-400/10 px-4 py-3 text-xs text-emerald-100/60">
            Champion: <strong className="text-white">Green / Blue</strong> — your rival, with one of three starter-based teams.
          </div>
        </Panel>
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold">
        <ExternalLinkItem href="https://serebii.net/emerald/gym.shtml">Serebii: Emerald Gyms <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://www.serebii.net/rubysapphire/gyms.shtml">Serebii: Ruby & Sapphire Gyms <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/39455">GameFAQs: Gym Leader Guide <ExternalLink size={12} className="inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
