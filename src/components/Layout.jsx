import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Home, Sparkles, Map, Dna, Zap, Star, Package, MapPin, Trophy, Swords,
  BookOpen, Lightbulb, ListChecks, ExternalLink, Search, Menu, X, Command, CornerDownLeft,
  CircleDot, Layers3, Dumbbell, Baby, Sun, Moon, Code2, ArrowUp,
} from 'lucide-react'
import { useGame } from '../context/GameContext'
import { useTheme } from '../context/ThemeContext'

const icons = { Home, Sparkles, Map, Dna, Zap, Star, Package, MapPin, Trophy, Swords, BookOpen, Lightbulb, ListChecks, ExternalLink, Dumbbell, Baby, Code2 }

function Logo({ compact = false, game }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-lime-400 shadow-[0_6px_24px_-6px_rgba(52,211,153,0.85)]">
        <CircleDot size={22} className="text-emerald-950" strokeWidth={2.6} />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#04140f] bg-lime-300" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-display text-[17px] font-extrabold tracking-wide text-white">
            POKÉ<span className="gradient-text">ATLAS</span>
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-100/40">Generation {game.generation} · Hoenn & Kanto</div>
        </div>
      )}
    </div>
  )
}

function SidebarContent({ onNavigate, game, navGroups }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 py-6"><Logo game={game} /></div>
      <div className="mx-4 mb-5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.05] px-3 py-3">
        <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-100/35">Coverage</div>
        <div className="mt-1 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
          <span className="text-sm font-bold text-white">All 5 Gen III games</span>
        </div>
        <div className="mt-1 text-[10px] text-emerald-100/35">Generation {game.generation} · Hoenn & Kanto</div>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-100/25">{group.label}</div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = icons[item.icon] || Sparkles
                return (
                  <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={onNavigate}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-emerald-500/20 to-lime-400/[0.05] text-white shadow-[inset_0_0_0_1px_rgba(52,211,153,0.22)]'
                          : 'text-emerald-100/50 hover:bg-white/[0.04] hover:text-white'
                      }`}>
                    {({ isActive }) => (
                      <>
                        {isActive && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-gradient-to-b from-emerald-400 to-lime-400" />}
                        <Icon size={17} className={isActive ? 'text-emerald-300' : 'text-emerald-100/35 transition group-hover:text-emerald-300'} strokeWidth={1.9} />
                        {item.label}
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-emerald-400/10 px-5 py-4">
        <p className="text-[11px] leading-relaxed text-emerald-100/30">
          Community wiki. Data from GameFAQs, Serebii.net, Bulbapedia & the Generation III dataset.
        </p>
      </div>
    </div>
  )
}

function SearchModal({ open, onClose, data }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { pokemon, moves, abilities, navGroups, allGames, pokearth, pokearthKanto, gameshark } = data

  const index = useMemo(() => {
    const list = navGroups.flatMap(g => g.items.filter(i => i.path !== '/').map(item => ({
      title: item.label, type: 'Page', path: item.path, desc: g.label.toLowerCase(),
    })))
    pokemon.forEach(p => list.push({ title: `#${String(p.id).padStart(3, '0')} ${p.name}`, type: 'Pokémon', path: `/pokedex/${p.id}`, desc: `${p.types.join(' / ')} · BST ${p.bst}`, keywords: `${p.slug} ${p.genus} ${p.abilities.join(' ')}` }))
    moves.forEach(m => list.push({ title: m.name, type: 'Move', path: `/attackdex/${m.id}`, desc: `${m.type} · ${m.category}${m.power ? ` · ${m.power} BP` : ''}`, keywords: m.slug }))
    abilities.forEach(a => list.push({ title: a.name, type: 'Ability', path: `/abilities?q=${encodeURIComponent(a.name)}`, desc: a.description.slice(0, 70), keywords: a.slug }))
    const items = [
      ...(allGames.emerald?.items || []),
      ...(allGames.ruby?.items || []),
      ...(allGames.firered?.items || []),
    ]
    const seenItems = new Set()
    items.forEach(i => {
      if (seenItems.has(i.id)) return
      seenItems.add(i.id)
      list.push({ title: i.name, type: 'Item', path: `/items?q=${encodeURIComponent(i.name)}`, desc: `${i.pocket} · ${i.description.slice(0, 60)}`, keywords: i.slug })
    })
    ;[...pokearth, ...pokearthKanto.map(l => ({ ...l, slug: `kanto-${l.slug}` }))].forEach(loc => list.push({ title: loc.name, type: 'Location', path: `/locations/${loc.slug}`, desc: loc.exits ? Object.entries(loc.exits).map(([k, v]) => `${k}: ${v}`).join(' · ').slice(0, 70) : 'Hoenn / Kanto area', keywords: loc.description.slice(0, 80) }))
    gameshark.codeSets.forEach(set => set.codes.forEach(code => list.push({ title: code.name, type: 'GameShark', path: '/gameshark', desc: code.note.slice(0, 70), keywords: `${set.scope} ${code.lines.join(' ')}` })))
    return list
  }, [pokemon, moves, abilities, navGroups, allGames, pokearth, pokearthKanto, gameshark])

  useEffect(() => { if (open) setQuery('') }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index.filter(i => i.type === 'Page').slice(0, 6)
    return index.filter(i => `${i.title} ${i.desc} ${i.keywords || ''}`.toLowerCase().includes(q)).slice(0, 14)
  }, [query, index])

  if (!open) return null
  const go = (path) => { navigate(path); onClose() }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[11vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div className="glass w-full max-w-xl overflow-hidden rounded-2xl border-emerald-400/25 shadow-2xl" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-emerald-400/15 px-4 py-3.5">
          <Search size={18} className="text-emerald-300" />
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) go(results[0].path); if (e.key === 'Escape') onClose() }}
            placeholder="Search Pokémon, moves, items, locations, codes, pages..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-emerald-100/30" />
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400">ESC</kbd>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-emerald-100/40">No results for “{query}”</div>
          ) : results.map((r, i) => (
            <button key={`${r.type}-${r.title}-${i}`} onClick={() => go(r.path)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-emerald-500/10">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300"><CornerDownLeft size={14} /></div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{r.title}</div>
                <div className="truncate text-xs text-emerald-100/40">{r.desc}</div>
              </div>
              <span className="shrink-0 rounded-md border border-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-200/70">{r.type}</span>
            </button>
          ))}
        </div>
        <div className="border-t border-emerald-400/15 px-4 py-2.5 text-[11px] text-emerald-100/35">
          Press <kbd className="rounded border border-white/10 px-1">Enter</kbd> to open the first result · {index.length} entries indexed
        </div>
      </div>
    </div>
  )
}

export default function Layout() {
  const data = useGame()
  const { theme, toggleTheme } = useTheme()
  const { game, pageTitles, navGroups } = data
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const location = useLocation()

  useEffect(() => { setSidebarOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true) }
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const current = pageTitles[location.pathname]
    || (location.pathname.startsWith('/pokedex/') ? 'Pokédex Entry'
      : location.pathname.startsWith('/attackdex/') ? 'Attackdex'
        : location.pathname.startsWith('/locations/') ? 'Location' : 'PokéAtlas')

  return (
    <div className="app-bg min-h-screen">
      <aside className="wiki-sidebar fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-emerald-400/10 bg-[#061710]/90 backdrop-blur-xl lg:block">
        <SidebarContent game={game} navGroups={navGroups} />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onMouseDown={() => setSidebarOpen(false)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <aside className="wiki-drawer absolute inset-y-0 left-0 w-[264px] border-r border-emerald-400/20 bg-[#061710]" onMouseDown={(e) => e.stopPropagation()}>
            <button onClick={() => setSidebarOpen(false)} className="absolute right-3 top-5 z-10 rounded-lg p-1.5 text-emerald-100/50 hover:bg-white/10 hover:text-white"><X size={18} /></button>
            <SidebarContent game={game} navGroups={navGroups} onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      <div className="relative z-10 lg:pl-[264px]">
        <header className="wiki-header sticky top-0 z-30 border-b border-emerald-400/10 bg-[#04140f]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-10">
            <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-emerald-100/50 transition hover:bg-white/10 hover:text-white lg:hidden"><Menu size={20} /></button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-emerald-100/40 sm:inline">Atlas</span>
              <span className="hidden text-emerald-100/25 sm:inline">/</span>
              <span className="truncate font-semibold text-white">{current}</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300 transition hover:border-emerald-400/50 hover:bg-emerald-400/15">
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300 md:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Generation III · Hoenn & Kanto
              </span>
              <button onClick={() => setSearchOpen(true)}
                className="group flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2 text-xs font-medium text-emerald-100/50 transition hover:border-emerald-400/40 hover:text-white">
                <Search size={15} />
                <span className="hidden sm:inline">Search the atlas...</span>
                <kbd className="hidden items-center gap-0.5 rounded border border-white/10 bg-black/30 px-1.5 py-0.5 text-[10px] sm:flex"><Command size={10} />K</kbd>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
          <Outlet />
        </main>

        <footer className="mx-auto max-w-6xl border-t border-emerald-400/10 px-4 py-8 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Logo compact game={game} />
            <p className="max-w-lg text-xs leading-relaxed text-emerald-100/30">
              Unofficial community wiki · Pokémon Ruby, Sapphire, Emerald, FireRed & LeafGreen (Generation III). Not affiliated with Nintendo or Game Freak.
              Sources: GameFAQs · Serebii.net · Bulbapedia · veekun/PokéAPI.
            </p>
          </div>
        </footer>
      </div>

      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Back to top"
          className="fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/30 bg-[#0a2018]/90 text-emerald-200 shadow-[0_8px_24px_-8px_rgba(52,211,153,0.7)] backdrop-blur transition hover:border-emerald-400/70 hover:text-white">
          <ArrowUp size={17} />
        </button>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} data={data} />
    </div>
  )
}
