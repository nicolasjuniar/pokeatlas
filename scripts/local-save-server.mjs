// Tiny helper used while archiving GameFAQs pages from the authenticated browser.
// Accepts { kind, file, source } and copies an exported browser download into public/gamefaqs/.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve('public/gamefaqs')
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Headers', 'content-type')
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return }
  if (req.method !== 'POST' || !['/copy', '/save'].includes(req.url)) { res.writeHead(404); res.end('not found'); return }
  let body = ''
  req.on('data', c => { body += c })
  req.on('end', () => {
    try {
      const { kind, file, source, content } = JSON.parse(body)
      if (!['guides', 'maps'].includes(kind) || !/^[a-z0-9-]+\.txt$/.test(file)) throw new Error('invalid request')
      fs.mkdirSync(path.join(ROOT, kind), { recursive: true })
      const dest = path.join(ROOT, kind, file)
      if (req.url === '/copy') fs.copyFileSync(source, dest)
      else fs.writeFileSync(dest, content, 'utf8')
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: true, file: dest }))
    } catch (e) {
      res.writeHead(400, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: String(e) }))
    }
  })
}).listen(4174, () => console.log('local save server on http://localhost:4174'))
