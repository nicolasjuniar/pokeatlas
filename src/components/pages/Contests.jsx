import { Sparkles, Award, Flower2, RotateCcw, ExternalLink } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, Panel, SectionTitle, Badge, Callout, ExternalLinkItem, ScopeBadge } from '../UI'

export default function Contests() {
  const { contestCategories, contestRanks } = useGame()
  return (
    <div className="fade-in">
      <PageHeader eyebrow="The Hoenn Region" title="Pokémon Contests" icon={Sparkles}
        description="Five contest categories, four ranks, and collectible ribbons. Berry-made Pokéblocks are the key to raising Contest Stats." />

      <Callout title="Location" tone="emerald">
        The Contest Hall is in Lilycove City. Raise your Pokémon's condition, make Pokéblocks at the Berry Blender, and enter contests from Normal through Master rank.
      </Callout>

      <div className="mt-8">
        <SectionTitle title="Five Categories" subtitle="Each category is judged on one Contest Stat" icon={Flower2} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {contestCategories.map((c, i) => (
            <Panel key={c.name} hover className="relative overflow-hidden p-5">
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl" style={{ background: `${c.color}44` }} />
              <div className="relative flex h-9 w-9 items-center justify-center rounded-lg text-white" style={{ background: `${c.color}cc` }}><Sparkles size={17} /></div>
              <div className="relative mt-4 font-display text-base font-bold text-white">{c.name}</div>
              <div className="relative mt-1"><Badge color={c.color}>{c.stat}</Badge></div>
              <p className="relative mt-3 text-[11px] leading-relaxed text-emerald-100/50">{c.desc}</p>
            </Panel>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div>
          <SectionTitle title="Ranks & Ribbons" icon={Award} />
          <Panel className="divide-y divide-emerald-400/10">
            {contestRanks.map(r => (
              <div key={r.name} className="flex items-center gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300"><Award size={16} /></span>
                <div className="flex-1"><div className="text-sm font-bold text-white">{r.name}</div><div className="text-[11px] text-emerald-100/45">{r.desc}</div></div>
                <Badge color="#fbbf24">{r.ribbons}</Badge>
              </div>
            ))}
          </Panel>
        </div>
        <div>
          <SectionTitle title="Contest Flow" icon={RotateCcw} />
          <Panel className="p-5">
            <ol className="space-y-4 text-xs leading-relaxed text-emerald-100/60">
              {[
                ['1. Feed Pokéblocks', 'Give Pokéblocks made at the Berry Blender to raise the matching Contest Stat.'],
                ['2. Visual Competition', 'Your Pokémon is judged on condition, cleanliness, and stage presence.'],
                ['3. Dance Competition', 'Copy the judges’ motions by pressing buttons in time with the rhythm.'],
                ['4. Move Judging', 'Moves are scored on type, appeal, and synergy with the category.'],
                ['5. Results & Ribbon', 'Winners receive a ribbon for that rank, which can be displayed on the Pokémon.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3"><span className="font-display font-bold text-emerald-300">{t}</span><span>{d}</span></li>
              ))}
            </ol>
          </Panel>
        </div>
      </div>

      <Panel className="mt-8 flex flex-wrap items-center gap-3 border-amber-400/20 bg-amber-400/[0.05] p-5">
        <ScopeBadge scope="firered-leafgreen" />
        <p className="flex-1 text-xs leading-relaxed text-emerald-100/60">Pokémon Contests do not exist in FireRed and LeafGreen. The Sevii Islands instead host the Joyful Game Corner minigames, not contest judging.</p>
      </Panel>

      <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold">
        <ExternalLinkItem href="https://serebii.net/emerald/contests.shtml">Serebii: Pokémon Contests <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/22585">GameFAQs: Contests & Berries FAQ <ExternalLink size={12} className="inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/81484">GameFAQs: Pokeblocks Guide <ExternalLink size={12} className="inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
