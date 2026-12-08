// Mengubah foto produk jadi URL siap pakai.
// - Foto hasil import dari asset/images/ dikecilkan ke `width` dan diubah ke WebP.
// - Path biasa (string, dari folder public/) dipakai apa adanya.
import { getImage } from 'astro:assets';
import type { ProductImage } from '../data/products';

export async function imageSrc(img: ProductImage, width: number): Promise<string> {
  if (typeof img === 'string') return img;
  const result = await getImage({ src: img, width: Math.min(width, img.width), format: 'webp', quality: 80 });
  return result.src;
}
