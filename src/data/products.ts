// =============================================================
//  KATALOG PRODUK MELD & CO
//  Koleksi launching: 3 model × 3 warna. Edit nama, harga, deskripsi, link marketplace,
//  dan daftar foto di sini — halaman website ikut berubah otomatis.
//
//  FOTO: simpan foto asli di  asset/images/  lalu import di bawah, contoh:
//        import naraMahogany1 from '../../asset/images/DSCF9542.jpg';
import naraCream1 from '../../asset/images/DSCF9679.jpg';
import naraBlack1 from '../../asset/images/DSCF9807.jpg';
//        dan isi `images` warna itu:  mahogany([naraMahogany1, naraMahogany2])
//        Foto otomatis dikecilkan & diubah ke WebP saat build.
//        Jangan lupa tambahkan nama filenya di .gitignore (baris "!asset/images/NAMA.jpg").
//  Selama `images` masih kosong, website menampilkan placeholder berwarna.
// =============================================================

import type { ImageMetadata } from 'astro';
import type { MarketplaceKey } from './site';

// Foto produk (dari asset/images/)
import naraMahogany1 from '../../asset/images/DSCF9542.jpg';
import bellaBlue1 from '../../asset/images/DSCF0082.jpg';

export type MarketplaceLinks = Partial<Record<MarketplaceKey, string>>;

// Foto bisa berupa import dari asset/images/ (disarankan, otomatis dioptimasi) atau path di public/
export type ProductImage = ImageMetadata | string;

export interface ProductColor {
  name: string;          // nama warna yang tampil
  slug: string;          // dipakai di nama file foto, huruf kecil tanpa spasi
  hex: string;           // warna bulatan swatch
  tone: string;          // warna latar placeholder selama belum ada foto
  images: ProductImage[]; // foto untuk warna ini (foto pertama = foto utama)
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

// Palet warna launching. hex = bulatan swatch, tone = latar placeholder selama foto belum ada.
// Sesuaikan hex dengan warna kain asli kalau perlu.
// Contoh: blue([bellaBlue1]) = warna Blue dengan foto bellaBlue1.
const color = (name: string, slug: string, hex: string, tone: string) =>
  (images: ProductImage[] = []): ProductColor => ({ name, slug, hex, tone, images });

const cream = color('Cream', 'cream', '#EFE4D2', '#E9DDCB');
const mahogany = color('Mahogany', 'mahogany', '#6B3A2E', '#C4A49A');
const black = color('Black', 'black', '#1F1C1B', '#A39C98');
const lilac = color('Lilac', 'lilac', '#B7A7C8', '#D8CFE0');
const blue = color('Blue', 'blue', '#8C9CB4', '#C9D1DD');
const taupe = color('Taupe', 'taupe', '#8E7E70', '#CFC4B8');

const defaultSizes = ['S', 'M', 'L', 'XL'];

const defaultSizeChart = (): SizeRow[] =>
  defaultSizes.map((size) => ({ size, dada: '[cm]', pinggang: '[cm]', panjang: '[cm]', lengan: '[cm]' }));

const base = (
  no: string,
  slug: string,
  name: string,
  summary: string,
  coverTone: string,
  colors: ProductColor[],
): Product => ({
  no,
  slug,
  name,
  price: null,
  summary,
  material: '[Fabric type, composition, and texture.]',
  care: '[Washing and ironing instructions.]',
  modelInfo: '[Model height and the size she is wearing.]',
  coverTone,
  links: { shopee: '', tiktok: '', tokopedia: '' },
  colors,
  sizes: defaultSizes,
  sizeChart: defaultSizeChart(),
});

export const products: Product[] = [
  base('01', 'nara-dress', 'Nara Dress',
    'A mini shirt dress with a clean, tailored cut — polished enough for semi-formal plans, easy enough for a day at the mall.',
    '#E6D8C7', [mahogany([naraMahogany1]), cream([naraCream1]), black([naraBlack1])]),
  base('02', 'bella-dress', 'Bella Dress',
    'A midi dress with a square neckline that softly frames the collarbone — effortlessly put-together from morning to night.',
    '#C9D1DD', [blue([bellaBlue1]), lilac(), taupe()]),
  base('03', 'serena-dress', 'Serena Dress',
    'A midi dress with a side waist tie for a defined silhouette — just tie it and you are ready to go.',
    '#D8CFE0', [lilac(), blue(), taupe()]),
];

// Produk yang ditampilkan di section "Shop the Look" di Home
export const lookbook = {
  productSlug: 'serena-dress',
  colorSlug: 'lilac',
  image: '', // contoh: '/images/lookbook/sore.webp'
  detailImages: ['', ''] as [string, string],
};

export function formatPrice(price: number | null) {
  if (price === null) return 'Rp [PRICE]';
  return 'Rp ' + price.toLocaleString('id-ID');
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
