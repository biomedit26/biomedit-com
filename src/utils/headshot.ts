import type { ImageMetadata } from 'astro';

// Headshots are resized at build into two sizes: 640px covers cards and
// the profile page on most screens, 1280px covers high-density phones
// where a card spans the full width. Originals smaller than a size are
// served at their own width and never scaled up.
const TARGET_WIDTHS = [640, 1280];

/** How wide each kind of headshot is shown, for the browser to pick a size. */
export const HEADSHOT_SIZES = {
  // 4-column grid on /team, dropping to 3, 2, then 1 column.
  card: '(max-width: 420px) 100vw, (max-width: 700px) 50vw, (max-width: 900px) 33vw, 300px',
  // 5-column grid on /board-of-directors, dropping to 3, 2, then 1 column.
  board: '(max-width: 420px) 100vw, (max-width: 600px) 50vw, (max-width: 900px) 33vw, 240px',
  // Fixed-width portrait on /leadership/<slug>.
  profile: '320px',
};

/** Props to spread onto <Image> for a headshot. */
export function headshotProps(image: ImageMetadata, sizes: string) {
  const widths = TARGET_WIDTHS.filter((w) => w < image.width);
  if (widths.length < TARGET_WIDTHS.length) widths.push(image.width);
  // A small original has only one size to offer, so there's nothing to choose from.
  if (widths.length === 1) return { src: image, width: widths[0] };
  return { src: image, width: widths[0], widths, sizes };
}
