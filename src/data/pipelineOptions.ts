// The fixed choices on a pipeline card: focus area and species. One list,
// read by the CMS dropdowns (src/cms/pipeline.ts), the filters on the
// Pipeline page (PipelineTracker.astro) and Home's pipeline rows.
// Adding a focus area or species is a code change, because each one also
// needs a colour or a filter.

export const focusAreas = [
  { value: 'infectious-disease', label: 'Infectious Disease', color: 'teal' },
  { value: 'chronic-disease', label: 'Chronic Disease', color: 'amber' },
  { value: 'sustainability', label: 'Sustainability', color: 'green' },
] as const;

export const speciesOptions = [
  { value: 'poultry', label: 'Poultry' },
  { value: 'swine', label: 'Swine' },
  { value: 'cattle', label: 'Cattle' },
  { value: 'cats', label: 'Cats' },
  { value: 'dogs', label: 'Dogs' },
] as const;

export type FocusArea = (typeof focusAreas)[number]['value'];
export type Species = (typeof speciesOptions)[number]['value'];

/** The grid always has six stage columns. */
export const STAGE_COUNT = 6;

export const speciesLabel = (value: Species) => speciesOptions.find((s) => s.value === value)!.label;
