// Re-downloads every sprite/artwork used by the wiki so it renders offline.
// Requires `cwebp` on PATH for the official artwork conversion.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(execFile)
const ROOT = path.resolve('public/sprites/pokemon')
const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'
fs.mkdirSync(path.join(ROOT, 'gen3'), { recursive: true })
fs.mkdirSync(path.join(ROOT, 'official', 'webp'), { recursive: true })
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pokeatlas-art-'))

const jobs = []
for (let id = 1; id <= 386; id++) {
  jobs.push({ id, kind: 'gen3', url: `${BASE}/versions/generation-iii/emerald/${id}.png` })
  jobs.push({ id, kind: 'official', url: `${BASE}/other/official-artwork/${id}.png` })
}

let cursor = 0
let done = 0
let failed = 0

async function download(job) {
  if (job.kind === 'gen3') {
    const dest = path.join(ROOT, 'gen3', `${job.id}.png`)
    if (fs.existsSync(dest) && fs.statSync(dest).size > 100) { done++; return }
  } else {
    const dest = path.join(ROOT, 'official', 'webp', `${job.id}.webp`)
    if (fs.existsSync(dest) && fs.statSync(dest).size > 100) { done++; return }
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(job.url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 100) throw new Error('empty file')
      if (job.kind === 'gen3') {
        fs.writeFileSync(path.join(ROOT, 'gen3', `${job.id}.png`), buf)
      } else {
        const source = path.join(tmp, `${job.id}.png`)
        fs.writeFileSync(source, buf)
        await run('cwebp', ['-quiet', '-q', '80', source, '-o', path.join(ROOT, 'official', 'webp', `${job.id}.webp`)])
        fs.unlinkSync(source)
      }
      done++
      return
    } catch (e) {
      if (attempt === 2) { failed++; console.error(`failed ${job.kind}/${job.id}: ${e.message}`) }
    }
  }
}

await Promise.all(Array.from({ length: 8 }, async () => {
  while (cursor < jobs.length) await download(jobs[cursor++])
}))
fs.rmSync(tmp, { recursive: true, force: true })
console.log(`done=${done} failed=${failed}`)
