// Three small changes to Keystatic's own screens, applied when the site is
// built (and when the dev server bundles Keystatic). Keystatic has no
// setting for any of them, and nothing in node_modules is edited on disk.
//
//  1. Entry lists (News, Publications) can open sorted by a column other
//     than the name. A collection asks for it with `sortedBy()` in
//     ./fields.ts.
//  2. In those lists, a tick-box column (Draft) reads "Yes" or is blank,
//     instead of "true" and "false".
//  3. The "Edit item" dialog of a list (board members, FAQs, patents…) gets
//     a Cancel button beside Done. Cancel closes the dialog and puts the
//     item back as it was when the dialog opened.
//
// Each change replaces one exact piece of Keystatic's code. They were
// written against the version in KEYSTATIC_VERSION. If Keystatic is
// upgraded, or a piece is no longer there, the build stops with a message
// instead of quietly shipping the CMS without the change: re-read the
// Keystatic code, update the pieces below, then update the version.
//
// After editing this file, restart the dev server with `astro dev --force`
// so Keystatic is bundled again.
import { readFileSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const KEYSTATIC_VERSION = '0.6.9';
const KEYSTATIC_DIR = fileURLToPath(new URL('../../node_modules/@keystatic/core/', import.meta.url));
const IN_KEYSTATIC = /[\\/]@keystatic[\\/]core[\\/]dist[\\/][^\\/]+\.js$/;

const PATCHES = [
  {
    name: 'entry lists: opening sort order',
    find: `  let [sortDescriptor, setSortDescriptor] = useState({
    column: SLUG,
    direction: 'ascending'
  });`,
    replace: `  let [sortDescriptor, setSortDescriptor] = useState(() => props.config.collections[props.collection].defaultSort ?? {
    column: SLUG,
    direction: 'ascending'
  });`,
  },
  {
    name: 'entry lists: tick boxes as Yes or blank',
    find: `              if (val == null) {
                val = undefined;
              } else {
                val = val + '';
              }`,
    replace: `              if (val == null) {
                val = undefined;
              } else {
                val = val === true ? 'Yes' : val === false ? '' : val + '';
              }`,
  },
  {
    name: 'edit item dialog: Cancel button',
    find: `    if ($[36] !== formId) {
      t17 = /*#__PURE__*/jsx(ButtonGroup, {
        children: /*#__PURE__*/jsx(Button, {
          form: formId,
          prominence: "high",
          type: "submit",
          children: "Done"
        })
      });`,
    // The condition becomes `true` because the buttons now depend on more
    // than formId; the lines Keystatic keeps after this block still work.
    replace: `    if (true) {
      t17 = /*#__PURE__*/jsxs(ButtonGroup, {
        children: [/*#__PURE__*/jsx(BiomEditCancelItemEdit, {
          element: props.elements[modalState.index],
          onClose: t15
        }), /*#__PURE__*/jsx(Button, {
          form: formId,
          prominence: "high",
          type: "submit",
          children: "Done"
        })]
      });`,
    // Added at the end of the same file. It is created when the dialog
    // opens, so \`before\` is the item as it was at that moment.
    append: `
function BiomEditCancelItemEdit(props) {
  const stringFormatter = useLocalizedStringFormatter(strings);
  const [before] = useState(() => previewPropsToValue(props.element));
  return /*#__PURE__*/jsx(Button, {
    onPress: () => {
      setValueToPreviewProps(before, props.element);
      props.onClose();
    },
    children: stringFormatter.format('cancel')
  });
}
`,
  },
];

function applyPatches(code) {
  for (const patch of PATCHES) {
    if (!code.includes(patch.find)) continue;
    code = code.replace(patch.find, () => patch.replace) + (patch.append ?? '');
  }
  return code;
}

// Run once, before anything is built: every piece must be in Keystatic's
// code exactly once.
function checkPatchesStillFit() {
  const { version } = JSON.parse(readFileSync(`${KEYSTATIC_DIR}package.json`, 'utf8'));
  const where = 'src/cms/keystaticPatches.mjs';
  if (version !== KEYSTATIC_VERSION) {
    throw new Error(
      `${where} was written for @keystatic/core ${KEYSTATIC_VERSION}, but ${version} is installed. Check that each change still fits, then update KEYSTATIC_VERSION.`,
    );
  }
  const files = readdirSync(`${KEYSTATIC_DIR}dist`)
    .filter((name) => name.endsWith('.js'))
    .map((name) => readFileSync(`${KEYSTATIC_DIR}dist/${name}`, 'utf8'));
  for (const patch of PATCHES) {
    const hits = files.reduce((n, code) => n + code.split(patch.find).length - 1, 0);
    if (hits !== 1) {
      throw new Error(`${where}: "${patch.name}" should match Keystatic's code once, but matched ${hits} times.`);
    }
  }
}

/** Vite plugin: add to `vite.plugins` in astro.config.mjs. */
export function keystaticPatches() {
  checkPatchesStillFit();
  return {
    name: 'biomedit-keystatic-patches',
    enforce: 'pre',
    // The dev server bundles Keystatic with esbuild before Vite's own
    // plugins see it, so the same changes are applied there.
    config: () => ({
      optimizeDeps: {
        esbuildOptions: {
          plugins: [
            {
              name: 'biomedit-keystatic-patches',
              setup(build) {
                build.onLoad({ filter: IN_KEYSTATIC }, async (args) => {
                  const code = await readFile(args.path, 'utf8');
                  const patched = applyPatches(code);
                  return patched === code ? undefined : { contents: patched, loader: 'js' };
                });
              },
            },
          ],
        },
      },
    }),
    // The production build.
    transform(code, id) {
      if (!IN_KEYSTATIC.test(id.split('?')[0])) return null;
      const patched = applyPatches(code);
      return patched === code ? null : { code: patched, map: null };
    },
  };
}
