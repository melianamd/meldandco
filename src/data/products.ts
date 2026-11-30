// =============================================================
//  KATALOG PRODUK MELD & CO
//  5 model × 5 warna. Edit nama, harga, deskripsi, link marketplace,
//  dan daftar foto di sini — halaman website ikut berubah otomatis.
//
//  FOTO: simpan di  public/images/products/<slug-model>/
//        lalu tulis path-nya di `images`, contoh:
//        images: ['/images/products/model-01/cream-1.webp', '/images/products/model-01/cream-2.webp']
//  Selama `images` masih kosong, website menampilkan placeholder berwarna.
// =============================================================

import type { MarketplaceKey } from './site';

export type MarketplaceLinks = Partial<Record<MarketplaceKey, string>>;

export interface ProductColor {
  name: string;          // nama warna yang tampil
  slug: string;          // dipakai di nama file foto, huruf kecil tanpa spasi
  hex: string;           // warna bulatan swatch
  tone: string;          // warna latar placeholder selama belum ada foto
  images: string[];      // foto untuk warna ini (foto pertama = foto utama)
  links?: MarketplaceLinks; // isi HANYA jika warna ini punya listing marketplace sendiri
}

export interface SizeRow {
  size: string;
  dada: string;
  pinggang: string;
  panjang: string;
  lengan: string;
}

export interface Product {
  no: string;
  slug: string;
  name: string;
  price: number | null;  // contoh: 349000. null = tampil "Rp [HARGA]"
  summary: string;
  material: string;
  care: string;
  modelInfo: string;
  coverTone: string;
  links: MarketplaceLinks; // link listing produk ini di tiap marketplace
  colors: ProductColor[];
  sizes: string[];
  sizeChart: SizeRow[];
}

// Palet warna contoh — ganti nama/hex sesuai warna kain asli tiap model
const defaultColors = (): ProductColor[] => [
  { name: 'Cream', slug: 'cream', hex: '#EFE4D2', tone: '#E9DDCB', images: [] },
  { name: 'Mocha', slug: 'mocha', hex: '#7A5A48', tone: '#C2A692', images: [] },
  { name: 'Dusty Mauve', slug: 'dusty-mauve', hex: '#B4939A', tone: '#D5BDC0', images: [] },
  { name: 'Sage', slug: 'sage', hex: '#A3A88E', tone: '#C8CBB7', images: [] },
  { name: 'Espresso', slug: 'espresso', hex: '#3B2F2A', tone: '#A8978C', images: [] },
];

const defaultSizes = ['S', 'M', 'L', 'XL'];

const defaultSizeChart = (): SizeRow[] =>
  defaultSizes.map((size) => ({ size, dada: '[cm]', pinggang: '[cm]', panjang: '[cm]', lengan: '[cm]' }));

const base = (no: string, coverTone: string): Product => ({
  no,
  slug: `model-${no}`,
  name: `[Nama Model ${no}]`,
  price: null,
  summary: '[Deskripsi singkat: siluet, jenis bahan, dan momen yang cocok untuk memakainya.]',
  material: '[Jenis kain, komposisi, dan tekstur.]',
  care: '[Cara mencuci dan menyetrika.]',
  modelInfo: '[Tinggi model dan ukuran yang dipakai di foto.]',
  coverTone,
  links: { shopee: '', tiktok: '', tokopedia: '' },
  colors: defaultColors(),
  sizes: defaultSizes,
  sizeChart: defaultSizeChart(),
});

export const products: Product[] = [
  base('01', '#E6D8C7'),
  base('02', '#D8C2C3'),
  base('03', '#CDB4A2'),
  base('04', '#D9D3C2'),
  base('05', '#E2CFC6'),
];

// Produk yang ditampilkan di section "Shop the Look" di Home
export const lookbook = {
  productSlug: 'model-02',
  colorSlug: 'dusty-mauve',
  image: '', // contoh: '/images/lookbook/sore.webp'
  detailImages: ['', ''] as [string, string],
};

export function formatPrice(price: number | null) {
  if (price === null) return 'Rp [HARGA]';
  return 'Rp ' + price.toLocaleString('id-ID');
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
