// Only publish the standalone map, its linked credits, and the asset licenses.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = join(root, 'public')
const files = ['index.html', 'style.css', 'icons.js', 'app.js', 'sync.js', 'map.js', 'README.md']

for (const folder of ['assets', 'assets/fonts', 'data']) {
  for (const entry of readdirSync(join(root, folder), { withFileTypes: true })) {
    const allowed = folder === 'data' ? /\.js$/ : /\.(jpg|png|svg|ttf|woff2|webp)$|-LICENSE\.txt$/
    if (entry.isFile() && !entry.name.startsWith('.') && allowed.test(entry.name)) {
      files.push(join(folder, entry.name))
    }
  }
}

mkdirSync(output, { recursive: true })
// Fail before deploying a stale or accidentally added file from a previous build.
const publish = new Set(files.map((name) => join(output, name)))
for (const file of readdirSync(output, { recursive: true, withFileTypes: true })) {
  if (file.isDirectory() || file.name.startsWith('.')) continue
  const path = join(file.parentPath, file.name)
  if (!file.isFile() || !publish.has(path)) {
    throw new Error('Unexpected file in generated public directory: ' + path)
  }
}

for (const file of files) {
  const target = join(output, file)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(join(root, file), target)
}

console.log('Prepared ' + files.length + ' files for Firebase Hosting.')
