// Published tests use ordinary image and audio URLs. Older browser-only tests stay available
// for review and study without copying or deleting the learner's local files.
import { readPack, packTests, packFiles } from '../data/pack.js'
import { pages } from './common'

export const packs = new Map()
const published = new Map()
export const isPublished = test => published.has(test)
export const allPublished = () => published.size === packTests.length
export function registerTest(pack) {
  const { test } = packTests[pack.number - 1]
  published.set(test, './data/pet/tests/' + pack.number + '/')
  packs.set(test, pack)
}
const links = new Map()
const whole = (test) => IDBKeyRange.bound(test + '/', test + '/\uffff')
const answer = (request) => new Promise((resolve, reject) => {
  request.onsuccess = () => resolve(request.result)
  request.onerror = () => reject(request.error)
})

let connection
function database() {
  connection ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('keyup-packs:' + location.pathname.replace(/\/index\.html$/, '/'), 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore('packs')
      request.result.createObjectStore('files')
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(new Error('Hãy cho phép trình duyệt lưu dữ liệu rồi tải lại trang.'))
  })
  return connection
}
async function change(update) {
  const db = await database()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['packs', 'files'], 'readwrite')
    update(tx.objectStore('packs'), tx.objectStore('files'))
    tx.oncomplete = resolve
    tx.onabort = () => reject(new Error('Không lưu được gói đề. Kiểm tra dung lượng trống của thiết bị.'))
  })
}
function forget(test) {
  packs.delete(test)
  for (const [name, link] of links) if (name.startsWith(test + '/')) {
    URL.revokeObjectURL(link)
    links.delete(name)
  }
}

// Another tab may have loaded or removed a pack.
export async function syncPacks() {
  if (allPublished()) return
  const stored = () => database().then((db) => db.transaction('packs').objectStore('packs'))
  const tests = await answer((await stored()).getAllKeys())
  for (const test of [...packs.keys()]) if (!isPublished(test) && !tests.includes(test)) forget(test)
  for (const test of tests) if (!packs.has(test)) packs.set(test, await answer((await stored()).get(test)))
}
export async function addPack(file) {
  const { pack, files } = await readPack(file)
  const { test, title } = packTests[pack.number - 1]
  if (isPublished(test)) throw new Error(title + ' đã có sẵn trên website.')
  await change((papers, store) => {
    store.delete(whole(test))
    for (const [name, blob] of files) store.put(blob, test + '/' + name)
    papers.put(pack, test)
  })
  forget(test)
  packs.set(test, pack)
  // Ask the browser not to clear the packs and the progress when space runs low.
  navigator.storage?.persist?.().catch(() => {})
  return { title, test }
}
export async function removePack(test) {
  if (isPublished(test)) throw new Error('Đề có sẵn trên website.')
  await change((papers, store) => {
    store.delete(whole(test))
    papers.delete(test)
  })
  forget(test)
}

// Recovery for devices which still have the files, but no longer have the source ZIP.
// Only include material from the packs database, never learner profiles, answers or voice recordings.
export async function backupPack(test) {
  const pack = packs.get(test)
  if (!pack || isPublished(test)) throw new Error('Không tìm thấy đề riêng trên thiết bị này.')
  const { zipSync, strToU8 } = await import('fflate')
  const files = { 'pack.json': strToU8(JSON.stringify(pack)) }
  const store = (await database()).transaction('files').objectStore('files')
  await Promise.all([...new Set(packFiles(pack))].map(async name => {
    const blob = await answer(store.get(test + '/' + name))
    if (!blob) throw new Error('Bản lưu thiếu ' + name)
    files[name] = new Uint8Array(await blob.arrayBuffer())
  }))
  return new Blob([zipSync(files, { level: 0 })], { type: 'application/zip' })
}

// Pictures and recordings get their addresses before the paper is shown.
export async function openPack(test) {
  if (isPublished(test)) return
  if ([...links.keys()].some((name) => name.startsWith(test + '/'))) return
  const store = (await database()).transaction('files').objectStore('files')
  const [names, blobs] = await Promise.all([answer(store.getAllKeys(whole(test))), answer(store.getAll(whole(test)))])
  names.forEach((name, i) => links.set(name, URL.createObjectURL(blobs[i])))
}
export function packFile(attempt, name) {
  if (!pages) return '/api/pack/' + attempt.id + '/' + name
  if (isPublished(attempt.test)) return published.get(attempt.test) + encodeURIComponent(name)
  return links.get(attempt.test + '/' + name)
}
