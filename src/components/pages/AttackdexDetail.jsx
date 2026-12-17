import { useMemo } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, Zap, Crosshair, Target, Sparkles, Trophy, ExternalLink, Layers3 } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { Panel, Badge, TypeBadge, PokemonSprite, SectionTitle, PageHeader, ExternalLinkItem, Callout, ScopeBadge } from '../UI'

function StatBox({ icon: Icon, label, value, color = '#34d399' }) {
  return (
    <div className="rounded-xl border border-emerald-400/10 bg-black/20 p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35"><Icon size={12} style={{ color }} /> {label}</div>
      <div className="mt-1 font-display text-lg font-bold text-white">{value}</div>
    </div>
  )
}

export default function AttackdexDetail() {
  const { moves, pokemon, typeColors, machines: machineLabels, allGames } = useGame()
  const { id } = useParams()
  const m = moves.find(x => x.id === Number(id))

  const learners = useMemo(() => {
    if (!m) return { level: [], machine: [] }
    return {
      level: pokemon.filter(p => p.learnset.some(l => l.id === m.id)).map(p => ({ p, level: p.learnset.find(l => l.id === m.id).level })).sort((a, b) => a.level - b.level || a.p.id - b.p.id),
      machine: pokemon.filter(p => p.machines.includes(m.id)).sort((a, b) => a.id - b.id),
    }
  }, [m, pokemon])

  const learnersRS = useMemo(() => {
    if (!m || !allGames.ruby?.pokemon) return { level: [], machine: [] }
    const list = allGames.ruby.pokemon
    return {
      level: list.filter(p => p.learnset.some(l => l.id === m.id)).map(p => ({ p, level: p.learnset.find(l => l.id === m.id).level })).sort((a, b) => a.level - b.level || a.p.id - b.p.id),
      machine: list.filter(p => p.machines.includes(m.id)).sort((a, b) => a.id - b.id),
    }
  }, [m, allGames])

  const learnersFRLG = useMemo(() => {
    if (!m || !allGames.firered?.pokemon) return { level: [], machine: [] }
    const list = allGames.firered.pokemon
    return {
      level: list.filter(p => p.learnset.some(l => l.id === m.id)).map(p => ({ p, level: p.learnset.find(l => l.id === m.id).level })).sort((a, b) => a.level - b.level || a.p.id - b.p.id),
      machine: list.filter(p => p.machines.includes(m.id)).sort((a, b) => a.id - b.id),
    }
  }, [m, allGames])

  if (!m) return <Navigate to="/attackdex" replace />

  return (
    <div className="fade-in space-y-8">
      <Link to="/attackdex" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 hover:text-emerald-200"><ArrowLeft size={14} /> Back to Attackdex</Link>

      <PageHeader eyebrow={`Attackdex · Generation ${['', 'I', 'II', 'III'][m.gen]}`} title={m.name} icon={Zap}
        description={m.shortEffect || m.description}
        right={<div className="hidden sm:block"><TypeBadge type={m.type} /></div>} />

      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatBox icon={Crosshair} label="Power" value={m.power || '—'} color="#f87171" />
        <StatBox icon={Target} label="Accuracy" value={m.accuracy ? `${m.accuracy}%` : '—'} color="#fbbf24" />
        <StatBox icon={Zap} label="PP" value={m.pp} color="#34d399" />
        <StatBox icon={Sparkles} label="Priority" value={m.priority > 0 ? `+${m.priority}` : m.priority} color="#a78bfa" />
        <StatBox icon={Layers3} label="Category" value={m.category} color={typeColors[m.type]} />
        <StatBox icon={Trophy} label="Contest" value={m.contest || '—'} color="#f472b6" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-6">
          <Panel className="p-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge color={typeColors[m.type]}>{m.type}</Badge>
              <Badge color="#34d399">{m.category}</Badge>
              <Badge color="#94a3b8">Move #{String(m.id).padStart(3, '0')}</Badge>
            </div>
            <h2 className="font-display text-base font-bold text-white">Effect</h2>
            <p className="mt-2 text-sm leading-relaxed text-emerald-100/65">{m.effect || m.description}</p>
            {m.effectChance && <p className="mt-2 text-xs font-semibold text-amber-300/80">{m.effectChance}% chance to trigger the additional effect.</p>}
            <div className="mt-4 rounded-xl border border-emerald-400/10 bg-black/20 p-3 text-xs text-emerald-100/55">
              <span className="font-bold text-white">In-game text: </span>{m.description}
            </div>
          </Panel>

          <Panel className="p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-white"><Target size={16} className="text-emerald-300" /> Target & properties</div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Target</div>
                <p className="mt-1 text-sm text-white">{m.target || '—'}</p>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Contest effect</div>
                <p className="mt-1 text-sm text-white">{m.contestEffect || '—'}</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Flags</div>
              <div className="flex flex-wrap gap-2">
                {m.flags.length ? m.flags.map(f => <Badge key={f} color="#a78bfa">{f}</Badge>) : <span className="text-xs text-emerald-100/35">None</span>}
              </div>
            </div>
          </Panel>
        </div>

        <div>
          <SectionTitle title="Learned by Level-Up" subtitle={`${learners.level.length} Pokémon`} icon={Sparkles} right={<ScopeBadge scope="emerald" />} />
          <Panel className="max-h-[420px] overflow-auto">
            {learners.level.length ? (
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-[#0a1f17] text-[10px] uppercase tracking-wider text-emerald-100/40">
                  <tr><th className="px-4 py-2">Pokémon</th><th className="px-2 py-2">Type</th><th className="px-4 py-2 text-right">Level</th></tr>
                </thead>
                <tbody className="divide-y divide-emerald-400/10">
                  {learners.level.map(({ p, level }) => (
                    <tr key={p.id} className="transition hover:bg-emerald-400/[0.06]">
                      <td className="px-4 py-2">
                        <Link to={`/pokedex/${p.id}`} className="flex items-center gap-2 font-semibold text-white hover:text-emerald-200">
                          <PokemonSprite id={p.id} name={p.name} className="h-8 w-8" />
                          <span className="truncate">{p.name}</span>
                        </Link>
                      </td>
                      <td className="px-2 py-2"><div className="flex gap-1">{p.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}</div></td>
                      <td className="px-4 py-2 text-right font-display font-bold text-emerald-300">{level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p className="p-5 text-xs text-emerald-100/35">No Pokémon learns this move by level-up in this version.</p>}
          </Panel>

          {learnersRS.level.length > 0 && (
            <Panel className="mt-4 p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200/70"><Sparkles size={14} /> Level-up — Ruby & Sapphire ({learnersRS.level.length}) <ScopeBadge scope="ruby-sapphire" /></div>
              <div className="flex flex-wrap gap-1.5">
                {learnersRS.level.map(({ p, level }) => (
                  <Link key={p.id} to={`/pokedex/${p.id}`} className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/15 bg-black/20 px-2 py-1 text-[11px] text-emerald-100/70 transition hover:border-emerald-400/40 hover:text-white">
                    {p.name} <span className="text-emerald-300/70">Lv {level}</span>
                  </Link>
                ))}
              </div>
            </Panel>
          )}

          {learnersFRLG.level.length > 0 && (
            <Panel className="mt-4 p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200/70"><Sparkles size={14} /> Level-up — FireRed & LeafGreen ({learnersFRLG.level.length}) <ScopeBadge scope="firered-leafgreen" /></div>
              <div className="flex flex-wrap gap-1.5">
                {learnersFRLG.level.map(({ p, level }) => (
                  <Link key={p.id} to={`/pokedex/${p.id}`} className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/15 bg-black/20 px-2 py-1 text-[11px] text-emerald-100/70 transition hover:border-emerald-400/40 hover:text-white">
                    {p.name} <span className="text-emerald-300/70">Lv {level}</span>
                  </Link>
                ))}
              </div>
            </Panel>
          )}

          {learners.machine.length > 0 && (
            <Panel className="mt-4 p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200/70"><Trophy size={14} /> TM / HM compatibility ({learners.machine.length}) <ScopeBadge scope="emerald" /></div>
              <div className="flex flex-wrap gap-1.5">
                {learners.machine.map(p => (
                  <Link key={p.id} to={`/pokedex/${p.id}`} className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/15 bg-black/20 px-2 py-1 text-[11px] text-emerald-100/70 transition hover:border-emerald-400/40 hover:text-white">
                    <span className="font-display font-bold text-amber-300">{machineLabels[m.id] || 'TM/HM'}</span> {p.name}
                  </Link>
                ))}
              </div>
            </Panel>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs font-semibold">
        <ExternalLinkItem href={`https://www.serebii.net/attackdex/${m.slug}.shtml`}>Serebii Attackdex <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://www.serebii.net/attackdex/">Attackdex index <ExternalLink size={12} className="inline" /></ExternalLinkItem>
      </div>

      <Callout title="Source">
        Move data comes from the Generation III version groups of the veekun/PokéAPI dataset. Effect and flag text are shown for documentation purposes.
      </Callout>
    </div>
  )
}
