import { useState } from 'react'
import { Code2, ExternalLink, AlertTriangle, Copy, Check, ClipboardCopy } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import { PageHeader, SectionTitle, Panel, ScopeBadge, Callout, ExternalLinkItem, Badge } from '../UI'

export default function GameShark() {
  const { gameshark } = useGame()
  const [copied, setCopied] = useState(null)

  async function copy(text, key) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(key)
    window.setTimeout(() => setCopied(current => (current === key ? null : current)), 1600)
  }

  return (
    <div className="fade-in space-y-7">
      <PageHeader eyebrow="Generation III" title="GameShark & Action Replay" icon={Code2}
        description="A curated set of GameShark and Action Replay codes for Pokémon Ruby, Sapphire and Emerald. Version-exclusive lists are labeled; there is no game toggle." />

      <Callout title="Use at your own risk" tone="amber" icon={AlertTriangle}>
        {gameshark.disclaimer}
      </Callout>

      {gameshark.codeSets.map((set, i) => (
        <div key={i}>
          <SectionTitle title={set.title} subtitle={set.type} icon={Code2}
            right={
              <div className="flex items-center gap-2">
                <button onClick={() => copy(set.codes.map(c => `${c.name}\n${c.lines.join('\n')}`).join('\n\n'), `all-${i}`)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 px-2.5 py-1.5 text-[10px] font-bold text-emerald-300 transition hover:bg-emerald-400/15">
                  {copied === `all-${i}` ? <Check size={12} /> : <ClipboardCopy size={12} />}
                  {copied === `all-${i}` ? 'Copied!' : 'Copy all'}
                </button>
                <ScopeBadge scope={set.scope} />
              </div>
            } />
          <div className="grid gap-3 lg:grid-cols-2">
            {set.codes.map((code, ci) => {
              const key = `${i}-${ci}`
              const text = code.lines.join('\n')
              return (
                <Panel key={code.name} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="font-display text-sm font-bold text-white">{code.name}</div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => copy(text, key)} title={`Copy ${code.name}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 px-2 py-1 text-[10px] font-bold text-emerald-300 transition hover:bg-emerald-400/15">
                        {copied === key ? <Check size={11} /> : <Copy size={11} />}
                        {copied === key ? 'Copied!' : 'Copy'}
                      </button>
                      <Badge color="#94a3b8">{set.type.split(' / ')[0]}</Badge>
                    </div>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-emerald-100/50">{code.note}</p>
                  <div className="mt-3 rounded-xl border border-emerald-400/10 bg-black/25 p-3">
                    <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-lime-200/85">
                      {text}
                    </pre>
                  </div>
                </Panel>
              )
            })}
          </div>
          <div className="mt-3 text-[11px] font-semibold">
            <ExternalLinkItem href={set.source}>Original code FAQ at GameFAQs <ExternalLink size={11} className="inline" /></ExternalLinkItem>
          </div>
        </div>
      ))}

      <Panel className="p-6">
        <div className="font-display text-base font-bold text-white">Notes on code formats</div>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-emerald-100/60">
          <li>▸ Ruby/Sapphire codes are Action Replay V3 / GSA format and use a version-specific master code first (except where noted).</li>
          <li>▸ Emerald codes are Action Replay ROM-patch codes; patch slots must be selected exactly as written in the original FAQ.</li>
          <li>▸ Some codes may be detected by Nintendo connectivity features or make Pokémon appear hacked.</li>
        </ul>
      </Panel>
    </div>
  )
}
