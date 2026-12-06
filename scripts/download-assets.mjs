// One-off helper: downloads every sprite/artwork used by the wiki so the app
// renders with zero runtime network access. Safe to re-run.
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve('public/sprites/pokemon')
const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'
fs.mkdirSync(path.join(ROOT, 'gen3'), { recursive: true })
fs.mkdirSync(path.join(ROOT, 'official'), { recursive: true })

const jobs = []
for (let id = 1; id <= 386; id++) {
  jobs.push({ id, kind: 'gen3', url: `${BASE}/versions/generation-iii/emerald/${id}.png` })
  jobs.push({ id, kind: 'official', url: `${BASE}/other/official-artwork/${id}.png` })
}

let cursor = 0
let done = 0
let failed = 0

async function download(job) {
  const dest = path.join(ROOT, job.kind, `${job.id}.png`)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 100) { done++; return }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(job.url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 100) throw new Error('empty file')
      fs.writeFileSync(dest, buf)
      done++
      return
    } catch (e) {
      if (attempt === 2) {
        failed++
        console.error(`failed ${job.kind}/${job.id}: ${e.message}`)
      }
    }
  }
}

async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor++]
    await download(job)
  }
}

await Promise.all(Array.from({ length: 8 }, worker))
console.log(`done=${done} failed=${failed}`)
