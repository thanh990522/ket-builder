// One folder per original book number, shared by GitHub Pages and the classroom.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { completePack, packFiles, packTests } from '../data/pack.js'

export const defaultLibrary = resolve('data/pet/tests')

export function publishedTests(root = defaultLibrary) {
  const entries = new Map()
  if (!existsSync(root)) return entries
  for (const number of readdirSync(root)) {
    const directory = join(root, number)
    if (!statSync(directory).isDirectory()) continue
    const item = packTests[Number(number) - 1]
    if (!item || number !== String(item.test - 11)) throw new Error('Thư mục đề PET không hợp lệ: ' + directory)
    const pack = JSON.parse(readFileSync(join(directory, 'pack.json'), 'utf8'))
    if (!completePack(pack) || pack.level !== 'PET' || pack.number !== Number(number)) {
      throw new Error('Nội dung không khớp với ' + item.title)
    }
    for (const file of new Set(packFiles(pack))) {
      const path = join(directory, file)
      if (!existsSync(path) || !statSync(path).isFile() || !statSync(path).size) {
        throw new Error(item.title + ' thiếu ' + file)
      }
    }
    entries.set(item.test, { pack, directory })
  }
  return entries
}
