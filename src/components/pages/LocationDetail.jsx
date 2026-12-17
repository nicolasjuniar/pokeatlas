import { useMemo } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Bug, Package, Users, Swords, Shield } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, Badge, TypeBadge, LocationMap, ScopeBadge } from '../UI'

export default function LocationDetail() {
  const { slug } = useParams()
  const { pokearth, pokearthKanto, pokemon } = useGame()
  const loc = [...pokearth, ...pokearthKanto.map(l => ({ ...l, slug: `kanto-${l.slug}` }))].find(l => l.slug === slug)
  const nameToId = useMemo(() => Object.fromEntries(pokemon.map(p => [p.name.toLowerCase(), p.id])), [pokemon])

  if (!loc) return <Navigate to="/locations" replace />

  const sig = (list) => JSON.stringify(list.map(e => [e.method, e.pokemon.map(p => [p.name, p.rate, p.level])]))
  const ruby = loc.encounters.filter(e => e.game === 'ruby')
  const sapphire = loc.encounters.filter(e => e.game === 'sapphire')
  const emerald = loc.encounters.filter(e => e.game === 'emerald')
  const groups = []
  if (emerald.length) groups.push({ scope: 'emerald', encounters: emerald })
  if (ruby.length || sapphire.length) {
    if (sig(ruby) === sig(sapphire)) groups.push({ scope: 'ruby-sapphire', encounters: ruby })
    else {
      if (ruby.length) groups.push({ scope: 'ruby', encounters: ruby })
      if (sapphire.length) groups.push({ scope: 'sapphire', encounters: sapphire })
    }
  }
  const firered = loc.encounters.filter(e => e.game === 'firered')
  const leafgreen = loc.encounters.filter(e => e.game === 'leafgreen')
  if (firered.length || leafgreen.length) {
    if (sig(firered) === sig(leafgreen)) groups.push({ scope: 'firered-leafgreen', encounters: firered })
    else {
      if (firered.length) groups.push({ scope: 'firered', encounters: firered })
      if (leafgreen.length) groups.push({ scope: 'leafgreen', encounters: leafgreen })
    }
  }
  const trainers = loc.trainerDetails || []

  return (
    <div className="fade-in space-y-7">
      <Link to="/locations" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 hover:text-emerald-200"><ArrowLeft size={14} /> All locations</Link>

      <PageHeader eyebrow="Pokéarth · Hoenn" title={loc.name} icon={MapPin}
        description={loc.description} />

      {Object.keys(loc.exits).length > 0 && (
        <Panel className="flex flex-wrap gap-2 p-4">
          {Object.entries(loc.exits).map(([k, v]) => (
            <Badge key={k} color="#a78bfa" className="normal-case">{k}: {v}</Badge>
          ))}
        </Panel>
      )}

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div>
          <Panel className="overflow-hidden p-3">
            <LocationMap src={loc.mapImage} alt={`${loc.name} map`} className="w-full rounded-xl" />
          </Panel>
          <p className="mt-2 text-[10px] text-emerald-100/35">Source: Serebii Pokéarth (Gen III)</p>
        </div>

        <div className="space-y-7">
          {/* WILD POKEMON */}
          <div>
            <SectionTitle title="Wild Pokémon" subtitle="Encounters grouped by version" icon={Bug} />
            {groups.length ? (
              <div className="space-y-5">
                {groups.map(group => {
                  const methods = [...new Set(group.encounters.map(e => e.method))]
                  return (
                    <div key={group.scope}>
                      <div className="mb-2"><ScopeBadge scope={group.scope} /></div>
                      <div className="space-y-3">
                        {methods.map(method => (
                          <Panel key={method} className="overflow-hidden">
                            <div className="border-b border-emerald-400/10 bg-emerald-400/[0.05] px-4 py-2.5 text-xs font-bold text-emerald-200">{method}</div>
                            <div className="divide-y divide-emerald-400/10">
                              {group.encounters.filter(e => e.method === method).flatMap((e, ei) => e.pokemon.map((p, i) => {
                                const id = nameToId[p.name.toLowerCase()]
                                const mon = id ? pokemon.find(m => m.id === id) : null
                                return (
                                  <div key={`${ei}-${i}`} className="flex items-center gap-3 px-4 py-2.5 text-xs">
                                    {id ? (
                                      <Link to={`/pokedex/${id}`} className="w-36 shrink-0 font-semibold text-white hover:text-emerald-200">{p.name}</Link>
                                    ) : <span className="w-36 shrink-0 font-semibold text-white">{p.name}</span>}
                                    <span className="hidden w-24 shrink-0 gap-1 sm:flex">{mon?.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}</span>
                                    <span className="ml-auto font-bold text-emerald-300">{p.rate}</span>
                                    <span className="w-16 shrink-0 text-right text-emerald-100/50">{p.level}</span>
                                  </div>
                                )
                              }))}
                            </div>
                          </Panel>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : <Panel className="p-5 text-xs text-emerald-100/40">No wild Pokémon recorded for this location.</Panel>}
          </div>

          {/* ITEMS */}
          <div>
            <SectionTitle title="Items" subtitle={`${loc.items.length} findable items`} icon={Package} />
            {loc.items.length ? (
              <Panel className="overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-emerald-400/[0.06] text-[10px] uppercase tracking-wider text-emerald-100/40">
                    <tr><th className="px-4 py-2.5">Item</th><th className="px-4 py-2.5">How to get it</th></tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-400/10">
                    {loc.items.map((it, i) => (
                      <tr key={i} className="hover:bg-emerald-400/[0.05]">
                        <td className="px-4 py-2 font-semibold text-white">{it.item}</td>
                        <td className="px-4 py-2 text-emerald-100/60">{it.method}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Panel>
            ) : <Panel className="p-5 text-xs text-emerald-100/40">No items recorded here.</Panel>}
          </div>

          {/* TRAINERS */}
          <div>
            <SectionTitle title="Trainers" subtitle={`${trainers.length} trainer${trainers.length === 1 ? '' : 's'} in this area`} icon={Users} />
            {trainers.length ? (
              <div className="space-y-3">
                {trainers.map((t, ti) => (
                  <Panel key={ti} className="p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-white"><Users size={15} className="text-emerald-300" /> {t.name}</div>
                    <div className="mt-4 space-y-3">
                      {t.pokemon.map((p, pi) => (
                        <div key={pi} className="rounded-xl border border-emerald-400/10 bg-black/20 p-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-bold text-emerald-200">{p.name}</span>
                            <Badge color="#fbbf24" className="normal-case">{p.level}</Badge>
                            <span className="ml-auto text-[10px] font-semibold text-emerald-100/40">{p.held || 'No Item'}</span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <Swords size={12} className="text-emerald-300/50" />
                            {p.moves.length ? p.moves.map((m, mi) => (
                              <span key={mi} className="rounded-md border border-emerald-400/15 bg-emerald-400/[0.06] px-2 py-0.5 text-[10px] text-emerald-100/70">{m}</span>
                            )) : <span className="text-[10px] text-emerald-100/30">No moves listed</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Panel>
                ))}
              </div>
            ) : <Panel className="p-5 text-xs text-emerald-100/40">No trainers recorded here.</Panel>}
          </div>
        </div>
      </div>
    </div>
  )
}
