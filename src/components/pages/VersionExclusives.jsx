import { Link } from 'react-router-dom'
import { Layers3, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, TypeBadge, PokemonSprite, Callout, ExternalLinkItem, ScopeBadge } from '../UI'

export default function VersionExclusives() {
  const { pokemon, allGames, baseUrl } = useGame()
  const sets = [
    { scope: 'ruby', ids: allGames.ruby.versionExclusives },
    { scope: 'sapphire', ids: allGames.sapphire.versionExclusives },
    { scope: 'firered', ids: allGames.firered?.versionExclusives || [] },
    { scope: 'leafgreen', ids: allGames.leafgreen?.versionExclusives || [] },
  ]

  return (
    <div className="fade-in space-y-8">
      <PageHeader eyebrow="Generation III" title="Version Exclusives" icon={Layers3}
        description="Pokémon found only in Ruby or only in Sapphire. Trading between the paired versions is required to complete a Pokédex." />

      <Callout title="How it works">
        The counterpart version has its own exclusives. Latios/Latias and other event Pokémon may also require an event or the Eon Ticket. Source:{' '}
        <ExternalLinkItem href="https://www.serebii.net/rubysapphire/exclusives.shtml">Serebii's version-exclusives list</ExternalLinkItem>.
      </Callout>

      {sets.map(set => {
        const list = pokemon.filter(p => set.ids.includes(p.id))
        return (
          <div key={set.scope}>
            <SectionTitle title={`Exclusive to ${set.scope === 'ruby' ? 'Ruby' : set.scope === 'sapphire' ? 'Sapphire' : set.scope === 'firered' ? 'FireRed' : 'LeafGreen'}`} subtitle={`${list.length} Pokémon`} icon={Layers3}
              right={<ScopeBadge scope={set.scope} />} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {list.map(p => (
                <Link key={p.id} to={`/pokedex/${p.id}`} className="glass glass-hover shine flex flex-col items-center rounded-2xl p-4 text-center">
                  <div className="font-display text-[10px] font-bold text-emerald-300/60">#{String(p.id).padStart(3, '0')}</div>
                  <PokemonSprite id={p.id} name={p.name} baseUrl={baseUrl} className="h-20 w-20" />
                  <div className="mt-1 text-sm font-bold text-white">{p.name}</div>
                  <div className="mt-2 flex flex-wrap justify-center gap-1">{p.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}</div>
                </Link>
              ))}
            </div>
          </div>
        )
      })}

      <Panel className="p-6">
        <div className="font-display text-base font-bold text-white">Pokémon Emerald</div>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-emerald-100/60">
          Emerald has no version-exclusive Pokémon of its own — it includes species from both Ruby and Sapphire.
        </p>
      </Panel>

      <div className="text-xs font-semibold"><ExternalLinkItem href="https://www.serebii.net/rubysapphire/exclusives.shtml">Original list at Serebii <ExternalLink size={12} className="inline" /></ExternalLinkItem></div>
    </div>
  )
}
