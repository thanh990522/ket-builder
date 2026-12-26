// Practice tests that the learner loaded from pack files. They stay in this browser, in a database of their own,
// and all learners of the browser share them.
import { readPack, packTests } from '../data/pack.js'
import { pages } from './common'

export const packs = new Map()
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
  const stored = () => database().then((db) => db.transaction('packs').objectStore('packs'))
  const tests = await answer((await stored()).getAllKeys())
  for (const test of [...packs.keys()]) if (!tests.includes(test)) forget(test)
  for (const test of tests) if (!packs.has(test)) packs.set(test, await answer((await stored()).get(test)))
}
export async function addPack(file) {
  const { pack, files } = await readPack(file)
  const { test, title } = packTests[pack.number - 1]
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
  await change((papers, store) => {
    store.delete(whole(test))
    papers.delete(test)
  })
  forget(test)
}

// Pictures and recordings get their addresses before the paper is shown.
export async function openPack(test) {
  if ([...links.keys()].some((name) => name.startsWith(test + '/'))) return
  const store = (await database()).transaction('files').objectStore('files')
  const [names, blobs] = await Promise.all([answer(store.getAllKeys(whole(test))), answer(store.getAll(whole(test)))])
  names.forEach((name, i) => links.set(name, URL.createObjectURL(blobs[i])))
}
export const packFile = (attempt, name) =>
  pages ? links.get(attempt.test + '/' + name) : '/api/pack/' + attempt.id + '/' + name
