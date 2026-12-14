// Groups a team member can belong to, shown as the label above their name
// on /team. One list shared by the CMS dropdown (keystatic.config.tsx),
// the content schema (src/content/config.ts) and the page, so they can't
// drift apart. To add a group, add a line here.
export const teamGroups = [
  { label: 'Research', value: 'research' },
  { label: 'Product Development', value: 'product-development' },
  { label: 'Computational Sciences', value: 'computational-sciences' },
  { label: 'Regulatory', value: 'regulatory' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Operations', value: 'operations' },
] as const;

export type TeamGroup = (typeof teamGroups)[number]['value'];

export const teamGroupLabel = (value: string) => teamGroups.find((g) => g.value === value)?.label ?? value;
