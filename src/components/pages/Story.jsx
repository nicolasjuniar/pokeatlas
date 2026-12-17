import { useState } from 'react'
import { Map, Lightbulb, ArrowRight, Swords, Gift, ListChecks } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { storyDetails } from '../../data/games/gen3/storyDetail'
import { PageHeader, Panel, Badge, ScopeBadge } from '../UI'

export default function Story() {
  const { allGames } = useGame()
  const [activeGroup, setActiveGroup] = useState('emerald')
  const [activeChapter, setActiveChapter] = useState(1)

  const groups = [
    { key: 'emerald', scope: 'emerald', title: 'Emerald', region: 'Hoenn', chapters: allGames.emerald?.storyChapters || [] },
    { key: 'rs', scope: 'ruby-sapphire', title: 'Ruby & Sapphire', region: 'Hoenn', chapters: allGames.ruby?.storyChapters || [] },
    { key: 'firered', scope: 'firered-leafgreen', title: 'FireRed & LeafGreen', region: 'Kanto', chapters: allGames.firered?.storyChapters || [] },
  ]

  const group = groups.find(g => g.key === activeGroup) || groups[0]
  const chapter = group.chapters.find(c => c.no === activeChapter) || group.chapters[0]
  const detail = storyDetails[activeGroup]?.[activeChapter] || {}

  function switchGroup(key) {
    setActiveGroup(key)
    setActiveChapter(1)
  }

  return (
    <div className="fade-in space-y-6">
      <PageHeader eyebrow="Walkthrough" title="Story Walkthroughs" icon={Map}
        description="Pick a storyline, then read one chapter at a time. Steps, rewards and bosses are written for players who have never played these games." />

      <Panel className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 text-[11px] text-emerald-100/50">
        <span className="font-bold text-emerald-200">Sources:</span>
        <span>GameFAQs walkthroughs (KeyBlade999 and community guides)</span>
        <span>·</span>
        <span>Bulbapedia plot synopses</span>
        <span>·</span>
        <span>Serebii version notes</span>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-[270px_1fr]">
        {/* chapter navigator */}
        <div className="space-y-3 lg:sticky lg:top-20 lg:self-start">
          <Panel className="p-3">
            <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Storyline</div>
            <div className="space-y-1">
              {groups.map(g => (
                <button key={g.key} onClick={() => switchGroup(g.key)}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition ${
                    activeGroup === g.key ? 'bg-emerald-500/20 text-white' : 'text-emerald-100/55 hover:bg-white/5 hover:text-white'
                  }`}>
                  <span className="flex-1">{g.title}</span>
                  <ScopeBadge scope={g.scope} />
                </button>
              ))}
            </div>
          </Panel>

          <Panel className="max-h-[430px] overflow-y-auto p-3">
            <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-emerald-100/35">Chapters · {group.region}</div>
            <div className="space-y-1">
              {group.chapters.map(c => (
                <button key={c.no} onClick={() => setActiveChapter(c.no)}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition ${
                    activeChapter === c.no ? 'bg-emerald-400/15 text-white' : 'text-emerald-100/55 hover:bg-white/5 hover:text-white'
                  }`}>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-display text-[10px] font-bold ${
                    activeChapter === c.no ? 'bg-emerald-400 text-emerald-950' : 'bg-white/5 text-emerald-300'
                  }`}>{c.no}</span>
                  <span className="truncate text-[11px] font-semibold">{c.title}</span>
                </button>
              ))}
            </div>
          </Panel>
        </div>

        {/* single chapter detail */}
        <Panel className="overflow-hidden">
          <div className="border-b border-emerald-400/10 bg-emerald-400/[0.05] px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-xs font-bold text-emerald-300">CHAPTER {String(chapter.no).padStart(2, '0')}</span>
              <ScopeBadge scope={group.scope} />
            </div>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-white">{chapter.title}</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-emerald-100/45">{chapter.place}</p>
          </div>

          <div className="space-y-5 px-5 py-5 sm:px-6">
            <p className="text-sm leading-relaxed text-emerald-100/75">{chapter.body}</p>

            {detail.steps?.length > 0 && (
              <div>
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200/70"><ListChecks size={15} /> Step by step</div>
                <ol className="space-y-2">
                  {detail.steps.map((step, i) => (
                    <li key={i} className="flex gap-3 rounded-xl border border-emerald-400/10 bg-black/20 px-3 py-2.5 text-xs leading-relaxed text-emerald-100/65">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 font-display text-[10px] font-bold text-emerald-300">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              {detail.rewards?.length > 0 && (
                <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-4">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-200"><Gift size={13} /> Rewards</div>
                  <div className="flex flex-wrap gap-1.5">{detail.rewards.map(r => <Badge key={r} color="#fbbf24" className="normal-case">{r}</Badge>)}</div>
                </div>
              )}
              {detail.boss && detail.boss !== '—' && (
                <div className="rounded-xl border border-rose-400/20 bg-rose-400/[0.05] p-4">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-rose-200"><Swords size={13} /> Main battle</div>
                  <div className="text-sm font-bold text-white">{detail.boss}</div>
                </div>
              )}
            </div>

            {chapter.tips?.length > 0 && (
              <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-4">
                <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-300"><Lightbulb size={13} /> Tips</div>
                <ul className="space-y-1.5">
                  {chapter.tips.map((t, i) => <li key={i} className="flex gap-2 text-xs text-emerald-100/60"><span className="text-lime-400">▸</span>{t}</li>)}
                </ul>
              </div>
            )}

            {activeChapter < group.chapters.length && (
              <button onClick={() => setActiveChapter(activeChapter + 1)}
                className="group flex w-full items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] px-4 py-3 text-left transition hover:border-emerald-400/50 hover:bg-emerald-400/10">
                <span className="text-xs text-emerald-100/50">Next chapter</span>
                <span className="flex items-center gap-2 text-xs font-bold text-white group-hover:text-emerald-200">
                  {group.chapters[activeChapter].title} <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </button>
            )}
          </div>
        </Panel>
      </div>
    </div>
  )
}
