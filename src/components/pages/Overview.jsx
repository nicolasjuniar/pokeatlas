import { Sparkles, CalendarDays, Gamepad2, Building2, Globe2, Users, Layers3 } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { frlgChanges } from '../../data/games/gen3/frlgData'
import { PageHeader, SectionTitle, Panel, Badge, Callout, ExternalLinkItem, PokemonSprite, ScopeBadge } from '../UI'

const emeraldChanges = [
  ['Storyline', 'Team Aqua and Team Magma are both active, each trying to awaken Kyogre and Groudon. Rayquaza becomes the deus ex machina.'],
  ['Champion & Gyms', 'Wallace becomes the Champion of Sootopolis; Juan takes over as the Water-type Gym Leader.'],
  ['Battle Frontier', 'Seven post-game facilities with Frontier Brains and Gold/Silver Symbols — introduced in Pokémon Emerald; Ruby and Sapphire only have the Battle Tower.'],
  ['Match Call', 'The PokéNav can call trainers you have already beaten and arrange rematches.'],
  ['New characters', 'Scott and Brycey join the cast, alongside more cameos from other Generation III games.'],
  ['Pokémon availability', 'Several Pokémon that were unavailable in Ruby/Sapphire can be obtained through new events and methods.'],
]

const rsChanges = [
  ['New mechanics', 'Abilities, Natures, Double Battles and EV/IV tuning became core battle systems.'],
  ['Pokémon Contests', 'Five categories, four ranks, Pokéblocks and Ribbons debuted here.'],
  ['PokéNav', 'A multi-function device for maps, condition, Trainer’s Eyes and Ribbons.'],
  ['New Poké Balls', 'Premier, Repeat, Timer, Nest, Net, Dive and Luxury Balls were introduced.'],
  ['135 new Pokémon', 'The National Pokédex grew to 386 species, with 202 in the Hoenn Pokédex.'],
  ['Version exclusives', 'Ruby and Sapphire each have exclusive Pokémon; trading is required to complete the Pokédex.'],
]

export default function Overview() {
  const { gameInfo, starters, sources, baseUrl } = useGame()
  const facts = [
    { label: 'Platform', value: gameInfo.platform, icon: Gamepad2 },
    { label: 'Developer', value: gameInfo.developer, icon: Building2 },
    { label: 'Publisher', value: gameInfo.publisher, icon: Globe2 },
    { label: 'Genre', value: gameInfo.genre, icon: Sparkles },
    { label: 'Players', value: gameInfo.players, icon: Users },
    { label: 'Mascot', value: gameInfo.boxLegend, icon: Layers3 },
  ]

  return (
    <div className="fade-in">
      <PageHeader eyebrow="Introduction" title="Game Overview" icon={Sparkles}
        description="Essential information, release dates, and what changed from Ruby & Sapphire." />

      <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
        <div className="space-y-6">
          <Panel className="relative overflow-hidden p-6">
            <div className="absolute -right-10 -top-12 h-52 w-52 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative">
              <Badge>Upper version · Generation III</Badge>
              <h2 className="font-display mt-4 text-3xl font-extrabold text-white">{gameInfo.title}</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-emerald-200/50">{gameInfo.jp}</p>
              <blockquote className="mt-5 rounded-xl border-l-2 border-emerald-400/50 bg-emerald-400/[0.05] px-4 py-3 text-sm italic leading-relaxed text-emerald-100/75">
                “{gameInfo.blurb}”
              </blockquote>
              <p className="mt-5 text-sm leading-relaxed text-emerald-100/60">{gameInfo.intro}</p>
            </div>
          </Panel>

          <div>
            <SectionTitle title="Game Facts" icon={Layers3} />
            <div className="grid gap-3 sm:grid-cols-2">
              {facts.map(({ label, value, icon: Icon }) => (
                <Panel key={label} className="flex items-center gap-3 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300"><Icon size={17} /></span>
                  <div><div className="text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">{label}</div><div className="text-sm font-semibold text-white">{value}</div></div>
                </Panel>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <SectionTitle title="What Ruby & Sapphire Introduced" icon={Sparkles} subtitle="Summarized from Bulbapedia and Serebii"
                right={<ScopeBadge scope="ruby-sapphire" />} />
              <Panel className="divide-y divide-emerald-400/10">
                {rsChanges.map(([t, d]) => (
                  <div key={t} className="flex gap-4 p-4">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lime-400" />
                    <div><div className="text-sm font-bold text-white">{t}</div><p className="mt-1 text-xs leading-relaxed text-emerald-100/50">{d}</p></div>
                  </div>
                ))}
              </Panel>
            </div>
            <div>
              <SectionTitle title="What Emerald Changed" icon={Sparkles} subtitle="The upper version's additions"
                right={<ScopeBadge scope="emerald" />} />
              <Panel className="divide-y divide-emerald-400/10">
                {emeraldChanges.map(([t, d]) => (
                  <div key={t} className="flex gap-4 p-4">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                    <div><div className="text-sm font-bold text-white">{t}</div><p className="mt-1 text-xs leading-relaxed text-emerald-100/50">{d}</p></div>
                  </div>
                ))}
              </Panel>
            </div>
            <div>
              <SectionTitle title="What FireRed & LeafGreen Added" icon={Sparkles} subtitle="The Kanto remakes"
                right={<ScopeBadge scope="firered-leafgreen" />} />
              <Panel className="divide-y divide-emerald-400/10">
                {frlgChanges.map(([t, d]) => (
                  <div key={t} className="flex gap-4 p-4">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange-400" />
                    <div><div className="text-sm font-bold text-white">{t}</div><p className="mt-1 text-xs leading-relaxed text-emerald-100/50">{d}</p></div>
                  </div>
                ))}
              </Panel>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Panel className="p-6">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white"><CalendarDays size={17} className="text-emerald-300" /> Release Dates</div>
            <div className="space-y-3">
              {gameInfo.release.map(r => (
                <div key={r.region} className="flex items-center justify-between border-b border-emerald-400/10 pb-2 last:border-0">
                  <span className="text-xs text-emerald-100/55">{r.region}</span>
                  <span className="text-xs font-bold text-white">{r.date}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-emerald-100/30">GameFAQs lists April 30, 2005 for the North American release; Bulbapedia and Serebii list May 1, 2005.</p>
          </Panel>

          <Panel className="p-6">
            <div className="mb-4 text-sm font-bold text-white">Hoenn Starters</div>
            <div className="space-y-3">
              {starters.map(s => (
                <div key={s.id} className="flex items-center gap-3 rounded-xl border border-emerald-400/10 bg-black/20 p-2">
                  <PokemonSprite id={s.id} name={s.name} baseUrl={baseUrl} className="h-14 w-14" />
                  <div className="min-w-0 flex-1"><div className="text-sm font-bold text-white">{s.name}</div><Badge color={s.color}>{s.type}</Badge></div>
                  <ExternalLinkItem href={`https://serebii.net/pokedex-rs/${String(s.id).padStart(3, '0')}.shtml`}>Serebii</ExternalLinkItem>
                </div>
              ))}
            </div>
          </Panel>

          <Callout title="Sources">
            Facts on this page are summarized from{' '}
            <ExternalLinkItem href={sources[0].url}>GameFAQs</ExternalLinkItem>,{' '}
            <ExternalLinkItem href={sources[1].url}>Serebii</ExternalLinkItem>, and{' '}
            <ExternalLinkItem href={sources[2].url}>Bulbapedia</ExternalLinkItem>.
          </Callout>
        </div>
      </div>
    </div>
  )
}
