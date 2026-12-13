import { Link } from 'react-router-dom'
import {
  Sparkles, Dna, Zap, MapPin, Trophy, Swords, BookOpen, ArrowRight,
  CircleDot, Gamepad2, Compass, Layers3, Dumbbell,
} from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PokemonSprite, Panel, Badge, SectionTitle } from '../UI'

const quickLinks = [
  { to: '/pokedex', label: 'Pokédex', desc: '386 Pokémon — types, stats, abilities and learnsets', icon: Dna, color: '#34d399' },
  { to: '/story', label: 'Walkthrough', desc: '12 chapters from Littleroot to the Frontier', icon: Compass, color: '#a3e635' },
  { to: '/gyms', label: 'Gyms & League', desc: 'Version-specific rosters for 8 gyms + Elite Four', icon: Trophy, color: '#fbbf24' },
  { to: '/frontier', label: 'Battle Frontier', desc: '7 facilities and 7 Frontier Brains', icon: Swords, color: '#f472b6' },
  { to: '/attackdex', label: 'Attackdex', desc: '354 moves with effects, targets & learners', icon: Zap, color: '#facc15' },
  { to: '/locations', label: 'Maps & Locations', desc: 'Routes 101–134, cities, caves and event spots', icon: MapPin, color: '#38bdf8' },
  { to: '/training', label: 'Training & Stats', desc: 'EVs, IVs, natures & breeding rules', icon: Dumbbell, color: '#60a5fa' },
  { to: '/items', label: 'Items & Berries', desc: 'Version-specific item descriptions', icon: Layers3, color: '#c084fc' },
]

export default function Home() {
  const { game, gameInfo, statsAtGlance, starters, typeColors, baseUrl } = useGame()
  const highlights = [
    { to: '/training', label: 'Training & Stats', desc: 'EVs, IVs, natures & EV-reducing berries' },
    { to: '/breeding', label: 'Breeding & Egg Groups', desc: 'Inheritance rules and all 386 Egg Group entries' },
    { to: '/pickup', label: 'Pickup Rewards', desc: 'Item table for every 10-level band and Pyramid floor' },
    { to: '/hidden-items', label: 'Hidden Items', desc: 'Every Itemfinder spot across Hoenn' },
  ]

  return (
    <div className="fade-in space-y-12">
      {/* HERO */}
      <section className="wiki-hero relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-950/80 via-[#071b14] to-[#0b2418] px-6 py-12 sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300" /> {game.tagline}
            </div>
            <h1 className="font-display text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
              POKÉ<span className="gradient-text">ATLAS</span>
              <span className="mt-2 block text-[0.42em] font-extrabold tracking-[0.28em] text-emerald-100/60">GENERATION III · HOENN</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-emerald-100/65 sm:text-base">
              One atlas for the whole of Hoenn. Generation III Pokédex, Attackdex, abilities, items, gyms,
              Battle Frontier, training and breeding rules, plus a full walkthrough — compiled from{' '}
              <span className="font-semibold text-white">GameFAQs</span>, <span className="font-semibold text-white">Serebii</span> and{' '}
              <span className="font-semibold text-white">Bulbapedia</span>.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/pokedex" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-lime-400 px-5 py-3 text-sm font-extrabold text-emerald-950 shadow-[0_10px_30px_-10px_rgba(52,211,153,0.9)] transition hover:scale-[1.03]">
                Explore the Pokédex <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
              <Link to="/story" className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition hover:border-emerald-400/60 hover:bg-emerald-400/10">
                Start the Walkthrough
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold text-emerald-100/40">
              <span>{gameInfo.platform}</span><span className="h-1 w-1 rounded-full bg-emerald-400/60" />
              <span>{gameInfo.developer}</span><span className="h-1 w-1 rounded-full bg-emerald-400/60" />
              <span>NA release · {gameInfo.release[1].date}</span>
            </div>
          </div>

          {/* floating art */}
          <div className="relative mx-auto h-[280px] w-full max-w-sm sm:h-[360px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin-slow rounded-full border border-dashed border-emerald-400/25 h-[260px] w-[260px] sm:h-[330px] sm:w-[330px]" />
            </div>
            <div className="pulse-ring absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/30" />
            <div className="animate-float absolute left-1/2 top-1/2 w-[300px] -translate-x-1/2 -translate-y-1/2 sm:w-[380px]">
              <img src={`${baseUrl}official/webp/${game.boxArtId}.webp`} alt={gameInfo.boxLegend}
                className="h-full w-full object-contain drop-shadow-[0_20px_35px_rgba(52,211,153,0.45)]" />
            </div>
            <div className="animate-float-slow absolute left-0 top-6 hidden rounded-xl border border-emerald-400/25 wiki-float bg-[#061710]/90 px-3 py-2 backdrop-blur sm:block">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/60">Emerald cover</div>
              <div className="font-display text-sm font-bold text-white">{gameInfo.boxLegend}</div>
            </div>
            <div className="animate-float absolute bottom-4 right-0 hidden rounded-xl border border-lime-400/25 wiki-float bg-[#061710]/90 px-3 py-2 backdrop-blur sm:block">
              <div className="text-[10px] font-bold uppercase tracking-wider text-lime-300/60">Region</div>
              <div className="font-display text-sm font-bold text-white">{game.region}</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {statsAtGlance.map((s) => (
          <Panel key={s.label} hover className="shine relative overflow-hidden p-4">
            <div className="absolute -right-4 -top-5 h-16 w-16 rounded-full bg-emerald-400/15 blur-2xl" />
            <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">{s.value}</div>
            <div className="mt-1 text-[11px] font-semibold text-emerald-100/70">{s.label}</div>
            <div className="text-[10px] uppercase tracking-wider text-emerald-100/30">{s.note}</div>
          </Panel>
        ))}
      </section>

      {/* QUICK LINKS */}
      <section>
        <SectionTitle title="Wiki Shortcuts" subtitle="Everything you need to master Hoenn" icon={Sparkles} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map(({ to, label, desc, icon: Icon, color }) => (
            <Link key={to} to={to} className="glass glass-hover shine group relative overflow-hidden rounded-2xl p-5">
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl transition group-hover:opacity-100" style={{ background: `${color}22`, opacity: .55 }} />
              <div className="relative">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${color}1f`, color }}><Icon size={19} /></div>
                <div className="font-display text-[15px] font-bold text-white">{label}</div>
                <div className="mt-1 text-xs leading-relaxed text-emerald-100/45">{desc}</div>
                <div className="mt-4 flex items-center gap-1 text-[11px] font-bold" style={{ color }}>
                  Open page <ArrowRight size={12} className="transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STARTERS + GUIDE */}
      <section className="grid gap-6 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <SectionTitle title="Pick Your First Partner" subtitle="Treecko, Torchic, or Mudkip on Route 101" icon={CircleDot} />
          <div className="grid gap-3 sm:grid-cols-3">
            {starters.map(s => (
              <Panel key={s.id} hover className="shine relative overflow-hidden p-4 text-center">
                <div className="absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full blur-3xl" style={{ background: `${s.color}33` }} />
                <div className="relative h-24">
                  <PokemonSprite id={s.id} name={s.name} baseUrl={baseUrl} className="mx-auto h-24 w-24 drop-shadow-[0_10px_12px_rgba(0,0,0,.5)]" />
                </div>
                <div className="relative mt-2 font-display text-base font-bold text-white">{s.name}</div>
                <div className="relative mt-2 flex justify-center"><Badge color={s.color}>{s.type}</Badge></div>
                <p className="relative mt-3 text-[11px] leading-relaxed text-emerald-100/45">{s.desc}</p>
                <Link to={`/pokedex/${s.id}`} className="relative mt-3 inline-block text-[11px] font-bold text-emerald-300 hover:text-emerald-200">View details →</Link>
              </Panel>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle title="Knowledge Highlights" subtitle="Topics distilled from community guides" icon={BookOpen} />
          <Panel className="divide-y divide-emerald-400/10">
            {highlights.map((h, i) => (
              <Link key={h.to} to={h.to} className="group flex items-start gap-3 p-4 transition hover:bg-emerald-500/[0.06]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 font-display text-xs font-bold text-emerald-300">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-white group-hover:text-emerald-200">{h.label}</div>
                  <div className="mt-0.5 text-[11px] text-emerald-100/40">{h.desc}</div>
                </div>
                <ArrowRight size={14} className="mt-1 shrink-0 text-emerald-300/40 transition group-hover:text-emerald-300" />
              </Link>
            ))}
          </Panel>
        </div>
      </section>

      {/* TYPE CHART TEASER */}
      <section>
        <Panel className="overflow-hidden p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-display text-lg font-bold text-white">Types in Generation III</div>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-emerald-100/50">
                18 types, no Fairy. Ghost is super effective against Psychic, Dark is immune to Psychic, Steel is ½× weak to Ghost,
                and Sableye (Dark/Ghost) has no weakness in this generation. See the full chart on the Tips & Tricks page.
              </p>
            </div>
            <Link to="/glossary" className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/25 px-3 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-400/10">
              Open the glossary <ArrowRight size={13} />
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {Object.entries(typeColors).map(([t, c]) => (
              <span key={t} className="rounded-md px-2 py-1 text-[10px] font-bold uppercase text-black/80" style={{ background: c }}>{t}</span>
            ))}
          </div>
        </Panel>
      </section>

      <section className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] px-5 py-4 text-center">
        <p className="text-xs leading-relaxed text-emerald-100/45">
          <Gamepad2 size={13} className="mr-1.5 inline text-emerald-300" />
          Built for Hoenn fans. Every fact links back to its source on the <Link className="font-bold text-emerald-300 hover:text-emerald-200" to="/sources">Data Sources</Link> page.
        </p>
      </section>
    </div>
  )
}
