const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const fail = (message) => {
  console.error(`Validation failed: ${message}`);
  process.exitCode = 1;
};

const order = read('src/settings/order.txt')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'));
const settings = order.map((file) => read(path.join('src/settings', file))).join('\n');
const ids = [...settings.matchAll(/^\s*id:\s*([\w-]+)\s*$/gm)].map((match) => match[1]);
const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
if (duplicates.length) fail(`duplicate Style Settings IDs: ${duplicates.join(', ')}`);

for (const file of ['theme.css', 'ml.css']) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) {
    fail(`${file} is missing; run npm run build first`);
    continue;
  }
  const css = fs.readFileSync(fullPath, 'utf8');
  if (/[^\x00-\x7F]/.test(css)) fail(`${file} contains non-ASCII characters`);
  for (const id of ids) {
    if (!css.includes(`id: ${id}`)) {
      fail(`${file} is missing Style Settings entry ${id}; run npm run build`);
      break;
    }
  }
}

const readme = read('README.md');
for (const match of readme.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
  const target = match[1].split(/[?#]/, 1)[0];
  if (/^https?:\/\//i.test(target) || target.startsWith('<')) continue;
  if (!fs.existsSync(path.resolve(root, target))) fail(`README image does not exist: ${target}`);
}

if (!process.exitCode) console.log(`Moonlit validation passed (${ids.length} unique Style Settings IDs).`);
