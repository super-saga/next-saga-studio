import type { Lang } from './site'

/** Strings for the shared chrome, contact form and blog pages. */
export const ui = {
  en: {
    'meta.title': 'Saga Tekno Studio — AI & product engineering studio',
    'meta.desc': 'Production software and AI systems for founders and operating teams in Southeast Asia, built in focused sprints and handed over in full.',
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'lang.label': 'Language',
    'contact.title': "Tell us what you're building.",
    'contact.d': 'We reply within one business day with a concrete next step.',
    'contact.note': 'No pitch deck needed',
    'contact.or': 'Prefer email?',
    'f.name': 'Name', 'f.email': 'Work email', 'f.need': 'What do you need?', 'f.msg': 'Context',
    'p.name': 'Budi Santoso', 'p.email': 'budi@company.com',
    'p.msg': 'What outcome do you need, what exists today, and what is blocking you?',
    'f.pick': 'Choose one',
    'f.needs': ['Applied AI', 'Product build (web or mobile)', 'Backend and platform', 'Product strategy', 'Venture co-build', 'Something else'],
    'f.send': 'Send project brief',
    'f.sending': 'Sending…',
    'f.privacy': 'We only use this to reply to you.',
    'f.ok.t': 'Brief received.',
    'f.ok.d': "We'll reply within one business day.",
    'f.mail': 'Your email app will open with the brief filled in.',
    'blog.kicker': 'Saga journal',
    'blog.h1': 'Notes on building, shipping and handing over.',
    'blog.lede': 'What we learn delivering production software and AI systems for teams in Southeast Asia.',
    'blog.all': 'All',
    'blog.count': 'articles',
    'blog.feat': 'Featured',
    'blog.read': 'Read article',
    'blog.empty': 'No articles in this category yet.',
    'blog.back': 'All articles',
    'blog.by': 'By',
    'blog.toc': 'On this page',
    'blog.share': 'Share',
    'blog.copy': 'Copy link',
    'blog.copied': 'Link copied',
    'blog.more': 'Keep reading',
    'blog.langnote': '',
    'blog.side.t': 'Building something like this?',
    'blog.side.d': 'We scope, build and hand over production systems in weeks.',
    'min': 'min read',
  },
  id: {
    'meta.title': 'Saga Tekno Studio — Studio AI & rekayasa produk',
    'meta.desc': 'Software produksi dan sistem AI untuk founder dan tim operasional di Asia Tenggara, dibangun dalam sprint yang fokus lalu diserahkan sepenuhnya.',
    'nav.home': 'Beranda',
    'nav.menu': 'Menu',
    'lang.label': 'Bahasa',
    'contact.title': 'Ceritakan apa yang sedang Anda bangun.',
    'contact.d': 'Kami membalas dalam satu hari kerja dengan langkah konkret berikutnya.',
    'contact.note': 'Tidak perlu pitch deck',
    'contact.or': 'Lebih suka email?',
    'f.name': 'Nama', 'f.email': 'Email kerja', 'f.need': 'Apa yang Anda butuhkan?', 'f.msg': 'Konteks',
    'p.name': 'Budi Santoso', 'p.email': 'budi@perusahaan.com',
    'p.msg': 'Hasil apa yang Anda butuhkan, apa yang sudah ada, dan apa yang menghambat?',
    'f.pick': 'Pilih satu',
    'f.needs': ['AI terapan', 'Bangun produk (web atau mobile)', 'Backend dan platform', 'Strategi produk', 'Co-build venture', 'Lainnya'],
    'f.send': 'Kirim ringkasan proyek',
    'f.sending': 'Mengirim…',
    'f.privacy': 'Data ini hanya kami pakai untuk membalas Anda.',
    'f.ok.t': 'Ringkasan diterima.',
    'f.ok.d': 'Kami akan membalas dalam satu hari kerja.',
    'f.mail': 'Aplikasi email Anda akan terbuka dengan ringkasan yang sudah terisi.',
    'blog.kicker': 'Jurnal Saga',
    'blog.h1': 'Catatan tentang membangun, merilis, dan menyerahkan software.',
    'blog.lede': 'Pelajaran dari mengerjakan software produksi dan sistem AI untuk tim di Asia Tenggara.',
    'blog.all': 'Semua',
    'blog.count': 'artikel',
    'blog.feat': 'Unggulan',
    'blog.read': 'Baca artikel',
    'blog.empty': 'Belum ada artikel di kategori ini.',
    'blog.back': 'Semua artikel',
    'blog.by': 'Oleh',
    'blog.toc': 'Di halaman ini',
    'blog.share': 'Bagikan',
    'blog.copy': 'Salin tautan',
    'blog.copied': 'Tautan tersalin',
    'blog.more': 'Bacaan lainnya',
    'blog.langnote': 'Artikel ini ditulis dalam bahasa Inggris.',
    'blog.side.t': 'Sedang membangun yang serupa?',
    'blog.side.d': 'Kami merumuskan, membangun, dan menyerahkan sistem produksi dalam hitungan minggu.',
    'min': 'menit baca',
  },
} as const

export type UiKey = keyof typeof ui.en
export const useUi = (lang: Lang) => <K extends UiKey>(k: K) => ui[lang][k] as (typeof ui.en)[K]

/** Indonesian summaries for the English articles (used on /id/ cards). */
export const idExcerpt: Record<string, string> = {
  'ai-builds-faster-humans-ship-correctly': 'AI mempercepat setiap tahap pembangunan. Review manusia tetap jadi gerbang sebelum apa pun dirilis.',
  'choosing-the-right-tech-stack-for-your-startup': 'Pilih stack yang tim Anda bisa rekrut, kembangkan, dan ambil alih. Jangan mulai dengan microservices.',
  'what-bankable-tech-means-for-sea-founders': 'Sistem baru layak investasi kalau berjalan di lingkungan nyatanya: koneksi tidak stabil, jalur pembayaran lokal, aturan data, dan WhatsApp.',
  'from-discovery-to-production-in-weeks': 'Timeline enam sampai sepuluh minggu: discovery yang tuntas, arsitektur sebelum kode, kunci cakupan, lalu serah terima.',
  'why-ownership-transfer-is-the-hardest-part': 'Proyek baru benar-benar selesai saat tim Anda bisa menjalankannya sendiri. Dokumentasi dan tes yang membuatnya mungkin.',
}

/** Short English summaries for cards (the frontmatter excerpts are long). */
export const enShort: Record<string, string> = {
  'ai-builds-faster-humans-ship-correctly': 'AI speeds up every build phase. A human review is still the gate before anything ships.',
  'choosing-the-right-tech-stack-for-your-startup': 'Pick a stack your team can hire for, iterate on and take over. Skip microservices on day one.',
  'what-bankable-tech-means-for-sea-founders': 'A system is bankable when it works where it is deployed: patchy connectivity, local payment rails, data rules and WhatsApp.',
  'from-discovery-to-production-in-weeks': 'A six-to-ten-week timeline: settled discovery, architecture before code, scope lock and handover.',
  'why-ownership-transfer-is-the-hardest-part': 'A project is delivered only when your team can run it alone. The docs and tests that make that possible.',
}

const catId: Record<string, string> = { Strategy: 'Strategi', Process: 'Proses', Engineering: 'Engineering' }
export const catLabel = (lang: Lang, c: string) => (lang === 'id' ? catId[c] ?? c : c)

const months = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
}
const short = { en: (m: string) => m.slice(0, 3), id: (m: string) => (m === 'Agustus' ? 'Agu' : m.slice(0, 3)) }
/** "15 Sep 2025" / "20 Okt 2025"; long form spells the month out. */
export const fmtDate = (lang: Lang, d: Date, long = false) => {
  const m = months[lang][d.getUTCMonth()]
  return `${d.getUTCDate()} ${long ? m : short[lang](m)} ${d.getUTCFullYear()}`
}

export const minutes = (readTime: string) => readTime.match(/\d+/)?.[0] ?? readTime

export const summary = (lang: Lang, slug: string, fallback: string) =>
  (lang === 'id' ? idExcerpt[slug] : enShort[slug]) ?? fallback
