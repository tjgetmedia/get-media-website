// Saves every Squarespace photo into public/images/photos/ and switches the site to use them.
//   npm run pull-photos
import { mkdir, writeFile } from 'node:fs/promises'
import { remote } from '../src/data/photos.js'

const out = new URL('../public/images/photos/', import.meta.url)
await mkdir(out, { recursive: true })
let failed = 0
for (const [key, url] of Object.entries(remote)) {
  try {
    const r = await fetch(`${url}?format=2500w`, { headers: { Accept: 'image/jpeg' } })
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    const type = r.headers.get('content-type') || ''
    if (!type.startsWith('image/')) throw new Error(`not an image (${type})`)
    const buf = Buffer.from(await r.arrayBuffer())
    await writeFile(new URL(`${key}.jpg`, out), buf)
    console.log(`saved  ${key}  ${(buf.length / 1024).toFixed(0)} KB`)
  } catch (e) {
    failed++
    console.error(`FAILED ${key}: ${e.message}`)
  }
}
if (failed) {
  console.error(`\n${failed} photo(s) failed, so the site still loads from Squarespace. Run this again.`)
  process.exit(1)
}
await writeFile(
  new URL('../src/data/photo-source.js', import.meta.url),
  '// Set by `npm run pull-photos`: photos are served from public/images/photos/.\nexport const local = true\n'
)
console.log('\nAll photos saved. The site no longer needs Squarespace. Commit and push.')
