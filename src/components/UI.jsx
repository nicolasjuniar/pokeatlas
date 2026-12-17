import { useEffect, useState } from 'react'
import { Sparkles, ArrowUpRight, Info, ChevronRight, Search, CircleHelp } from 'lucide-react'
import { typeColors } from '../data/typeColors'

export function PageHeader({ eyebrow, title, description, icon: Icon, right }) {
  return (
    <div className="fade-in mb-9">
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 sm:flex">
            <Icon size={26} strokeWidth={1.8} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <div className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300/80">
              <Sparkles size={12} /> {eyebrow}
            </div>
          )}
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-[2.6rem] sm:leading-tight">{title}</h1>
          {description && <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-emerald-100/55">{description}</p>}
        </div>
        {right}
      </div>
    </div>
  )
}

export function SectionTitle({ title, subtitle, icon: Icon, right }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div className="flex items-center gap-3">
        {Icon && <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300"><Icon size={17} /></span>}
        <div>
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-emerald-100/50">{subtitle}</p>}
        </div>
      </div>
      {right}
    </div>
  )
}

export function Panel({ children, className = '', hover = false, ...props }) {
  return <div className={`glass rounded-2xl ${hover ? 'glass-hover' : ''} ${className}`} {...props}>{children}</div>
}

export function Badge({ children, color = '#34d399', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${className}`}
      style={{ color, borderColor: `${color}55`, background: `${color}18` }}>
      {children}
    </span>
  )
}

export function StatCard({ value, label, note, icon: Icon, color = '#34d399' }) {
  return (
    <Panel hover className="shine relative overflow-hidden p-5">
      <div className="absolute -right-5 -top-6 h-24 w-24 rounded-full blur-2xl" style={{ background: `${color}33` }} />
      <div className="relative">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${color}22`, color }}><Icon size={18} /></div>
        <div className="font-display text-2xl font-extrabold text-white">{value}</div>
        <div className="mt-0.5 text-xs font-semibold text-emerald-100/70">{label}</div>
        {note && <div className="mt-1 text-[10px] uppercase tracking-wider text-emerald-100/35">{note}</div>}
      </div>
    </Panel>
  )
}

export function Callout({ children, title = 'Note', tone = 'emerald', icon: Icon = Info }) {
  const tones = {
    emerald: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100',
    amber: 'border-amber-400/25 bg-amber-500/10 text-amber-100',
    cyan: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-100',
    violet: 'border-violet-400/25 bg-violet-500/10 text-violet-100',
  }
  return (
    <div className={`flex gap-3 rounded-xl border px-4 py-3 text-sm ${tones[tone]}`}>
      <Icon size={17} className="mt-0.5 shrink-0 opacity-80" />
      <div><strong className="font-bold">{title}.</strong> <span className="opacity-85">{children}</span></div>
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Cari...', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300/50" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-xl border border-emerald-400/15 bg-black/25 py-2.5 pl-9 pr-3 text-sm text-white outline-none transition placeholder:text-emerald-100/30 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/15" />
    </div>
  )
}

export function FilterChips({ options, value, onChange, allLabel = 'All' }) {
  return (
    <div className="flex flex-wrap gap-2">
      {[allLabel, ...options].map((option) => (
        <button key={option} onClick={() => onChange(option)}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            value === option
              ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200 shadow-[0_0_16px_-6px_rgba(52,211,153,0.8)]'
              : 'border-white/10 bg-white/[0.03] text-emerald-100/45 hover:border-emerald-400/35 hover:text-white'
          }`}>
          {option}
        </button>
      ))}
    </div>
  )
}

export function ExternalLinkItem({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noreferrer"
      className={`group inline-flex items-center gap-1 font-semibold text-emerald-300 transition hover:text-emerald-200 ${className}`}>
      {children} <ArrowUpRight size={13} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  )
}

export function NextPageLink({ to, label, onClick }) {
  return (
    <button onClick={onClick}
      className="group mt-8 flex w-full items-center justify-between rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] px-4 py-3 text-left transition hover:border-emerald-400/40 hover:bg-emerald-500/10">
      <span className="text-sm text-emerald-100/45">Next page</span>
      <span className="flex items-center gap-2 font-semibold text-white transition group-hover:text-emerald-200">
        {label} <ChevronRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </button>
  )
}

export function TypeBadge({ type, size = 'md', className = '' }) {
  const color = typeColors[type] || '#a8a878'
  return (
    <span className={`inline-flex items-center justify-center rounded-md border font-bold uppercase tracking-wide text-black/85 ${className} ${size === 'sm' ? 'px-1.5 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[11px]'}`}
      style={{ background: color, borderColor: `${color}`, boxShadow: `0 0 12px -6px ${color}` }}>
      {type}
    </span>
  )
}

export function spriteUrl(id, official = false, baseUrl = '/sprites/pokemon/') {
  return official
    ? `${baseUrl}official/webp/${id}.webp`
    : `${baseUrl}gen3/${id}.png`
}

export function PokemonSprite({ id, name, official = false, className = '', baseUrl }) {
  const url = baseUrl || '/sprites/pokemon/'
  const [src, setSrc] = useState(spriteUrl(id, official, url))
  useEffect(() => setSrc(spriteUrl(id, official, url)), [id, official, url])
  // If official artwork is missing for a species, fall back to its local Gen III sprite.
  const fallback = spriteUrl(id, false, url)
  return (
    <img src={src} alt={name} loading="lazy" onError={() => { if (src !== fallback) setSrc(fallback) }}
      className={`${official ? 'object-contain' : 'pixelated object-contain'} ${className}`} />
  )
}

export function AvailabilityBadge({ status, compact = false }) {
  const map = {
    available: { text: 'Obtainable', color: '#34d399' },
    trade: { text: 'Trade required', color: '#fbbf24' },
    event: { text: 'Event only', color: '#c084fc' },
  }
  const v = map[status] || map.available
  return <Badge color={v.color} className={compact ? 'text-[9px] px-1.5 py-0' : ''}>{v.text}</Badge>
}

// Only render a label for version-exclusive content; shared content stays unlabeled.
export function ScopeBadge({ scope, className = '' }) {
  if (!scope || scope === 'all') return null
  const labels = {
    emerald: { text: 'Emerald only', color: '#34d399' },
    ruby: { text: 'Ruby only', color: '#f87171' },
    sapphire: { text: 'Sapphire only', color: '#60a5fa' },
    'ruby-sapphire': { text: 'Ruby & Sapphire only', color: '#fbbf24' },
    'firered-leafgreen': { text: 'FireRed & LeafGreen only', color: '#fb923c' },
    firered: { text: 'FireRed only', color: '#f87171' },
    leafgreen: { text: 'LeafGreen only', color: '#4ade80' },
  }
  const item = labels[scope] || { text: scope, color: '#a78bfa' }
  return <Badge color={item.color} className={className}>{item.text}</Badge>
}

export function LocationMap({ src, alt = '', className = '' }) {
  const fallback = '/pokearth/maps/unavailable.svg'
  const [url, setUrl] = useState(src || fallback)
  useEffect(() => setUrl(src || fallback), [src])
  return <img src={url} alt={alt} onError={() => setUrl(fallback)} className={className} />
}

export function StatBar({ label, value, max = 255, color = '#34d399' }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className="flex items-center gap-3">
      <span className="w-12 shrink-0 text-[11px] font-bold uppercase text-emerald-100/45">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/40">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }} />
      </div>
      <span className="w-8 shrink-0 text-right font-display text-sm font-bold" style={{ color }}>{value}</span>
    </div>
  )
}

export function EmptyState({ query, label = 'data' }) {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-center">
      <CircleHelp size={30} className="text-emerald-300/35" />
      <p className="text-sm font-semibold text-white">No {label} found for “{query}”</p>
      <p className="text-xs text-emerald-100/40">Try another keyword or change the filters.</p>
    </div>
  )
}

export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      <button onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1}
        className="rounded-lg border border-emerald-400/15 px-3 py-1.5 text-xs font-semibold text-emerald-100/60 transition hover:border-emerald-400/40 disabled:opacity-30">← Prev</button>
      <span className="px-2 text-xs font-semibold text-emerald-100/60">{page} / {pages}</span>
      <button onClick={() => onChange(Math.min(pages, page + 1))} disabled={page === pages}
        className="rounded-lg border border-emerald-400/15 px-3 py-1.5 text-xs font-semibold text-emerald-100/60 transition hover:border-emerald-400/40 disabled:opacity-30">Next →</button>
    </div>
  )
}
