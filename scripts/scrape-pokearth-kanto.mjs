// Scrapes Serebii's Generation III Kanto Pokéarth pages into a local dataset.
// Run while online: node scripts/scrape-pokearth.mjs
import fs from 'node:fs'
import path from 'node:path'
import * as cheerio from 'cheerio'

const BASE = 'https://www.serebii.net'
const OUT = path.resolve('src/data/games/gen3/pokearth-kanto.json')
const MAP_DIR = path.resolve('public/pokearth/maps-kanto')
fs.mkdirSync(MAP_DIR, { recursive: true })

const clean = (s) => (s || '')
  .replace(/Pok\xe9mon/gi, 'Pokémon').replace(/Pok\ufffdmon/gi, 'Pokémon')
  .replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim()

async function get(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.text()
}

const index = await get(`${BASE}/pokearth/kanto/index.shtml`)
const $$ = cheerio.load(index)
const slugs = [...new Set($$('select option').map((_, o) => {
  const v = $$(o).attr('value') || ''
  const m = v.match(/\/pokearth\/kanto\/([a-z0-9-]+)\.shtml$/)
  return m ? m[1] : null
}).get().filter(Boolean))].sort()
const paths = slugs.map(s => `/pokearth/kanto/3rd/${s}.shtml`)
console.log(`found ${paths.length} Gen III Kanto pages`)

function parseGame(text, cls = '') {
  const t = clean(text)
  if (/ruby/i.test(t) && /sapphire/i.test(t)) return 'ruby-sapphire'
  if (/firered/i.test(t) || /firered/i.test(cls)) return 'firered'
  if (/leafgreen/i.test(t) || /leafgreen/i.test(cls)) return 'leafgreen'
  if (/emerald/i.test(t) || /emerald/i.test(cls)) return 'emerald'
  if (/ruby/i.test(t) || /ruby/i.test(cls)) return 'ruby'
  if (/sapphire/i.test(t) || /sapphire/i.test(cls)) return 'sapphire'
  return 'unknown'
}

function parseEncounterTable($, table, lastMethod = 'Standard Walking') {
  const rows = table.find('tr').get().map(tr => $(tr).find('td,th').map((_, c) => clean($(c).text())).get())
  if (!rows.length) return null
  let method = rows[0][0] || 'Wild'
  if (/^(Pokémon|Pokemon)/i.test(method)) method = lastMethod
  const gameRow = rows.find(r => r.some(c => c && /^(Pokémon|Pokemon)/i.test(c) && !/name|type/i.test(c))) || []
  const game = parseGame(gameRow.join(' '), table.attr('class') || '')
  const names = table.find('td.name').map((_, c) => clean($(c).text())).get()
  if (!names.length) return null
  const rateRow = rows.find(r => r.some(c => /%/.test(c))) || []
  const rates = rateRow.filter(c => /%/.test(c))
  let levels = []
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].length && rows[i].every(c => /^level$/i.test(c)) && rows[i + 1]) {
      levels = rows[i + 1]
      break
    }
  }
  const pokemon = names.map((name, i) => ({
    name,
    rate: rates[i] || '',
    level: levels[i] || '',
  }))
  return { method, game, pokemon }
}


function parseTrainerTable($, tb) {
  const rows = tb.find('tr').get()
  const nameRow = rows.find(tr => {
    const first = clean($(tr).find('td').first().text())
    return first && !/Battle Type/i.test(first) && !/^\s*$/.test(first)
  })
  const cells = nameRow ? $(nameRow).find('td').get() : []
  const name = cells.length ? clean($(cells[0]).text()) : 'Trainer'
  const pokemon = cells.slice(1).map(c => clean($(c).text())).filter(Boolean)
  const levels = tb.find('td.level').map((_, c) => clean($(c).text())).get()
  const moveCells = tb.find('td.bor').filter((_, c) => /^\s*Attacks/i.test($(c).text())).get()
  const holdCells = tb.find('td.bor').filter((_, c) => /^\s*Hold Item/i.test($(c).text())).get()
  const splitLines = (cell) => {
    const html = ($(cell).html() || '').replace(/<br\s*\/?>/gi, '\n')
    return clean(html.replace(/<[^>]+>/g, ' ').replace(/\n/g, ' | '))
      .replace(/^Attacks:\s*/i, '').split('|').map(x => clean(x)).filter(x => x && !/^attacks/i.test(x))
  }
  const holdItem = (cell) => clean($(cell).text()).replace(/^Hold Item:\s*/i, '')
  return {
    name,
    pokemon: pokemon.map((p, i) => ({
      name: p,
      level: levels[i] || '',
      moves: splitLines(moveCells[i]),
      held: holdCells[i] ? holdItem(holdCells[i]) : '',
    })),
  }
}

const results = []
let cursor = 0
async function worker() {
  while (cursor < paths.length) {
    const href = paths[cursor++]
    const slug = href.split('/').pop().replace('.shtml', '')
    try {
      const html = await get(BASE + href)
      const $ = cheerio.load(html)
      const header = $('table.tab').first().text()
      const text = clean(header)
      const descMatch = text.match(/(?:Route \d+|[A-Za-z' ]+) is[^]*?(?=Game Anchors|$)/)
      const description = clean(descMatch ? descMatch[0] : text.slice(0, 600))
      const pageTitle = clean($('title').text()).split(' - ').pop().trim()
      const name = pageTitle || (/^route\d+$/.test(slug)
        ? `Route ${slug.replace('route', '')}`
        : slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()))
      const exits = {}
      const head = text.split(/ is (?:a|the|an|located|very|known|seperated|divided)/i)[0] || text.slice(0, 300)
      for (const label of ['North Exit', 'South Exit', 'East Exit', 'West Exit', 'Access To']) {
        const re = new RegExp(`${label}:\\s*([\\s\\S]*?)(?=(?:North|South|East|West|Access To) Exit|(?:North|South|East|West|Access To):|$)`, 'i')
        const m = head.match(re)
        if (m && clean(m[1])) {
          let val = clean(m[1])
          const idx = val.toLowerCase().indexOf(name.toLowerCase(), 2)
          if (idx > 0) val = val.slice(0, idx).trim()
          else if (val.toLowerCase().endsWith(name.toLowerCase())) val = val.slice(0, -name.length).trim()
          val = val.replace(/\s+(?:the|a|an)$/i, '').trim()
          exits[label] = val.slice(0, 120)
        }
      }
      const encounters = []
      let lastMethod = 'Standard Walking'
      $('table.extradextable, table.dextable').each((_, tb) => {
        const e = parseEncounterTable($, $(tb), lastMethod)
        if (e && e.pokemon.length) {
          encounters.push(e)
          if (e.method && !/^(Pokémon|Pokemon)/i.test(e.method)) lastMethod = e.method
        }
      })
      const items = []
      $('table').each((_, tb) => {
        const rows = $(tb).find('tr').get().map(tr => $(tr).find('td,th').map((_, c) => clean($(c).text())).get())
        if (!rows.length || !rows[0].some(c => /^item$/i.test(c)) || !rows[0].some(c => /^method$/i.test(c))) return
        for (const r of rows.slice(1)) {
          if (r[1] && r[2]) items.push({ item: r[1], method: r[2] })
        }
      })
      const trainerDetails = $('table.trainer').map((_, tb) => parseTrainerTable($, $(tb))).get().filter(t => t.name && t.pokemon.length)
      const trainers = [...new Set(trainerDetails.map(t => t.name))]
      const mapSrc = $('img').map((_, im) => $(im).attr('src') || '').get().find(s => /\/maps\//.test(s)) || ''
      results.push({
        slug,
        name,
        description: description.slice(0, 900),
        exits,
        encounters,
        items,
        trainers,
        trainerDetails,
        mapImage: mapSrc ? `/pokearth/maps-kanto/${path.basename(mapSrc)}` : '',
        mapSource: mapSrc ? BASE + mapSrc : '',
        source: BASE + href,
      })
    } catch (e) {
      console.error('failed', slug, e.message)
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker))

results.sort((a, b) => a.slug.localeCompare(b.slug))
fs.writeFileSync(OUT, JSON.stringify(results))
console.log(`wrote ${results.length} locations to ${OUT}`)

const uniqueMaps = [...new Set(results.map(r => r.mapSource).filter(Boolean))]
let saved = 0
for (const url of uniqueMaps) {
  const dest = path.join(MAP_DIR, path.basename(url))
  if (fs.existsSync(dest)) continue
  try {
    const res = await fetch(url)
    if (res.ok) { fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer())); saved++ }
  } catch { /* skip */ }
}
console.log(`downloaded ${saved} map images (${uniqueMaps.length} unique)`)
