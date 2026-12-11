import { Link } from 'react-router-dom'
import { Layers3, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, TypeBadge, PokemonSprite, Callout, ExternalLinkItem, Badge } from '../UI'

export default function VersionExclusives() {
  const { game, pokemon, versionExclusives, baseUrl, version } = useGame()
  const other = version?.team === 'Team Magma' ? 'Sapphire' : version?.team === 'Team Aqua' ? 'Ruby' : 'Ruby / Sapphire'
  const list = pokemon.filter(p => versionExclusives.includes(p.id))

  return (
    <div className="fade-in space-y-8">
      <PageHeader eyebrow="Generation III" title="Version Exclusives" icon={Layers3}
        description={`Pokémon that are only found in ${game.name}. Building a complete Pokédex requires trading with the other version.`} />

      <Callout title="How it works">
        The counterpart version has its own exclusives. Latios/Latias and other event Pokémon may also require an event or the Eon Ticket. Source:{' '}
        <ExternalLinkItem href="https://www.serebii.net/rubysapphire/exclusives.shtml">Serebii's version-exclusives list</ExternalLinkItem>.
      </Callout>

      {list.length === 0 && (
        <Panel className="p-6 text-xs text-emerald-100/60">
          Pokémon Emerald has no version-exclusive Pokémon of its own — it includes species from both Ruby and Sapphire.
        </Panel>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(p => (
          <Link key={p.id} to={`/pokedex/${p.id}`} className="glass glass-hover shine flex flex-col items-center rounded-2xl p-4 text-center">
            <div className="font-display text-[10px] font-bold text-emerald-300/60">#{String(p.id).padStart(3, '0')}</div>
            <PokemonSprite id={p.id} name={p.name} baseUrl={baseUrl} className="h-20 w-20" />
            <div className="mt-1 text-sm font-bold text-white">{p.name}</div>
            <div className="mt-2 flex flex-wrap justify-center gap-1">{p.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}</div>
            <div className="mt-2"><Badge color={game.accent}>{game.shortName} only</Badge></div>
          </Link>
        ))}
      </div>

      <Panel className="p-6">
        <div className="font-display text-base font-bold text-white">Complete the Hoenn Pokédex</div>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-emerald-100/60">
          Trade with <strong className="text-white">Pokémon {other}</strong> to obtain its version-exclusive Pokémon. Some species outside the Hoenn Pokédex must be traded in from FireRed, LeafGreen or Colosseum/XD.
        </p>
      </Panel>

      <div className="text-xs font-semibold"><ExternalLinkItem href="https://www.serebii.net/rubysapphire/exclusives.shtml">Original list at Serebii <ExternalLink size={12} className="inline" /></ExternalLinkItem></div>
    </div>
  )
}
