// The pages an alert bar can be limited to: one list, read by the CMS
// (Site-wide → Alert bar) and by the layout that shows the bar. A page
// matches when its address is one of `paths` or sits under one (so News
// covers every article). Adding a page here is all it takes.
export const alertPages = [
  { value: 'home', label: 'Home', paths: ['/'] },
  { value: 'about', label: 'About', paths: ['/about'] },
  { value: 'team', label: 'Our Team (and leadership profiles)', paths: ['/team', '/leadership'] },
  { value: 'board', label: 'Board of Directors', paths: ['/board-of-directors'] },
  { value: 'science', label: 'Our Platform', paths: ['/science'] },
  { value: 'publications', label: 'Publications and Patents', paths: ['/publications'] },
  { value: 'pipeline', label: 'Pipeline', paths: ['/pipeline'] },
  { value: 'products', label: 'Products', paths: ['/products'] },
  { value: 'investors', label: 'Investors & Partners', paths: ['/investors-partners'] },
  { value: 'news', label: 'News (the list and every article)', paths: ['/news'] },
  { value: 'careers', label: 'Careers', paths: ['/careers'] },
  { value: 'contact', label: 'Contact us', paths: ['/contact-us'] },
  { value: 'faqs', label: 'FAQs', paths: ['/faqs'] },
  { value: 'legal', label: 'Legal pages (Legal, Privacy Policy, Cookies, Compliance)', paths: ['/legal', '/privacy-policy', '/cookies', '/compliance'] },
] as const;

export type AlertPage = (typeof alertPages)[number]['value'];

/** True when `pathname` is one of the chosen pages (or under one). */
export function alertShowsOn(pathname: string, chosen: readonly string[]) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return alertPages
    .filter((page) => chosen.includes(page.value))
    .some((page) => page.paths.some((p) => (p === '/' ? path === '/' : path === p || path.startsWith(`${p}/`))));
}
