// Replaces most !important with higher selector specificity, as Obsidian's review asks.
// An :not(#id) adds ID weight without changing what matches. Geometry keeps !important,
// because Obsidian sets those as inline styles, which no selector can beat.
const postcss = require('postcss');
const parser = require('postcss-selector-parser');

const KEEP = /^(width|height|min-.*|max-.*|top|left|right|bottom|inset|position|transform|translate)$/;
const BOOST = ':not(#ml-boost)';

const boost = parser((root) => {
  root.each((selector) => {
    // Add it at the end of the first compound, before any pseudo-element
    const stop = selector.nodes.find(
      (n) => n.type === 'combinator' || (n.type === 'pseudo' && /^::|^:(before|after)$/.test(n.value))
    );
    const not = parser.pseudo({ value: BOOST });
    if (stop) selector.insertBefore(stop, not);
    else selector.append(not);
  });
});

module.exports = (css) => {
  const tree = postcss.parse(css);
  tree.walkRules((rule) => {
    if (rule.parent.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return;
    const strong = rule.nodes.filter((n) => n.type === 'decl' && n.important && !KEEP.test(n.prop));
    if (!strong.length) return;
    // Splitting a :has() rule would repeat the :has(), so raise the whole rule instead
    if (rule.selector.includes(':has(')) {
      rule.selector = boost.processSync(rule.selector);
      strong.forEach((decl) => (decl.important = false));
      return;
    }
    const copy = rule.clone({ selector: boost.processSync(rule.selector) });
    copy.removeAll();
    strong.forEach((decl) => {
      const moved = decl.clone();
      moved.important = false;
      copy.append(moved);
      decl.remove();
    });
    rule.after(copy);
    if (!rule.nodes.length) rule.remove();
  });
  return tree.toString();
};
