// Contract checks on the built site: run after `astro build` (npm test does both).
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = p => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8')
let failures = 0
const check = (name, fn) => {
  try { fn(); console.log(`ok   ${name}`) } catch (e) { failures++; console.error(`FAIL ${name}\n     ${e.message}`) }
}
const has = (html, s, where) => assert.ok(html.includes(s), `${where} is missing: ${s}`)
const lacks = (html, s, where) => assert.ok(!html.includes(s), `${where} still contains: ${s}`)

const en = read('en/index.html')
const id = read('id/index.html')
const posts = readdirSync(new URL('../src/content/blog/', import.meta.url)).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3))

check('EN landing has the approved copy and sections', () => {
  for (const s of ['We build systems. We ship them.', 'You own them.', 'Our services', "Systems we&#39;ve shipped",
    'Zafdoz.ai', 'Rangka OS', 'Vela', 'One line, four stations', 'Top reads from the studio', 'Frequently asked questions',
    'id="services"', 'id="work"', 'id="process"', 'id="blog"', 'id="faq"', 'id="contact"', 'id="stage"', 'id="globe"'])
    has(en, s, 'en/index.html')
})

check('ID landing is translated', () => {
  for (const s of ['lang="id"', 'Kami bangun sistemnya.', 'Anda yang memiliki.', 'Layanan kami', 'Sistem yang sudah kami rilis',
    'Satu jalur, empat stasiun', 'Pertanyaan yang sering diajukan', 'Ceritakan apa yang sedang Anda bangun.'])
    has(id, s, 'id/index.html')
  lacks(id, 'Our services', 'id/index.html')
})

check('old landing copy and team/testimonial sections are gone', () => {
  for (const html of [en, id]) for (const s of ['AI &amp; Product Engineering Studio</title>', 'Build the product system your market is waiting for.',
    'mega-nav-panel', 'hero-media-shell', 'capability-map', 'testimonial', 'Testimonial'])
    lacks(html, s, 'landing')
})

check('landing links to the blog pages, not the old site', () => {
  has(en, 'href="/en/blog/"', 'en/index.html'); has(id, 'href="/id/blog/"', 'id/index.html')
  lacks(en, 'studio.saga.co.id/en/blog', 'en/index.html')
  for (const slug of posts.slice(0, 1)) has(en, `/en/blog/`, 'en/index.html')
})

check('language switch and hreflang are wired', () => {
  has(en, 'hreflang="id" href="https://studio.saga.co.id/id/"', 'en/index.html')
  has(en, 'href="/id/" hreflang="id" data-setlang="id"', 'en/index.html')
  has(id, 'href="/en/" hreflang="en" data-setlang="en"', 'id/index.html')
})

check('blog list pages exist in both languages', () => {
  const l = read('en/blog/index.html'), li = read('id/blog/index.html')
  has(l, 'Notes on building, shipping and handing over.', 'en/blog'); has(li, 'Catatan tentang membangun', 'id/blog')
  for (const slug of posts) { has(l, `/en/blog/${slug}/`, 'en/blog'); has(li, `/id/blog/${slug}/`, 'id/blog') }
  lacks(li, 'http-equiv="refresh"', 'id/blog')
})

check('every post has an EN and ID detail page', () => {
  for (const slug of posts) for (const lang of ['en', 'id']) {
    const p = `${lang}/blog/${slug}/index.html`
    assert.ok(existsSync(new URL(`../dist/${p}`, import.meta.url)), `${p} not built`)
    const html = read(p)
    has(html, 'class="prose"', p); has(html, 'class="toc"', p)
    lacks(html, 'http-equiv="refresh"', p)
    if (lang === 'id') { has(html, `rel="canonical" href="https://studio.saga.co.id/en/blog/${slug}/"`, p); has(html, 'Artikel ini ditulis dalam bahasa Inggris.', p) }
  }
})

check('root page redirects by saved choice, country, then browser', () => {
  const root = read('index.html')
  for (const s of ['localStorage.getItem', 'saga-lang', 'cdn-cgi/trace', 'Asia\\/(Jakarta']) has(root, s, 'index.html')
})

check('brand icons are published', () => {
  for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'site.webmanifest', 'og-image.png'])
    assert.ok(existsSync(new URL(`../dist/${f}`, import.meta.url)), `${f} missing`)
})

if (failures) { console.error(`\n${failures} check(s) failed`); process.exit(1) }
console.log('\nall landing contract checks passed')
