// Local, single-browser mode for GitHub Pages. No accounts or simulated server authority.
import { mergeProgress, previousDatabase, readStored, learnerList, changeLearner, learningKey } from './progress'
import { practices, gradePractice, practiceSolutions } from '../data/practice'
import ketPractice from '../data/practice/answers.json'
import petPractice from '../data/pet/practice/answers.json'
import { boosters, gradeBooster, boosterScore, petTests, testParts, gradeTest } from '../data/booster.js'
import ketBooster from '../data/booster/answers.json'
import petBooster from '../data/pet/booster/answers.json'
import { grade } from '../data/keys.js'
import { lessons, evaluateLesson } from '../data/grammar.js'
import { levelOf } from '../data/levels.js'
import { homeworkURL, parseHomework } from './sharing'

const practiceAnswers = { ...ketPractice, ...petPractice }
const boosterAnswers = { ...ketBooster, ...petBooster }
const catalog = [
  ...Array.from({ length: 8 }, (_, i) => ({
    id: i + 1, test: i + 1, title: 'Practice Test ' + (i + 1), kind: 'test', open: true,
  })),
  ...petTests.map(({ id, test, title }) => ({ id, test, title, kind: 'test', open: true })),
  ...Object.entries(lessons).map(([activity, { id, title, book }]) => ({
    id: Number(activity), lesson: id, title, kind: 'lesson', skill: 'Grammar', open: true, exercises: book.parts.length,
  })),
  ...Object.values(practices).map(({ id, title, skill }) => ({
    id, title, skill, kind: 'practice', open: true,
  })),
  ...Object.values(boosters).map(({ id, title, skill }) => ({
    id, title, skill, kind: 'booster', open: true,
  })),
]
const newId = () => crypto.randomUUID().replaceAll('-', '')
function check(ok, message) {
  if (!ok) throw new Error(message)
}

// Pin this tab to its learner. The last chosen profile is the default in new tabs.
let activeId = 1
let connection
function database() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const path = location.pathname.replace(/\/index\.html$/, '/')
    const request = indexedDB.open('keyup:' + path, 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore('class')
      request.result.createObjectStore('voice')
    }
    request.onsuccess = async () => {
      const db = request.result
      try {
        const previous = await previousDatabase()
        if (previous && !(await readStored(db, 'class', 'learning'))?.importedPrevious) {
          const data = await readStored(previous, 'class', 'learning')
          if (data) await access((current) => {
            // Another tab could have completed the import during the reads above.
            if (current.importedPrevious) return {}
            mergeProgress(current, data)
            return { write: true }
          }, false, db)
        }
        activeId = learnerList(await readStored(db, 'class', 'learners')).active
        resolve(db)
      } catch (error) {
        reject(error)
      }
    }
    request.onerror = () => reject(new Error('Hãy cho phép trình duyệt lưu dữ liệu rồi tải lại trang.'))
  })
  return connection
}

// Changes from tabs on the same device are serialized in a single IndexedDB transaction.
// Voice files have a separate store so refreshing the dashboard never reads audio into memory.
async function access(update, voice = false, connectionOverride) {
  const db = connectionOverride || await database()
  return new Promise((resolve,reject) => {
    const tx = db.transaction(voice ? ['class', 'voice'] : ['class'], 'readwrite')
    const store = tx.objectStore('class')
    const id = connectionOverride ? 1 : activeId
    const key = learningKey(id)
    const roster = store.get('learners')
    const read = store.get(key)
    let result
    read.onsuccess = () => {
      try {
        const data = read.result || { tasks: [], saved: [], attempts: [] }
        const changed = expire(data)
        const list = learnerList(roster.result)
        const learner = list.people.find(p => p.id === id)
        check(learner, 'Hãy tải lại trang để chọn hồ sơ.')
        result = update(data, voice ? tx.objectStore('voice') : null, learner, list)
        if (changed || result.write) store.put(data, key)
        if (result.learners) store.put(result.learners, 'learners')
      } catch (error) {
        tx.abort()
        reject(error)
      }
    }
    tx.onabort = () => reject(new Error('Không thể lưu vào trình duyệt. Kiểm tra dung lượng trống.'))
    tx.oncomplete = () => {
      if (result.learners) activeId = result.learners.active
      resolve(result.value)
    }
  })
}

function mark(a) {
  if (a.kind === 'practice') return gradePractice(a.activity, a.answers, practiceAnswers)
  if (a.kind === 'booster') return gradeBooster(boosterAnswers[-a.activity], a.answers)
  if (a.kind === 'lesson') return evaluateLesson(a.activity, a.answers)
  return a.test > 8 ? gradeTest(a.test, a.skill, a.answers, boosterAnswers) : grade(a.test, a.skill, a.answers)
}

function finish(a, when) {
  const results = Object.values(mark(a))
  a.finished = when
  a.correct = results.filter(v => v.ok).length
  a.total = results.length
}

function expire(data) {
  let changed = false
  for (const a of data.attempts) {
    const limit = Math.min(a.expires || Infinity, a.deadline || Infinity)
    if (!a.finished && Date.now() >= limit) {
      finish(a, limit)
      changed = true
    }
  }
  return changed
}

function dashboard(data, learner, list) {
  return {
    now: Date.now(), user: { ...learner, role: 'local' }, learners: list.people, saved: data.saved,
    known: data.known || [],
    activities: [...catalog, ...data.tasks], tracks: [],
    attempts: data.attempts.map(({ answers, ...a }) => ({
      ...a, ...boosterScore(a, () => mark({ ...a, answers })), answered: Object.values(answers).filter(Boolean).length,
    })),
  }
}

function details(a) {
  const practice = practices[a.activity]
  const { script, sample } = a.finished && a.kind === 'booster' ? boosterAnswers[-a.activity] :
    a.finished && practice?.track ? { script: boosterAnswers[-practice.booster].script } : {}
  const samples = a.finished && a.kind === 'practice' ? practiceSolutions(a.activity, practiceAnswers).map(s => s.sample) : undefined
  const result = a.finished ? mark(a) : undefined
  const more = { samples, script, sample }
  if (a.finished && a.test > 8) {
    const solutions = testParts(a.test, a.skill).map(({ unit }) => boosterAnswers[-unit.id])
    Object.assign(more, { scripts: solutions.map(x => x.script), samples: solutions.map(x => x.sample) })
  }
  return { ...a, ...boosterScore({ ...a, result }, mark), ...more, book: lessons[a.activity]?.book, now: Date.now(), result }
}

function saveTask(data, task) {
  const old = data.tasks.find(t => t.id === task.id)
  if (old) {
    check(homeworkURL(old, location.href) === homeworkURL(task, location.href),
      'Liên kết đã bị thay đổi. Hãy xin lại liên kết ban đầu.')
    return false
  }
  data.tasks.push(task)
  return true
}

function handle(path, body, data, voice, learner, list) {
  const [action, key, part] = path.split('/')
  const now = Date.now()
  if (action === 'state') return { value: dashboard(data, learner, list) }
  if (action === 'learner') return { learners: changeLearner(list, learner.id, body, newId), value: {} }
  if (action === 'word') {
    const known = new Set(data.known)
    if (body.known) known.add(body.card)
    else known.delete(body.card)
    data.known = [...known]
    return { write: true, value: {} }
  }
  if (action === 'homework') {
    const hash = body.hash ?? new URL(homeworkURL({ ...body, id: newId() }, location.href)).hash
    const task = parseHomework(hash)
    check(task, 'Thiếu thông tin bài tập.')
    if (!body.hash) check(!task.deadline || task.deadline > now, 'Hãy chọn hạn nộp trong tương lai.')
    return { write: saveTask(data, task), value: task }
  }
  if (action === 'save') {
    data.saved = data.saved.filter(n => n !== Number(key))
    if (body.saved) data.saved.push(Number(key))
    return { write: true, value: {} }
  }
  if (action === 'start') {
    const activity = [...catalog, ...data.tasks].find(t => String(t.id) === key)
    check(activity, 'Không tìm thấy bài.')
    const { id, kind, test, title, minutes, deadline } = activity
    const skill = kind === 'test' ? body.skill : activity.skill
    const current = data.attempts.find(a => a.activity === id && a.skill === skill &&
      (kind === 'homework' || !a.finished))
    if (current) return { value: details(current) }
    check(!deadline || deadline > now, 'Đã hết hạn nộp bài.')
    const a = {
      id: newId(), activity: id, user: learner.id, kind, title, test, skill, deadline, started: now,
      expires: minutes ? now + minutes * 60000 : null, revision: 0, answers: {}, recordings: [],
    }
    data.attempts.unshift(a)
    return { write: true, value: details(a) }
  }
  const a = data.attempts.find(t => t.id === key)
  check(a, 'Không tìm thấy bài làm trên trình duyệt này.')
  if (action === 'voice') {
    check(!a.finished && (levelOf(a) === 'PET' ? /^S[123]$/ : /^S[12]$/).test(part), 'Không thể lưu bản ghi.')
    check(body?.type.startsWith('audio/') && body.size <= 25 * 1024 * 1024, 'Chọn tệp âm thanh tối đa 25 MB.')
    voice.put(body, key + ':' + part)
    if (!a.recordings.includes(part)) a.recordings.push(part)
    return { write: true, value: {} }
  }
  if (action === 'attempt' && (!body || a.finished)) return { value: details(a) }
  check(body?.revision === a.revision, 'Bài đã thay đổi ở cửa sổ khác. Hãy tải lại trang.')
  if (action === 'check') {
    const prefix = (a.kind === 'practice' ? 'P' : 'G') + part + '_'
    return { value: Object.fromEntries(Object.entries(mark(a)).filter(([id]) => id.startsWith(prefix))) }
  }
  check(action === 'attempt', 'Chức năng này cần máy chủ lớp học.')
  a.answers = body.answers
  a.revision++
  if (body.submit) finish(a, now)
  return { write: true, value: a.finished ? details(a) : { revision: a.revision } }
}

export async function request(path, body) {
  if (path === 'word') {
    const { validWordChange } = await import('../data/vocabulary.js')
    check(validWordChange(body), 'Thẻ từ không hợp lệ.')
  }
  if (path.startsWith('voice/') && !body) {
    const db = await database()
    const [,id,part] = path.split('/')
    const owns = await access(data => ({ value: data.attempts.some(a => a.id === id && a.recordings.includes(part)) }))
    check(owns, 'Không tìm thấy bản ghi trong hồ sơ này.')
    const key = id + ':' + part
    const recording = await readStored(db, 'voice', key)
    if (recording) return recording
    const previous = await previousDatabase()
    return previous && readStored(previous, 'voice', key)
  }
  const result = await access((...args) => handle(path, body, ...args), path.startsWith('voice/'))
  if (result?.finished && result.test && result.test <= 8 && ['all', 'Listening', 'Speaking'].includes(result.skill)) {
    const {default: scripts} = await import('../data/scripts.json')
    result.scripts = scripts.slice((result.test - 1) * 7, result.test * 7)
  }
  return result
}
