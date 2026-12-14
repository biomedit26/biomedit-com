// Helpers for images uploaded through the CMS. They live in src/assets
// and are resized at build, so an editor's large original never reaches
// a visitor at full size.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/**
 * Props to spread onto <Image>: one file per target width (never larger
 * than the original), and `sizes` telling the browser how wide the image
 * is shown so it can pick. A small original gets a single file.
 */
export function responsiveProps(image: ImageMetadata, sizes: string, targetWidths = [800, 1600]) {
  const widths = targetWidths.filter((w) => w < image.width);
  if (widths.length < targetWidths.length) widths.push(image.width);
  if (widths.length === 1) return { src: image, width: widths[0] };
  return { src: image, width: widths[0], widths, sizes };
}

/** A resized image as a plain URL, for components that take `src` as a string. */
export async function resizedSrc(image: ImageMetadata, maxWidth = 1200) {
  // PNGs here are illustrations and diagrams with fine lines and type:
  // keep their quality higher than a photo needs.
  const quality = image.format === 'png' ? 92 : undefined;
  return (await getImage({ src: image, width: Math.min(maxWidth, image.width), quality })).src;
}

/** A page's share image (og:image) as a URL: 1200px JPEG, which every link-preview service reads. */
export async function shareImageSrc(image: ImageMetadata | null | undefined) {
  if (!image) return undefined;
  return (await getImage({ src: image, width: Math.min(1200, image.width), format: 'jpg' })).src;
}
