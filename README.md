# Meld & Co — Website Brand

Website katalog + brand storytelling untuk Meld & Co. Dibangun dengan **Astro 7 + Tailwind CSS 4**, tanpa backend dan tanpa database. Semua data produk ada di satu file, pembelian diarahkan ke marketplace.

## Menjalankan di komputer

Butuh **Node.js 22 atau lebih baru** (cek dengan `node -v`).

```bash
cd D:\PROJECT\meldandco
npm install
npm run dev
```

Buka `http://localhost:4321` di browser. Setiap kali file disimpan, halaman otomatis ter-refresh.

Untuk membuat versi siap upload: `npm run build` (hasilnya ada di folder `dist/`), lalu cek dengan `npm run preview`.

## Struktur folder

```
src/
  data/
    site.ts        ← nama brand, nomor WhatsApp, link marketplace & sosmed, FAQ, GA4
    products.ts    ← 5 model × 5 warna: nama, harga, deskripsi, foto, size chart, link
  pages/
    index.astro            ← Home
    koleksi/[slug].astro   ← halaman detail produk (otomatis 1 halaman per model)
    cerita.astro           ← Cerita Kami
    cara-order.astro       ← Cara Order, Panduan Ukuran, FAQ
    404.astro
  components/      ← Header, Footer, kartu produk, tombol marketplace, dll.
  styles/global.css ← warna & font brand (bagian @theme)
public/
  images/products/ ← simpan foto produk di sini
  favicon.svg, og-image.jpg, robots.txt
```

## Yang perlu diisi sebelum online

1. **`src/data/site.ts`**: nomor WhatsApp (format `628xxxxxxxxxx`), link toko Shopee / TikTok Shop / Tokopedia, link Instagram & TikTok, jawaban FAQ yang masih dalam [kurung siku].
2. **`src/data/products.ts`**: untuk tiap model isi `name`, `price` (angka, contoh `349000`), `summary`, `material`, `care`, `modelInfo`, `links` (link listing produk di tiap marketplace), nama & hex warna asli, dan angka `sizeChart`.
3. **Teks cerita brand** di `src/pages/cerita.astro` dan section Cerita Kami di `src/pages/index.astro` (cari teks dalam [kurung siku]).
4. **`astro.config.mjs`** dan **`public/robots.txt`**: ganti `https://meldandco.id` dengan domain asli.
5. **`public/og-image.jpg`**: ganti dengan foto brand ukuran 1200×630 px (muncul saat link dibagikan di WA/IG/FB).

## Menambahkan foto

1. Ekspor foto ke **WebP**, sisi panjang sekitar **1600 px**, ukuran file idealnya di bawah 300 KB.
2. Simpan per model, contoh: `public/images/products/model-01/cream-1.webp`, `cream-2.webp`, `mocha-1.webp`, dst.
3. Tulis path-nya di `products.ts` pada warna yang sesuai:
   ```ts
   { name: 'Cream', slug: 'cream', hex: '#EFE4D2', tone: '#E9DDCB',
     images: ['/images/products/model-01/cream-1.webp', '/images/products/model-01/cream-2.webp'] },
   ```
   Foto pertama jadi foto utama dan cover kartu di Home. Selama `images` kosong, tampil placeholder berwarna.
4. Foto hero, cerita, dan lookbook: isi variabel `heroImage` / `storyImages` di `src/pages/index.astro` dan `lookbook` di `products.ts`.

## Link marketplace per warna

Kalau di marketplace **satu listing berisi semua warna**, cukup isi `links` di level produk. Kalau **tiap warna punya listing sendiri**, isi `links` di warna tersebut. Tombol beli otomatis berganti saat pembeli memilih warna.

Link ke warna tertentu juga bisa dibagikan langsung, contoh: `/koleksi/model-02/?warna=dusty-mauve`.

## Melacak klik tombol beli

Isi `ga4Id` di `site.ts` dengan Measurement ID Google Analytics 4. Klik tombol marketplace terkirim sebagai event `marketplace_click`, dan klik WhatsApp sebagai `whatsapp_click`, lengkap dengan nama marketplace, model, dan warna.

## Deploy (gratis)

**Vercel** atau **Netlify**: push folder ini ke GitHub, lalu import repo-nya. Build command `npm run build`, output folder `dist`. Setelah itu hubungkan domain sendiri dari dashboard.

**Cloudflare Pages** juga bisa dengan pengaturan yang sama.
