// =============================================================
//  PENGATURAN UMUM WEBSITE MELD & CO
//  Semua teks & link yang sering diganti ada di file ini.
// =============================================================

export const site = {
  name: 'Meld & Co',
  tagline: 'Effortless today, timeless always.',
  description:
    'Meld & Co — effortless, timeless dresses for semi-formal events and everyday outings. Shop through our official marketplace stores.',

  // Teks kecil di bar paling atas
  announcement: 'Available on Shopee & TikTok Shop — pick your favorite style to shop',

  // Nomor WhatsApp format internasional TANPA tanda + dan spasi, contoh: 6281234567890
  whatsapp: '6282195521251',

  // Link toko di tiap marketplace (halaman toko, bukan produk).
  // Link per produk diisi di src/data/products.ts
  marketplaces: {
    shopee: { label: 'Shopee', url: 'https://shopee.co.id/' },
    tiktok: { label: 'TikTok Shop', url: 'https://www.tiktok.com/' },
    tokopedia: { label: 'Tokopedia', url: 'https://www.tokopedia.com/' },
  },

  socials: {
    instagram: 'https://www.instagram.com/',
    tiktok: 'https://www.tiktok.com/',
  },

  // Isi dengan Measurement ID Google Analytics 4 (contoh: G-ABC123XYZ) untuk melacak klik tombol marketplace.
  // Biarkan kosong '' kalau belum dipakai.
  ga4Id: '',

  // Tampilkan bagian "About Meld & Co" & "Our Story" di beranda, plus menu & tombol Our Story.
  // Untuk memunculkan lagi: ubah jadi true, DAN ganti nama file
  // src/pages/_our-story.astro  →  src/pages/our-story.astro  (hapus garis bawah di depan).
  showStory: false,
} as const;

export type MarketplaceKey = keyof typeof site.marketplaces;

// Pertanyaan yang tampil di Home & halaman Cara Order
export const faqs: { q: string; a: string }[] = [
  {
    q: 'How do I order?',
    a: 'Choose a style and color on this website, tap a marketplace button (Shopee, TikTok Shop, or Tokopedia), then check out there as usual.',
  },
  {
    q: 'How do I find the right size?',
    a: 'Compare the bust and length in our size chart with a dress you already love. Still unsure? Message us on WhatsApp and we will help you choose.',
  },
  {
    q: 'Can I exchange for a different size?',
    a: '[Write your size exchange / return policy here.]',
  },
  {
    q: 'How long does shipping take?',
    a: '[Write your order processing time and shipping origin city here.]',
  },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
