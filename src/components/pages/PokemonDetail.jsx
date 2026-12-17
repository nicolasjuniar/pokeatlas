import { useMemo } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, Swords, Shield, Sparkles, Trophy, Egg } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { Panel, Badge, TypeBadge, PokemonSprite, StatBar, SectionTitle, ExternalLinkItem, Callout, ScopeBadge, AvailabilityBadge } from '../UI'
import { availabilityFor } from '../../lib/availability'

const pad = n => String(n).padStart(3, '0')

function MoveListPanel({ title, subtitle, rows, icon: Icon, typeColors, numberColumn = 'Source', scope }) {
  return (
    <div className="mt-5">
      <SectionTitle title={title} subtitle={subtitle} icon={Icon} right={scope ? <ScopeBadge scope={scope} /> : null} />
      <Panel>
        {rows.length ? (
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0a1f17] text-[10px] uppercase tracking-wider text-emerald-100/40">
              <tr>
                <th className="w-16 px-4 py-2.5">{numberColumn}</th><th className="px-2 py-2.5">Move</th>
                <th className="px-2 py-2.5">Type</th><th className="px-2 py-2.5">Cat.</th>
                <th className="px-2 py-2.5 text-right">Pwr</th><th className="px-2 py-2.5 text-right">Acc</th><th className="px-4 py-2.5 text-right">PP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-400/10">
              {rows.map(({ source, m }) => (
                <tr key={`${source}-${m.id}`} className="transition hover:bg-emerald-400/[0.06]">
                  <td className="px-4 py-2 font-display font-bold text-emerald-300/70">{source}</td>
                  <td className="px-2 py-2 font-semibold text-white"><Link to={`/attackdex/${m.id}`} className="transition hover:text-emerald-200 hover:underline">{m.name}</Link></td>
                  <td className="px-2 py-2"><span className="rounded px-1.5 py-0.5 text-[9px] font-bold uppercase text-black/80" style={{ background: typeColors[m.type] }}>{m.type}</span></td>
                  <td className="px-2 py-2 text-emerald-100/45">{m.category}</td>
                  <td className="px-2 py-2 text-right font-bold text-emerald-100/70">{m.power || '—'}</td>
                  <td className="px-2 py-2 text-right text-emerald-100/55">{m.accuracy ? `${m.accuracy}%` : '—'}</td>
                  <td className="px-4 py-2 text-right text-emerald-100/55">{m.pp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="p-5 text-xs text-emerald-100/35">No moves in this category.</p>}
      </Panel>
    </div>
  )
}

export default function PokemonDetail() {
  const { pokemon, moves, typeChart, typeColors, baseUrl, machines: machineLabels, gameId, allGames, hoennDex } = useGame()
  const { id } = useParams()
  const p = pokemon.find(x => x.id === Number(id))
  const rsP = allGames.ruby?.pokemon?.find(x => x.id === Number(id))
  const frP = allGames.firered?.pokemon?.find(x => x.id === Number(id))
  const moveById = useMemo(() => Object.fromEntries(moves.map(m => [m.id, m])), [moves])
  const chain = useMemo(() => p ? pokemon.filter(x => x.chain === p.chain) : [], [p, pokemon])

  const effectiveness = useMemo(() => {
    if (!p) return []
    return Object.keys(typeChart).map(attack => ({
      attack,
      mult: p.types.reduce((acc, t) => acc * (typeChart[attack]?.[t] ?? 1), 1),
    })).filter(x => x.mult !== 1).sort((a, b) => b.mult - a.mult)
  }, [p, typeChart])

  if (!p) return <Navigate to="/pokedex" replace />

  const gender = p.genderRate === -1 ? 'Genderless'
    : p.genderRate === 0 ? '100% ♂' : p.genderRate === 12 ? '100% ♀'
      : `${Math.round((12 - p.genderRate) / 12 * 100)}% ♂ / ${Math.round(p.genderRate / 12 * 100)}% ♀`

  return (
    <div className="fade-in space-y-8">
      <Link to="/pokedex" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 hover:text-emerald-200"><ArrowLeft size={14} /> Back to Pokédex</Link>

      {/* HERO */}
      <Panel className="relative overflow-hidden">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full blur-3xl" style={{ background: `${typeColors[p.types[0]]}33` }} />
        <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(circle at 80% 20%, ${typeColors[p.types[0]]}22, transparent 60%)` }} />
        <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[300px_1fr]">
          <div className="flex flex-col items-center justify-center">
            <div className="relative h-56 w-56">
              <div className="absolute inset-6 rounded-full border border-dashed border-emerald-400/25" />
              <PokemonSprite id={p.id} name={p.name} official baseUrl={baseUrl} className="h-full w-full object-contain drop-shadow-[0_18px_26px_rgba(0,0,0,.6)]" />
            </div>
            <div className="mt-2 flex gap-1.5">{p.types.map(t => <TypeBadge key={t} type={t} />)}</div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold tracking-widest text-emerald-300/70">NO. {pad(p.id)}</span>
              {p.legendary && <Badge color="#fbbf24">✦ Legendary</Badge>}
              {p.mythical && <Badge color="#c084fc">✦ Mythical</Badge>}
              <Badge color="#34d399">Gen {p.gen}</Badge>
              <AvailabilityBadge status={availabilityFor(p, gameId, allGames, hoennDex)} compact />
            </div>
            <h1 className="font-display mt-2 text-4xl font-black text-white sm:text-5xl">{p.name}</h1>
            <p className="mt-1 text-sm text-emerald-100/50">{p.genus} · {p.height} m · {p.weight} kg</p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200/70"><Swords size={14} /> Base stats</div>
                <div className="space-y-2.5">
                  <StatBar label="HP" value={p.stats.hp} color={typeColors[p.types[0]]} />
                  <StatBar label="Atk" value={p.stats.atk} color="#f87171" />
                  <StatBar label="Def" value={p.stats.def} color="#60a5fa" />
                  <StatBar label="Sp.Atk" value={p.stats.spa} color="#c084fc" />
                  <StatBar label="Sp.Def" value={p.stats.spd} color="#fbbf24" />
                  <StatBar label="Speed" value={p.stats.spe} color="#4ade80" />
                  <div className="flex items-center justify-between border-t border-emerald-400/10 pt-2 text-xs">
                    <span className="font-bold text-emerald-100/50">Total (BST)</span>
                    <span className="font-display text-lg font-extrabold text-white">{p.bst}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-200/70">Basic info</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-emerald-400/10 bg-black/20 p-3"><div className="text-emerald-100/35">Catch rate</div><div className="font-bold text-white">{p.captureRate}</div></div>
                  <div className="rounded-lg border border-emerald-400/10 bg-black/20 p-3"><div className="text-emerald-100/35">Egg steps</div><div className="font-bold text-white">{p.hatch}</div></div>
                  <div className="rounded-lg border border-emerald-400/10 bg-black/20 p-3 col-span-2"><div className="text-emerald-100/35">Gender</div><div className="font-bold text-white">{gender}</div></div>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-200/70">Egg Groups</div>
                <div className="flex flex-wrap gap-2">
                  {p.eggGroups?.length ? p.eggGroups.map(g => <Badge key={g} color="#a78bfa">{g}</Badge>) : <span className="text-xs text-emerald-100/35">Undiscovered / none</span>}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-200/70">Abilities (Gen III)</div>
                <div className="flex flex-wrap gap-2">
                  {p.abilities.length ? p.abilities.map(a => (
                    <Link key={a} to={`/abilities?q=${encodeURIComponent(a)}`} className="rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-400/20">{a}</Link>
                  )) : <span className="text-xs text-emerald-100/35">—</span>}
                </div>
                <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-semibold">
                  <ExternalLinkItem href={`https://www.serebii.net/pokedex-rs/${pad(p.id)}.shtml`}>Serebii</ExternalLinkItem>
                  <ExternalLinkItem href={`https://bulbapedia.bulbagarden.net/wiki/${p.name.replace(/ /g, '_')}_(Pok%C3%A9mon)`}>Bulbapedia</ExternalLinkItem>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel className="p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-200/70">Availability by game</div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(allGames).map(([gid, g]) => (
            <div key={gid} className="rounded-xl border border-emerald-400/10 bg-black/20 p-3">
              <div className="text-[11px] font-bold text-white">{g.gameInfo.title.replace('Pokémon ', '').replace(' Version', '')}</div>
              <div className="mt-1"><AvailabilityBadge status={availabilityFor(p, gid, allGames, hoennDex)} compact /></div>
            </div>
          ))}
        </div>
      </Panel>

      {/* EVOLUTION */}
      {chain.length > 1 && (
        <div>
          <SectionTitle title="Evolution Chain" subtitle={`Evolution chain #${p.chain}`} icon={Sparkles} />
          <Panel className="flex flex-wrap items-center justify-center gap-3 p-6">
            {chain.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3">
                <Link to={`/pokedex/${c.id}`} className={`flex w-28 flex-col items-center rounded-xl border p-3 transition ${c.id === p.id ? 'border-emerald-400/50 bg-emerald-400/10' : 'border-emerald-400/10 bg-black/20 hover:border-emerald-400/30'}`}>
                  <PokemonSprite id={c.id} name={c.name} baseUrl={baseUrl} className="h-16 w-16" />
                  <span className="mt-1 text-[11px] font-bold text-white">#{pad(c.id)}</span>
                  <span className="truncate text-[11px] text-emerald-100/60">{c.name}</span>
                </Link>
                {i < chain.length - 1 && (
                  <div className="text-center">
                    <div className="text-lg text-emerald-300">→</div>
                    <div className="text-[9px] font-semibold text-emerald-100/40">{chain[i + 1].evolutionMethod || 'Evolution'}</div>
                  </div>
                )}
              </div>
            ))}
          </Panel>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        {/* LEARNSET */}
        <div>
          <SectionTitle title="Learnset" subtitle="Click any move to open its Attackdex entry" icon={Swords}
            right={<div className="flex items-center gap-3"><ScopeBadge scope="emerald" /><Link to="/attackdex" className="text-[11px] font-bold text-emerald-300 hover:text-emerald-200">Attackdex →</Link></div>} />
          <Panel>
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0a1f17] text-[10px] uppercase tracking-wider text-emerald-100/40">
                <tr><th className="w-14 px-4 py-3">Lv</th><th className="px-2 py-3">Move</th><th className="px-2 py-3">Type</th><th className="px-2 py-3">Cat.</th><th className="px-4 py-3 text-right">Pwr</th></tr>
              </thead>
              <tbody className="divide-y divide-emerald-400/10">
                {p.learnset.map((l, i) => {
                  const m = moveById[l.id]
                  if (!m) return null
                  return (
                    <tr key={`${l.id}-${i}`} className="transition hover:bg-emerald-400/[0.06]">
                      <td className="px-4 py-2 font-display font-bold text-emerald-300">{l.level}</td>
                      <td className="px-2 py-2 font-semibold text-white"><Link to={`/attackdex/${m.id}`} className="transition hover:text-emerald-200 hover:underline">{m.name}</Link></td>
                      <td className="px-2 py-2"><span className="rounded px-1.5 py-0.5 text-[9px] font-bold uppercase text-black/80" style={{ background: typeColors[m.type] }}>{m.type}</span></td>
                      <td className="px-2 py-2 text-emerald-100/45">{m.category}</td>
                      <td className="px-4 py-2 text-right font-bold text-emerald-100/70">{m.power || '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </Panel>

          {rsP && (
            <MoveListPanel title="Level-Up — Ruby & Sapphire" subtitle="Version group 5 learnset" icon={Swords} typeColors={typeColors}
              numberColumn="Lv" scope="ruby-sapphire"
              rows={rsP.learnset.map(l => ({ source: String(l.level), m: moveById[l.id] })).filter(x => x.m)} />
          )}

          <MoveListPanel title="TM / HM Compatibility" subtitle="Machine numbers match the in-game items" icon={Trophy} typeColors={typeColors} numberColumn="Machine" scope="emerald"
            rows={p.machines.map(mid => ({ source: machineLabels[mid] || 'TM/HM', m: moveById[mid] })).filter(x => x.m)} />

          <MoveListPanel title="Egg Moves" subtitle="Inherited from the father via breeding" icon={Egg} typeColors={typeColors} scope="emerald"
            rows={(p.eggMoves || []).map(mid => ({ source: 'Egg', m: moveById[mid] })).filter(x => x.m)} />

          {rsP && (
            <>
              <MoveListPanel title="TM / HM — Ruby & Sapphire" subtitle="Version group 5 machines" icon={Trophy} typeColors={typeColors}
                numberColumn="Machine" scope="ruby-sapphire"
                rows={rsP.machines.map(mid => ({ source: machineLabels[mid] || 'TM/HM', m: moveById[mid] })).filter(x => x.m)} />
              <MoveListPanel title="Egg Moves — Ruby & Sapphire" subtitle="Inherited via breeding" icon={Egg} typeColors={typeColors} scope="ruby-sapphire"
                rows={(rsP.eggMoves || []).map(mid => ({ source: 'Egg', m: moveById[mid] })).filter(x => x.m)} />
            </>
          )}

          {frP && (
            <>
              <MoveListPanel title="Level-Up — FireRed & LeafGreen" subtitle="Version group 7 learnset" icon={Swords} typeColors={typeColors}
                numberColumn="Lv" scope="firered-leafgreen"
                rows={frP.learnset.map(l => ({ source: String(l.level), m: moveById[l.id] })).filter(x => x.m)} />
              <MoveListPanel title="TM / HM — FireRed & LeafGreen" subtitle="Version group 7 machines" icon={Trophy} typeColors={typeColors}
                numberColumn="Machine" scope="firered-leafgreen"
                rows={frP.machines.map(mid => ({ source: machineLabels[mid] || 'TM/HM', m: moveById[mid] })).filter(x => x.m)} />
              <MoveListPanel title="Egg Moves — FireRed & LeafGreen" subtitle="Inherited via breeding" icon={Egg} typeColors={typeColors} scope="firered-leafgreen"
                rows={(frP.eggMoves || []).map(mid => ({ source: 'Egg', m: moveById[mid] })).filter(x => x.m)} />
            </>
          )}
        </div>

        {/* DEFENSIVE CHART */}
        <div>
          <SectionTitle title="Weaknesses & Resistances" subtitle="Damage multipliers when defending" icon={Shield} />
          <Panel className="p-5">
            {[
              { label: 'Super effective (2×+)', list: effectiveness.filter(e => e.mult > 1), color: '#f87171' },
              { label: 'Resistant (½×)', list: effectiveness.filter(e => e.mult < 1), color: '#4ade80' },
              { label: 'Immune (0×)', list: effectiveness.filter(e => e.mult === 0), color: '#94a3b8' },
            ].map(group => (
              <div key={group.label} className="mb-4 last:mb-0">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider" style={{ color: group.color }}>{group.label}</div>
                <div className="flex flex-wrap gap-2">
                  {group.list.length ? group.list.map(e => (
                    <span key={e.attack} className="rounded-md border px-2 py-1 text-[10px] font-bold text-white" style={{ borderColor: `${typeColors[e.attack]}66`, background: `${typeColors[e.attack]}22` }}>
                      {e.attack} <span style={{ color: group.color }}>{e.mult}×</span>
                    </span>
                  )) : <span className="text-xs text-emerald-100/30">None</span>}
                </div>
              </div>
            ))}
            <Callout title="Generation III rules" tone="amber">
              There is no Fairy type. Ghost is super effective against Psychic, and Dark and Steel interactions differ from modern generations.
            </Callout>
          </Panel>
        </div>
      </div>
    </div>
  )
}
