// GitHub Pages serves the root of main. Only the generated entry and site/ are replaced.
import { build } from 'vite'
import { readFile, writeFile, unlink, copyFile } from 'node:fs/promises'

await build({
  root: 'web',
  mode: 'pages',
  base: './',
  build: { outDir: '../site', emptyOutDir: true },
})
const entry = await readFile('site/index.html', 'utf8')
await writeFile('index.html', entry.replaceAll('"./assets/', '"./site/assets/'))
await unlink('site/index.html')
await copyFile('node_modules/@fontsource/be-vietnam-pro/LICENSE', 'site/font-license.txt')
