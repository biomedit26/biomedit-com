// Editors type ™ as a plain character in the CMS. The site's hand-written
// copy sets it as <sup>™</sup> (see the `sup` rule in src/styles/global.css),
// so this wraps it the same way when CMS markdown is rendered. ® is left
// as typed, as it is across the site. Limited to the folders named in `include` so
// existing News posts render exactly as before.
const MARKS = /(™)/;

function wrapMarks(node, insideSup) {
  if (!node.children) return;
  const inSup = insideSup || node.tagName === 'sup';
  node.children = node.children.flatMap((child) => {
    if (child.type !== 'text' || inSup || !MARKS.test(child.value)) {
      wrapMarks(child, inSup);
      return [child];
    }
    return child.value
      .split(MARKS)
      .filter(Boolean)
      .map((part) =>
        MARKS.test(part)
          ? { type: 'element', tagName: 'sup', properties: {}, children: [{ type: 'text', value: part }] }
          : { type: 'text', value: part },
      );
  });
}

export function rehypeTrademarkSup({ include = [] } = {}) {
  return (tree, file) => {
    const filePath = String(file?.path ?? '');
    if (!include.some((folder) => filePath.includes(folder))) return;
    wrapMarks(tree, false);
  };
}
