// Extract only the paper and its referenced media. Never publish the source ZIP or classroom data.
import { mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { readPack, packTests } from '../data/pack.js'
import { defaultLibrary, publishedTests } from './pet-library.mjs'

const inputs = process.argv.slice(2)
if (!inputs.length) throw new Error('Chọn các tệp ZIP của đề PET cần đưa lên web.')
await mkdir(defaultLibrary, { recursive: true })
const existing = await readdir(defaultLibrary)
const work = await mkdtemp(join(defaultLibrary, '.staging-'))
try {
  const staged = new Set()
  for (const file of inputs) {
    const { pack, files } = await readPack(new Blob([await readFile(file)]))
    if (existing.includes(String(pack.number))) throw new Error('Đã có gói đề PET ' + pack.number)
    if (staged.has(pack.number)) throw new Error('Trùng số gói đề PET ' + pack.number)
    staged.add(pack.number)
    const dir = join(work, String(pack.number))
    await mkdir(dir)
    await writeFile(join(dir, 'pack.json'), JSON.stringify(pack) + '\n')
    for (const [name, blob] of files) await writeFile(join(dir, name), new Uint8Array(await blob.arrayBuffer()))
  }
  // Check every input before exposing any of them. Never overwrite an existing test.
  publishedTests(work)
  for (const number of staged) {
    const name = String(number)
    await rename(join(work, name), join(defaultLibrary, name))
    console.log('Đã thêm ' + packTests[number - 1].title)
  }
} finally {
  await rm(work, { recursive: true, force: true })
}
