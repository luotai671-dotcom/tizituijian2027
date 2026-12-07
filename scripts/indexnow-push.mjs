import fs from 'node:fs'
import path from 'node:path'

const HOST = '2027tizitj.homes'
const INDEXNOW_KEY = '0366070addd09fe40c2c96cb715d1a68'
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

const sitemapPath = fs.existsSync('.vitepress/dist/sitemap.xml')
  ? path.resolve('.vitepress/dist/sitemap.xml')
  : path.resolve('sitemap.xml')

if (!fs.existsSync(sitemapPath)) {
  console.error('Error: sitemap.xml not found. Run build first.')
  process.exit(1)
}

const xml = fs.readFileSync(sitemapPath, 'utf8')
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())

if (urlList.length === 0) {
  console.error('Error: No <loc> URLs found in sitemap.xml.')
  process.exit(1)
}

console.log(`Loaded ${urlList.length} URLs from ${sitemapPath}`)

const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList: urlList.slice(0, 10000),
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})

const body = await res.text()
console.log(`IndexNow HTTP Status: ${res.status}`)
if (body) console.log('Response:', body)

if (res.status !== 200 && res.status !== 202) {
  console.warn('Warning: IndexNow returned non-200/202 status (expected if domain is not yet publicly serving keyLocation).')
}
