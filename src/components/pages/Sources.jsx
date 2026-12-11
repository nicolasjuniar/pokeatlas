import { ExternalLink, ShieldCheck, Heart } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, Badge, SectionTitle, Callout, ExternalLinkItem } from '../UI'

export default function Sources() {
  const { game, sources } = useGame()
  return (
    <div className="fade-in">
      <PageHeader eyebrow="About the Wiki" title="Data Sources & Attribution" icon={ShieldCheck}
        description="PokéAtlas brings together the community's core Pokémon references. Every page links directly back to the original source." />

      <Callout title="Unofficial" tone="amber">
        This is a fan-made wiki and is not affiliated with Nintendo, Game Freak, The Pokémon Company, GameFAQs, Fandom, Serebii.net, or Bulbapedia. Pokémon and all related names are trademarks of their owners.
      </Callout>

      <div className="mt-8">
        <SectionTitle title="Four Primary Sources" subtitle={`All data is scoped to ${game.name}`} icon={ExternalLink} />
        <div className="grid gap-4 sm:grid-cols-2">
          {sources.map(s => (
            <Panel key={s.name} hover className="relative overflow-hidden p-6">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full blur-3xl" style={{ background: `${s.color}33` }} />
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-extrabold text-white" style={{ background: `${s.color}33`, border: `1px solid ${s.color}66` }}>{s.name.slice(0, 1)}</span>
                <div className="font-display text-lg font-bold text-white">{s.name}</div>
              </div>
              <p className="relative mt-4 text-xs leading-relaxed text-emerald-100/60">{s.desc}</p>
              <div className="relative mt-4 flex flex-wrap gap-2">
                {s.facts.map(f => <Badge key={f} color={s.color}>{f}</Badge>)}
              </div>
              <div className="relative mt-5 border-t border-emerald-400/10 pt-4">
                <ExternalLinkItem href={s.url}>Kunjungi sumber <ExternalLink size={12} className="inline" /></ExternalLinkItem>
              </div>
            </Panel>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="font-display text-base font-bold text-white">How the data was compiled</div>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-emerald-100/60">
            <li>▸ <strong className="text-white">GameFAQs</strong> — guide archive for this version, mined for training, breeding, Pickup and hidden-item knowledge rather than displayed as a separate section.</li>
            <li>▸ <strong className="text-white">Serebii</strong> — Gym Leader and Elite Four teams, Battle Frontier facilities and Brains, and the Hoenn Pokéarth.</li>
            <li>▸ <strong className="text-white">Bulbapedia</strong> — upper version classification, release dates, and story synopsis.</li>
            <li>▸ <strong className="text-white">veekun / PokéAPI</strong> — version-group-specific <code className="rounded bg-black/30 px-1">emerald</code> data for 386 Pokémon, 354 moves, 76 abilities, 309 items, and learnsets.</li>
          </ul>
        </Panel>
        <Panel className="p-6">
          <div className="font-display text-base font-bold text-white">Sprite credits</div>
          <p className="mt-4 text-xs leading-relaxed text-emerald-100/60">
            Generation III sprites (64×64) and official artwork come from the open PokeAPI sprites repository. Sprites are community reference assets used for non-commercial documentation.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
            <ExternalLinkItem href="https://github.com/PokeAPI/sprites">PokeAPI sprites <ExternalLink size={12} className="inline" /></ExternalLinkItem>
            <ExternalLinkItem href="https://github.com/veekun/pokedex">veekun/pokedex <ExternalLink size={12} className="inline" /></ExternalLinkItem>
          </div>
        </Panel>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] py-4 text-xs text-emerald-100/40">
        <Heart size={14} className="text-rose-300" /> Built with open data for Hoenn fans.
      </div>
    </div>
  )
}
