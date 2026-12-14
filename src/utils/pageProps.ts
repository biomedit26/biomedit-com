// Maps CMS field groups onto the props the shared modules already take,
// so each page passes `{...introProps(page.intro)}` instead of repeating
// the conversion.
import { inlineText, linkAttrs, richParagraphs } from './richText';

type Button = { label?: string | null; link?: string | null };

/** A button with a blank label or link isn't shown. */
export const shows = (b: Button | undefined): b is { label: string; link: string } => Boolean(b?.label && b?.link);

/** Props for <IntroLead>: eyebrow, heading, paragraphs. */
export const introProps = (intro: { eyebrow?: string | null; heading: string; body: string }) => ({
  eyebrow: intro.eyebrow ?? '',
  heading: inlineText(intro.heading),
  paragraphs: richParagraphs(intro.body),
});

/** Props for <ModuleBlueText>, the closing band: heading, optional line, one or two buttons. */
export const closingProps = (c: { heading: string; body?: string | null; button: Button; secondButton?: Button }) => ({
  heading: c.heading,
  paragraphs: c.body ? [inlineText(c.body)] : [],
  ...(shows(c.button) ? { ctaLabel: c.button.label, ctaHref: c.button.link, ctaTarget: linkAttrs(c.button.link).target } : {}),
  ...(shows(c.secondButton) ? { secondaryCtaLabel: c.secondButton.label, secondaryCtaHref: c.secondButton.link } : {}),
});
