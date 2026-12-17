import { useState } from 'react'
import { Map, ChevronDown, Lightbulb, ArrowUpRight } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, Callout, ExternalLinkItem, ScopeBadge } from '../UI'

function ChapterList({ chapters, prefix, open, setOpen }) {
  return (
    <div className="relative space-y-3 pl-0 sm:pl-8">
      <div className="absolute bottom-6 left-[15px] top-6 hidden w-px bg-gradient-to-b from-emerald-400/60 via-emerald-400/20 to-transparent sm:block" />
      {chapters.map(c => {
        const key = `${prefix}-${c.no}`
        const isOpen = open === key
        return (
          <div key={key} className="relative">
            <div className="absolute -left-8 top-6 hidden h-8 w-8 items-center justify-center rounded-full border border-emerald-400/30 bg-[#082017] font-display text-[11px] font-bold text-emerald-300 sm:flex">{c.no}</div>
            <Panel className={`overflow-hidden transition ${isOpen ? 'border-emerald-400/40' : ''}`}>
              <button onClick={() => setOpen(isOpen ? null : key)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 font-display text-xs font-bold text-emerald-300 sm:hidden">{c.no}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-white sm:text-base">{c.title}</div>
                  <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300/55">{c.place}</div>
                </div>
                <ChevronDown size={17} className={`shrink-0 text-emerald-300/50 transition ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="fade-in border-t border-emerald-400/10 px-5 py-4">
                  <p className="text-sm leading-relaxed text-emerald-100/65">{c.body}</p>
                  <div className="mt-4 space-y-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-3">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-300"><Lightbulb size={13} /> Chapter tips</div>
                    {c.tips.map((t, i) => <div key={i} className="flex gap-2 text-xs text-emerald-100/60"><span className="text-lime-400">▸</span>{t}</div>)}
                  </div>
                </div>
              )}
            </Panel>
          </div>
        )
      })}
    </div>
  )
}

export default function Story() {
  const { allGames } = useGame()
  const [open, setOpen] = useState('emerald-1')

  const groups = [
    { key: 'emerald', scope: 'emerald', title: 'Emerald — Hoenn', subtitle: 'Team Aqua + Magma, Rayquaza and the Battle Frontier', chapters: allGames.emerald?.storyChapters || [] },
    { key: 'rs', scope: 'ruby-sapphire', title: 'Ruby & Sapphire — Hoenn', subtitle: 'One villainous team each, Groudon or Kyogre, Battle Tower', chapters: allGames.ruby?.storyChapters || [] },
    { key: 'frlg', scope: 'firered-leafgreen', title: 'FireRed & LeafGreen — Kanto', subtitle: 'Team Rocket, the Sevii Islands and Mewtwo', chapters: allGames.firered?.storyChapters || [] },
  ]

  return (
    <div className="fade-in space-y-9">
      <PageHeader eyebrow="Walkthrough" title="Story Walkthroughs" icon={Map}
        description="Three storylines, one wiki: Emerald, Ruby & Sapphire, and FireRed & LeafGreen. Each group is labeled — no game toggle needed." />

      <Callout title="Note" tone="amber">
        These are narrative chapter summaries, not full walkthrough transcripts. Open a chapter for the objective, story context and practical tips.
      </Callout>

      {groups.map(group => (
        <div key={group.key}>
          <SectionTitle title={group.title} subtitle={group.subtitle} icon={Map}
            right={<ScopeBadge scope={group.scope} />} />
          <ChapterList chapters={group.chapters} prefix={group.key} open={open} setOpen={setOpen} />
        </div>
      ))}

      <div className="flex flex-wrap gap-3">
        <ExternalLinkItem href="https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Emerald_Version" className="rounded-xl border border-emerald-400/20 px-4 py-2.5">Emerald synopsis <ArrowUpRight size={13} className="ml-1 inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Ruby_and_Sapphire_Versions" className="rounded-xl border border-emerald-400/20 px-4 py-2.5">Ruby & Sapphire synopsis <ArrowUpRight size={13} className="ml-1 inline" /></ExternalLinkItem>
        <ExternalLinkItem href="https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_FireRed_and_LeafGreen_Versions" className="rounded-xl border border-emerald-400/20 px-4 py-2.5">FireRed & LeafGreen synopsis <ArrowUpRight size={13} className="ml-1 inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
