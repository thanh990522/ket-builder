import { learnerName } from '../data/learner.js'

// The GitHub Pages repository was renamed on the same origin. Keep the former
// database intact, including the voice blobs, which can be read on demand.
export function mergeProgress(current, previous) {
  const missing = (existing, old) => {
    const ids = new Set(existing.map((item) => item.id))
    return old.filter((item) => !ids.has(item.id))
  }
  current.saved = [...new Set([...current.saved, ...previous.saved])]
  current.tasks.push(...missing(current.tasks, previous.tasks))
  current.attempts.push(...missing(current.attempts, previous.attempts))
  current.attempts.sort((a, b) => b.started - a.started)
  current.importedPrevious = true
}

export function readStored(db, store, key) {
  return new Promise((resolve, reject) => {
    const request = db.transaction(store).objectStore(store).get(key)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

let previousConnection
export function previousDatabase() {
  if (location.origin !== 'https://thanh990522.github.io' ||
      !/^\/ket-builder\/(index\.html)?$/.test(location.pathname)) return null
  if (!previousConnection) previousConnection = new Promise((resolve, reject) => {
    const request = indexedDB.open('keyup:/gia-huy/')
    // Abort creation on a first visit, including in browsers without databases().
    request.onupgradeneeded = () => {
      request.transaction.abort()
      resolve(null)
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  return previousConnection
}

// The original profile keeps the historical key, including any imported attempts.
export const learningKey = id => id === 1 ? 'learning' : 'learning:' + id

export function learnerList(stored) {
  return stored || { active: 1, people: [{ id: 1, name: '' }] }
}

export function changeLearner(list, current, { action, name, id }, createId) {
  if (action === 'switch') {
    if (!list.people.some(person => person.id === id)) throw new Error('Không tìm thấy hồ sơ.')
    return { ...list, active: id }
  }
  if (!['rename', 'add'].includes(action)) throw new Error('Thao tác không hợp lệ.')
  const next = learnerName(name)
  const creating = action === 'add'
  if (list.people.some(p => (creating || p.id !== current) &&
      p.name.toLocaleLowerCase('vi') === next.toLocaleLowerCase('vi'))) {
    throw new Error('Tên này đã có trên trình duyệt. Hãy chọn hồ sơ đó hoặc nhập tên khác.')
  }
  const active = creating ? createId() : current
  const person = { id: active, name: next }
  const people = creating ? [...list.people, person] : list.people.map(p => p.id === active ? person : p)
  return { active, people }
}
