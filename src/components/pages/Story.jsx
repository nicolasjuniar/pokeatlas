import { useState } from 'react'
import { Map, ChevronDown, Lightbulb, ArrowUpRight } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, Callout, ExternalLinkItem } from '../UI'

export default function Story() {
  const { game, storyChapters } = useGame()
  const synopsisUrl = game.id === 'emerald'
    ? 'https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Emerald_Version'
    : 'https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Ruby_and_Sapphire_Versions'
  const [open, setOpen] = useState(1)
  return (
    <div className="fade-in">
      <PageHeader eyebrow="Walkthrough" title="Adventure in Hoenn" icon={Map}
        description={`A story summary for ${game.name}, from Littleroot to the credits and post-game. Compiled from the Bulbapedia synopsis and Serebii's version notes.`} />

      <Callout title="Note" tone="amber">
        This is a narrative summary, not a 700KB walkthrough transcript. For full step-by-step guidance, visit{' '}
        <ExternalLinkItem href="https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/63204">KeyBlade999's guide at GameFAQs</ExternalLinkItem>.
      </Callout>

      <div className="mt-8">
        <SectionTitle title="12 Story Chapters" subtitle="Click a chapter to expand details and tips" icon={Map} />
        <div className="relative space-y-3 pl-0 sm:pl-8">
          <div className="absolute bottom-6 left-[15px] top-6 hidden w-px bg-gradient-to-b from-emerald-400/60 via-emerald-400/20 to-transparent sm:block" />
          {storyChapters.map((c) => {
            const isOpen = open === c.no
            return (
              <div key={c.no} className="relative">
                <div className="absolute -left-8 top-6 hidden h-8 w-8 items-center justify-center rounded-full border border-emerald-400/30 bg-[#082017] font-display text-[11px] font-bold text-emerald-300 sm:flex">{c.no}</div>
                <Panel className={`overflow-hidden transition ${isOpen ? 'border-emerald-400/40' : ''}`}>
                  <button onClick={() => setOpen(isOpen ? null : c.no)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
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
                        {c.tips.map(t => <div key={t} className="flex gap-2 text-xs text-emerald-100/60"><span className="text-lime-400">▸</span>{t}</div>)}
                      </div>
                    </div>
                  )}
                </Panel>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <ExternalLinkItem href="https://serebii.net/emerald/story.shtml" className="rounded-xl border border-emerald-400/20 px-4 py-2.5">Legendary plot at Serebii <ArrowUpRight size={13} className="ml-1 inline" /></ExternalLinkItem>
        <ExternalLinkItem href={synopsisUrl} className="rounded-xl border border-emerald-400/20 px-4 py-2.5">Bulbapedia synopsis <ArrowUpRight size={13} className="ml-1 inline" /></ExternalLinkItem>
      </div>
    </div>
  )
}
