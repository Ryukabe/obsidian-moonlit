// Moonlit build script
// Compiles src/moonlit.scss -> theme.css (minified, for release)
// and ml.css (unminified, for reading), prepending the Style Settings block
// assembled from src/settings/ via order.txt. If OBSIDIAN_PATH is set in .env,
// theme.css and manifest.json are also copied into your vault for live reload.

const fs = require('fs');
const path = require('path');
const sass = require('sass');

const root = __dirname;
const srcDir = path.join(root, 'src');
const entry = path.join(srcDir, 'moonlit.scss');
const raiseSpecificity = require('./src/raise-specificity');
const settingsDir = path.join(srcDir, 'settings');
const watch = process.argv.includes('--watch');

function loadEnv() {
  const envPath = path.join(root, '.env');
  if (!fs.existsSync(envPath)) return {};
  const env = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !line.trim().startsWith('#')) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return env;
}

function loadSettings() {
  const orderPath = path.join(settingsDir, 'order.txt');
  if (!fs.existsSync(orderPath)) return '';
  const files = fs
    .readFileSync(orderPath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  const chunks = files.map((file) =>
    fs.readFileSync(path.join(settingsDir, file), 'utf8').replace(/\r?\n$/, '')
  );
  return chunks.join('\n').trim() + '\n';
}

function build() {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  const banner =
    `/* ${manifest.name} v${manifest.version} - ${manifest.author}\n` +
    `   MIT License. https://github.com/Ryukabe/obsidian-moonlit */\n`;
  const settings = loadSettings();

  const compiled = (style) => {
    // Sass writes a byte-order mark (compressed) or an @charset rule (expanded) when the output has
    // a non-ASCII character. Both sit in the middle of theme.css (after the banner and the Style
    // Settings block) and break the first rule, which defines the whole palette. So stop the build.
    const css = inlineAssets(raiseSpecificity(sass.compile(entry, { style, loadPaths: [srcDir] }).css));
    const bad = css.match(/[^\x00-\x7F]/);
    if (bad) throw new Error(`Non-ASCII character U+${bad[0].codePointAt(0).toString(16).toUpperCase()} in the compiled CSS. Use an ASCII character (or a CSS escape) instead.`);
    return css;
  };

  // Inline src/assets/moon.svg wherever the stylesheet says url('ML_MOON_SVG').
  const moonSvg = fs.readFileSync(path.join(srcDir, 'assets', 'moon.svg'), 'utf8').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
  const moonUri = 'data:image/svg+xml,' + encodeURIComponent(moonSvg).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%2F/g, '/').replace(/%3A/g, ':');
  const toUri = (svg) => 'data:image/svg+xml,' + encodeURIComponent(svg.replace(/\s+/g, ' ').replace(/> </g, '><').trim()).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%2F/g, '/').replace(/%3A/g, ':');
  const inlineAssets = (css) =>
    css
      .replace(/url\((['"]?)ML_MOON_SVG\1\)/g, () => `url("${moonUri}")`)
      // url('ML_ASSET:icons/name') inlines src/assets/icons/name.svg
      .replace(/url\((['"]?)ML_ASSET:([^'")]+)\1\)/g, (_, _q, name) =>
        `url("${toUri(fs.readFileSync(path.join(srcDir, 'assets', name + '.svg'), 'utf8'))}")`);

  // Compile both outputs before writing either file, so a failed second compile cannot leave
  // theme.css and ml.css out of sync. The Style Settings block is added verbatim.
  const releaseCss = compiled('compressed');
  const readableCss = compiled('expanded');
  fs.writeFileSync(path.join(root, 'theme.css'), banner + settings + releaseCss + '\n');
  fs.writeFileSync(path.join(root, 'ml.css'), banner + settings + readableCss + '\n');

  const dest = loadEnv().OBSIDIAN_PATH;
  if (dest) {
    fs.mkdirSync(dest, { recursive: true });
    fs.copyFileSync(path.join(root, 'theme.css'), path.join(dest, 'theme.css'));
    fs.copyFileSync(path.join(root, 'manifest.json'), path.join(dest, 'manifest.json'));
    console.log(`Built and copied to ${dest}`);
  } else {
    console.log('Built theme.css and ml.css (set OBSIDIAN_PATH in .env to copy into your vault)');
  }
}

function safeBuild() {
  try {
    build();
    return true;
  } catch (err) {
    console.error(err.stack || err.message);
    return false;
  }
}

if (watch) {
  // Watch mode stays alive after a failed build so the next edit can recover it.
  safeBuild();
  let timer;
  fs.watch(srcDir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(safeBuild, 100);
  });
  console.log('Watching src/ for changes...');
} else if (!safeBuild()) {
  // A one-shot build must fail so CI and release workflows cannot publish stale CSS.
  process.exitCode = 1;
}
