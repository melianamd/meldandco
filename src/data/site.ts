// =============================================================
//  PENGATURAN UMUM WEBSITE MELD & CO
//  Semua teks & link yang sering diganti ada di file ini.
// =============================================================

export const site = {
  name: 'Meld & Co',
  tagline: 'Dress yang tenang, untuk hari-harimu.',
  description:
    'Meld & Co — dress dengan potongan sederhana, bahan yang jatuh lembut, dan warna-warna bumi yang mudah dipadukan. Belanja melalui marketplace resmi kami.',

  // Teks kecil di bar paling atas
  announcement: 'Tersedia di Shopee & TikTok Shop — pilih model favoritmu untuk membeli',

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
} as const;

export type MarketplaceKey = keyof typeof site.marketplaces;

// Pertanyaan yang tampil di Home & halaman Cara Order
export const faqs: { q: string; a: string }[] = [
  {
    q: 'Bagaimana cara order?',
    a: 'Pilih model dan warna di website ini, klik tombol marketplace (Shopee, TikTok Shop, atau Tokopedia), lalu selesaikan checkout di sana seperti biasa.',
  },
  {
    q: 'Bagaimana memilih ukuran yang pas?',
    a: 'Bandingkan lingkar dada dan panjang di size chart dengan dress favoritmu di rumah. Masih ragu? Tanya kami lewat WhatsApp, kami bantu pilihkan.',
  },
  {
    q: 'Apakah bisa tukar ukuran?',
    a: '[Tulis kebijakan tukar ukuran / retur di sini.]',
  },
  {
    q: 'Berapa lama pengiriman?',
    a: '[Tulis estimasi waktu proses pesanan dan kota asal pengiriman di sini.]',
  },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
