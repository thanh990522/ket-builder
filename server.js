import { publishedTests } from './scripts/pet-library.mjs'
import { validWordChange } from './data/vocabulary.js'
import { driveID, listFolder, downloadTrack } from './drive.js'
import express from 'express'
import { DatabaseSync } from 'node:sqlite'
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync, readdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { practices, gradePractice, practiceSolutions } from './data/practice.js'
import { boosters, boosterParts, gradeBooster, boosterScore, petTests, testParts, gradeTest } from './data/booster.js'
import { levelOf } from './data/levels.js'
import { packTests, missingPack, readPack, packPapers, packFiles, packSolutions, gradePack } from './data/pack.js'
import { grade } from './data/keys.js'
import { learnerName } from './data/learner.js'

import { lessons, evaluateLesson } from './data/grammar.js'

const read = (file) => JSON.parse(readFileSync(resolve('data', file)))
const practiceAnswers = { ...read('practice/answers.json'), ...read('pet/practice/answers.json') }
const boosterAnswers = { ...read('booster/answers.json'), ...read('pet/booster/answers.json') }
const recordings = read('listening.json')
const scripts = read('scripts.json')
const app = express()
const root = resolve(process.env.DATA_DIR || '.local')
mkdirSync(root, { recursive: true, mode: 0o700 })
const db = new DatabaseSync(root + '/classroom.db')
db.exec(`
  PRAGMA journal_mode=WAL;
  PRAGMA foreign_keys=ON;
  CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY, name TEXT, login TEXT UNIQUE, hash TEXT, role TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user INTEGER REFERENCES users, expires INTEGER);
  CREATE TABLE IF NOT EXISTS activities(
    id INTEGER PRIMARY KEY, kind TEXT, title TEXT, test INTEGER, skill TEXT DEFAULT 'all',
    open INTEGER, deadline INTEGER, minutes INTEGER DEFAULT 0, content TEXT DEFAULT '',
    pdf TEXT, student INTEGER REFERENCES users
  );
  CREATE TABLE IF NOT EXISTS attempts(
    id INTEGER PRIMARY KEY, user INTEGER REFERENCES users, activity INTEGER REFERENCES activities,
    skill TEXT, started INTEGER, expires INTEGER, finished INTEGER, answers TEXT DEFAULT '{}',
    correct INTEGER, total INTEGER, feedback TEXT DEFAULT '', revision INTEGER DEFAULT 0
  );
  CREATE UNIQUE INDEX IF NOT EXISTS active ON attempts(user,activity,skill) WHERE finished IS NULL;
  CREATE TABLE IF NOT EXISTS known_words(
    user INTEGER REFERENCES users, card TEXT NOT NULL, PRIMARY KEY(user,card)
  );
  CREATE TABLE IF NOT EXISTS bookmarks(user INTEGER REFERENCES users, activity INTEGER REFERENCES activities,
    PRIMARY KEY(user,activity));
  CREATE TABLE IF NOT EXISTS recordings(attempt INTEGER REFERENCES attempts, part TEXT, type TEXT, path TEXT,
    PRIMARY KEY(attempt,part));
`)
const get = (sql, ...args) => db.prepare(sql).get(...args)
const all = (sql, ...args) => db.prepare(sql).all(...args)
const run = (sql, ...args) => db.prepare(sql).run(...args)
const token = () => randomBytes(24).toString('hex')
function hash(password, salt = token()) {
  return salt + ':' + scryptSync(password, salt, 64).toString('hex')
}
if (!get("SELECT id FROM users WHERE role='admin'")) {
  const password = process.env.ADMIN_PASSWORD || randomBytes(15).toString('base64url')
  if (!process.env.ADMIN_PASSWORD) {
    writeFileSync(root + '/admin-password.txt', password + '\n', { mode: 0o600 })
  }
  run("INSERT INTO users(name,login,hash,role) VALUES('Giáo viên','admin',?,'admin')", hash(password))
}
for (let i = 1; i <= 8; i++) {
  run(
    "INSERT OR IGNORE INTO activities(id,kind,title,test,open) VALUES(?,'test',?,?,1)",
    i,
    'Practice Test ' + i,
    i,
  )
}
function addTest({ id, title, test }) {
  run("INSERT OR IGNORE INTO activities(id,kind,title,test,open) VALUES(?,'test',?,?,1)", id, title, test)
}
petTests.forEach(addTest)
// Their first name now belongs to the tests of the pack files.
petTests.forEach(({ id, title }) => run('UPDATE activities SET title=? WHERE id=? AND title=?', title, id, title.replace('Booster', 'Practice')))
// Classroom overrides are private. Never write them into the public library.
const published = publishedTests(process.env.PET_LIBRARY_DIR)
const packs = new Map()
const packFolder = (test) => root + '/pack-' + test
for (const item of packTests) {
  const file = packFolder(item.test) + '/pack.json'
  if (existsSync(file)) packs.set(item.test, JSON.parse(readFileSync(file)))
  else if (published.has(item.test)) packs.set(item.test, published.get(item.test).pack)
  else continue
  addTest(item)
}
for (const [id, l] of Object.entries(lessons)) {
  run(
    "INSERT OR IGNORE INTO activities(id,kind,title,skill,open) VALUES(?,'lesson',?,'Grammar',1)",
    Number(id),
    l.title,
  )
}
for (const { id, title, skill } of Object.values(boosters)) {
  run(
    "INSERT OR IGNORE INTO activities(id,kind,title,skill,open) VALUES(?,'booster',?,?,1)",
    id, title, skill,
  )
}
for (const { id, title, skill } of Object.values(practices)) {
  run("INSERT OR IGNORE INTO activities(id,kind,title,skill,open) VALUES(?,'practice',?,?,1)", id, title, skill)
}
function check(condition, message, status = 400) {
  if (!condition) throw Object.assign(new Error(message), { status })
}
const lacksPack = ({ test }) => test > 11 && !packs.has(test)
// Only for tests above 11.
function packOf(test) {
  check(packs.has(test), missingPack(test), 409)
  return packs.get(test)
}
function session(req, res, user) {
  const id = token()
  run('DELETE FROM sessions WHERE token=? OR expires<=?', req.token, Date.now())
  run('INSERT INTO sessions VALUES (?,?,?)', id, user, Date.now() + 30 * 86400000)
  res.cookie('keyup', id, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 30 * 86400000,
    secure: req.secure || req.headers['x-forwarded-proto'] === 'https',
  })
  req.token = id
}
app.disable('x-powered-by')
// Otherwise /api/Admin/… would reach the routes of the teacher without the check below.
app.enable('case sensitive routing')
app.use(
  '/api',
  (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    if (req.method !== 'GET') check(req.get('X-KeyUp') === '1', 'Yêu cầu không hợp lệ.', 403)
    req.token = req.headers.cookie?.match(/(?:^|;\s*)keyup=([a-f0-9]{48})/)?.[1] || ''
    req.user = get(
      'SELECT id,name,login,role FROM users JOIN sessions ON users.id=sessions.user WHERE token=? AND expires>?',
      req.token,
      Date.now(),
    )
    if (!req.user && req.path === '/state') {
      const id = run("INSERT INTO users(role) VALUES('guest')").lastInsertRowid
      run('UPDATE users SET name=? WHERE id=?', 'Học sinh ' + id, id)
      session(req, res, id)
      req.user = get('SELECT id,name,login,role FROM users WHERE id=?', id)
    }
    check(req.user, 'Phiên đã hết hạn. Hãy tải lại trang.', 401)
    if (req.path.startsWith('/admin/')) check(req.user.role === 'admin', 'Cần tài khoản giáo viên.', 403)
    next()
  },
  express.json({ limit: '350kb' }),
)

app.post('/api/learner', (req, res) => {
  check(req.user.role !== 'admin' && req.body?.action === 'rename', 'Chỉ người học được đổi tên của mình.', 403)
  let name
  try {
    name = learnerName(req.body.name)
  } catch (err) {
    return res.status(400).json({ error: err.message })
  }
  run('UPDATE users SET name=? WHERE id=?', name, req.user.id)
  res.json({})
})

app.post('/api/account', (req, res) => {
  const { action, password, name } = req.body
  const login = String(req.body.login || '')
    .trim()
    .toLowerCase()
  if (action === 'logout') {
    run('DELETE FROM sessions WHERE token=?', req.token)
    res.clearCookie('keyup').json({})
    return
  }
  check(
    typeof password === 'string' && password.length >= 6 && password.length <= 128,
    'Mật khẩu cần từ 6 đến 128 ký tự.',
  )
  if (action === 'register') {
    check(
      req.user.role === 'guest' && /^[a-z0-9_.@-]{3,80}$/.test(login),
      'Tên đăng nhập cần từ 3 ký tự, viết liền không dấu.',
    )
    check(typeof name === 'string' && name.trim() && name.length <= 60, 'Hãy nhập họ tên.')
    check(!get('SELECT id FROM users WHERE login=?', login), 'Tên đăng nhập đã được sử dụng.')
    run(
      "UPDATE users SET name=?,login=?,hash=?,role='student' WHERE id=?",
      name.trim(),
      login,
      hash(password),
      req.user.id,
    )
    session(req, res, req.user.id)
  } else {
    const user = get('SELECT * FROM users WHERE login=?', login)
    check(
      user &&
        timingSafeEqual(Buffer.from(hash(password, user.hash.split(':')[0])), Buffer.from(user.hash)),
      'Sai tên đăng nhập hoặc mật khẩu.',
      401,
    )
    session(req, res, user.id)
  }
  res.json({})
})

const attemptQuery = `SELECT attempts.*,activities.kind,activities.test,activities.title,activities.open,
  activities.deadline,users.name,users.login FROM attempts
  JOIN activities ON activity=activities.id JOIN users ON user=users.id`
function evaluate(a, answers) {
  if (a.kind === 'practice') return gradePractice(a.activity, answers, practiceAnswers)
  if (a.kind === 'booster') return gradeBooster(boosterAnswers[-a.activity], answers)
  if (a.kind === 'lesson') return evaluateLesson(a.activity, answers)
  if (a.test > 11) return gradePack(packOf(a.test), a.skill, answers)
  return a.test > 8 ? gradeTest(a.test, a.skill, answers, boosterAnswers) : grade(a.test, a.skill, answers)
}
function finalize(a, time) {
  const result = Object.values(evaluate(a, JSON.parse(a.answers)))
  run(
    'UPDATE attempts SET finished=?,correct=?,total=? WHERE id=? AND finished IS NULL',
    time,
    result.filter((x) => x.ok).length,
    result.length,
    a.id,
  )
}
function expire() {
  const now = Date.now()
  for (const a of all(
    attemptQuery + ' WHERE finished IS NULL AND (expires<=? OR deadline<=?)',
    now,
    now,
  )) {
    // Without its pack a test waits to be marked.
    if (lacksPack(a)) continue
    finalize(a, Math.min(a.expires ?? Infinity, a.deadline ?? Infinity))
  }
}
setInterval(expire, 5000).unref()
function activity(req, id) {
  const item = get('SELECT * FROM activities WHERE id=?', id)
  check(
    item && (!item.student || item.student === req.user.id || req.user.role === 'admin'),
    'Không tìm thấy bài.',
    404,
  )
  return item
}
function available(a) {
  check(a.open, 'Giáo viên đang đóng bài này.', 403)
  check(!a.deadline || a.deadline > Date.now(), 'Đã hết hạn nộp bài.', 403)
}
function attempt(req, id = req.params.id) {
  expire()
  const a = get(attemptQuery + ' WHERE attempts.id=?', id)
  check(a && (a.user === req.user.id || req.user.role === 'admin'), 'Không tìm thấy bài làm.', 404)
  return a
}
function details(a) {
  a.book = lessons[a.activity]?.book
  a.answers = JSON.parse(a.answers)
  a.recordings = all('SELECT part FROM recordings WHERE attempt=?', a.id).map((x) => x.part)
  if (a.finished) {
    a.result = evaluate(a, a.answers)
    if (a.kind === 'practice') {
      const practice = practices[a.activity]
      a.samples = practiceSolutions(a.activity, practiceAnswers).map(s => s.sample)
      if (practice.track) a.script = boosterAnswers[-practice.booster].script
    }
    if (a.kind === 'booster') {
      const { script, sample } = boosterAnswers[-a.activity]
      Object.assign(a, { script, sample })
    }
    if (a.test > 11) Object.assign(a, packSolutions(packOf(a.test), a.skill))
    else if (a.test > 8) {
      const solutions = testParts(a.test, a.skill).map(({ unit }) => boosterAnswers[-unit.id])
      a.scripts = solutions.map((x) => x.script)
      a.samples = solutions.map((x) => x.sample)
    } else if (a.test)
      a.scripts = scripts
        .slice((a.test - 1) * 7, a.test * 7)
        .map((track, i) =>
          a.skill === 'all' || a.skill === (i < 5 ? 'Listening' : 'Speaking') ? track : null,
        )
  }
  return { ...a, ...boosterScore(a, evaluate), now: Date.now() }
}
app.get('/api/state', (req, res) => {
  expire()
  const { id, role } = req.user
  const admin = role === 'admin'
  const activities = all(
    'SELECT * FROM activities WHERE student IS NULL OR student=? OR ? ORDER BY id < 0, abs(id)',
    id,
    Number(admin),
  )
  const attempts = all(attemptQuery + ' WHERE user=? ORDER BY attempts.id DESC', id)
  const summarize = ({ answers, ...a }) => {
    const parsed = JSON.parse(answers)
    return {
      ...a,
      ...(!lacksPack(a) && boosterScore(a, () => evaluate(a, parsed))),
      answered: Object.values(parsed).filter(Boolean).length,
    }
  }
  res.json({
    user: req.user,
    now: Date.now(),
    activities: activities
      .map((a) => ({ ...a, lesson: lessons[a.id]?.id, exercises: lessons[a.id]?.book.parts.length }))
      .map((a) =>
        admin
          ? a
          : {
              ...a,
              pdf: !!a.pdf,
              content: a.open && (!a.deadline || a.deadline > Date.now()) ? a.content : '',
            },
      ),
    known: all('SELECT card FROM known_words WHERE user=?', id).map(r => r.card),
    saved: all('SELECT activity FROM bookmarks WHERE user=?', id).map((x) => x.activity),
    attempts: attempts.map(summarize),
    tracks: readdirSync(root)
      .filter((f) => /^track-\d+\.mp3$/.test(f))
      .map((f) => Number(f.slice(6, -4))),
    roster: admin
      ? all(
          `SELECT id, name, login,
             (SELECT COUNT(*) FROM known_words WHERE user=users.id AND card NOT LIKE 'PET/%') AS wordCount,
             (SELECT COUNT(*) FROM known_words WHERE user=users.id AND card LIKE 'PET/%') AS petWordCount
           FROM users WHERE role='student' OR (role='guest' AND
             (id IN (SELECT user FROM attempts) OR id IN (SELECT user FROM known_words)))`,
        )
      : [],
    reports: admin
      ? all(attemptQuery + " WHERE users.role!='admin' ORDER BY attempts.id DESC").map(summarize)
      : [],
  })
})
app.post('/api/word', (req, res) => {
  check(validWordChange(req.body), 'Thẻ từ không hợp lệ.')
  const { card, known } = req.body
  if (known) run('INSERT OR IGNORE INTO known_words(user,card) VALUES(?,?)', req.user.id, card)
  else run('DELETE FROM known_words WHERE user=? AND card=?', req.user.id, card)
  res.json({})
})
app.post('/api/save/:id', (req, res) => {
  const a = activity(req, req.params.id)
  if (req.body.saved) run('INSERT OR IGNORE INTO bookmarks VALUES(?,?)', req.user.id, a.id)
  else run('DELETE FROM bookmarks WHERE user=? AND activity=?', req.user.id, a.id)
  res.json({})
})
app.post('/api/start/:id', (req, res) => {
  expire()
  const a = activity(req, req.params.id)
  available(a)
  if (lacksPack(a)) return res.status(409).json({ error: missingPack(a.test) })
  const skill = a.kind === 'test' ? req.body.skill : a.skill
  check(
    lessons[a.id] || boosters[a.id] || practices[a.id] || (a.test && ['all', 'Reading', 'Listening', 'Writing', 'Speaking'].includes(skill)),
    'Kỹ năng không hợp lệ.',
  )
  if (a.kind === 'homework') {
    check(req.user.role === 'student', 'Đăng nhập tài khoản học sinh để nhận bài tập.', 403)
    const old = get('SELECT id FROM attempts WHERE user=? AND activity=?', req.user.id, a.id)
    if (old) return res.json(details(attempt(req, old.id)))
  }
  const now = Date.now()
  run(
    'INSERT OR IGNORE INTO attempts(user,activity,skill,started,expires) VALUES(?,?,?,?,?)',
    req.user.id,
    a.id,
    skill,
    now,
    a.minutes ? now + a.minutes * 60000 : null,
  )
  const row = get(
    'SELECT id FROM attempts WHERE user=? AND activity=? AND skill=? AND finished IS NULL',
    req.user.id,
    a.id,
    skill,
  )
  res.json(details(attempt(req, row.id)))
})
app.get('/api/attempt/:id', (req, res) => {
  const a = attempt(req)
  if (!a.finished && req.user.role !== 'admin') available(a)
  res.json(details(a))
})
app.post('/api/attempt/:id', (req, res) => {
  const a = attempt(req)
  check(a.user === req.user.id, 'Chỉ học sinh được sửa bài.', 403)
  if (a.finished) return res.json(details(a))
  available(a)
  const { answers, revision, submit } = req.body
  check(revision === a.revision, 'Bài đã thay đổi ở cửa sổ khác. Hãy tải lại trang.', 409)
  const unit = boosters[a.activity]
  const parts = unit ? boosterParts(unit) : a.test > 8 ? testParts(a.test, a.skill) : practices[a.activity]?.parts
  const valid = new Set(parts ? parts.flatMap(p => p.ids) : Object.keys(lessons[a.activity]?.keys ?? evaluate(a, {})))
  if (!parts && ['all', 'Writing'].includes(a.skill)) valid.add('W31').add('W32')
  if (!parts && ['all', 'Speaking'].includes(a.skill)) valid.add('S1').add('S2')
  check(
    answers &&
      Object.entries(answers).every(
        ([id, str]) =>
          valid.has(id) &&
          typeof str === 'string' &&
          str.length <= (/^[WSP]/.test(id) ? 4000 : id.startsWith('G') ? 450 : 100),
      ),
    'Câu trả lời không hợp lệ.',
  )
  a.answers = JSON.stringify(answers)
  run('UPDATE attempts SET answers=?, revision=revision+1 WHERE id=?', a.answers, a.id)
  if (submit) {
    finalize(a, Date.now())
    return res.json(details(attempt(req)))
  }
  res.json({ revision: revision + 1 })
})

app.post('/api/check/:id/:part', (req, res) => {
  const a = attempt(req)
  const n = Number(req.params.part)
  check(
    !a.finished &&
      a.user === req.user.id &&
      Number.isInteger(n) &&
      (lessons[a.activity]?.book.parts[n - 1] || practices[a.activity]?.parts[n - 1]),
    'Bài tập không hợp lệ.',
  )
  available(a)
  check(req.body.revision === a.revision, 'Bài làm đã thay đổi. Hãy tải lại trang.', 409)
  const results = evaluate(a, JSON.parse(a.answers))
  const prefix = (a.kind === 'practice' ? 'P' : 'G') + n + '_'
  res.json(Object.fromEntries(Object.entries(results).filter(([id]) => id.startsWith(prefix))))
})
app.post('/api/admin/activity', (req, res) => {
  expire()
  const { id, title, test, skill, open, deadline, minutes, student, content } = req.body
  const old = id ? activity(req, id) : null
  const kind = old?.kind ?? req.body.kind
  check(old || ['homework', 'lesson'].includes(kind), 'Loại bài không hợp lệ.')
  check(typeof title === 'string' && title.trim() && title.length <= 120, 'Hãy nhập tên bài.')
  check(!deadline || (Number.isSafeInteger(deadline) && deadline > 0), 'Hạn nộp không hợp lệ.')
  const duration = kind === 'homework' ? minutes : 0
  check(
    Number.isInteger(duration) && duration >= (kind === 'homework' ? 1 : 0) && duration <= 240,
    'Thời gian phải từ 1 đến 240 phút.',
  )
  if (!old && kind === 'homework') {
    check(
      Number.isInteger(test) &&
        get("SELECT id FROM activities WHERE kind='test' AND test=?", test) &&
        ['Reading', 'Listening', 'Writing', 'Speaking', 'all'].includes(skill),
      'Chọn đề và kỹ năng.',
    )
    if (student)
      check(
        get("SELECT id FROM users WHERE id=? AND role='student'", student),
        'Học sinh không tồn tại.',
      )
  }
  if (old) {
    run(
      'UPDATE activities SET title=?,open=?,deadline=?,minutes=?,content=? WHERE id=?',
      title.trim(),
      Number(!!open),
      deadline || null,
      duration,
      content || '',
      id,
    )
    res.json({ id })
  } else {
    const hw = kind === 'homework'
    const row = run(
      'INSERT INTO activities(title,kind,test,skill,open,deadline,minutes,content,student) VALUES(?,?,?,?,?,?,?,?,?)',
      title.trim(),
      kind,
      hw ? test : null,
      hw ? skill : 'all',
      Number(!!open),
      deadline || null,
      duration,
      content || '',
      hw ? student || null : null,
    )
    res.json({ id: row.lastInsertRowid })
  }
})
app.post('/api/admin/feedback/:id', (req, res) => {
  const a = attempt(req)
  check(
    a.finished && typeof req.body.feedback === 'string' && req.body.feedback.length <= 4000,
    'Nhận xét không hợp lệ.',
  )
  run('UPDATE attempts SET feedback=? WHERE id=?', req.body.feedback, a.id)
  res.json({})
})
function writeUpload(path, bytes) {
  const temp = root + '/' + token()
  writeFileSync(temp, bytes, { mode: 0o600 })
  renameSync(temp, root + '/' + path)
}
app.get('/api/admin/drive', async (req, res) => {
  const files = await listFolder()
  res.json(
    files.map((file) => ({ ...file, fullTest: recordings.find((t) => t.source === file.id)?.test })),
  )
})
app.post('/api/admin/track/:n', express.raw({ type: 'audio/mpeg', limit: '60mb' }), async (req, res) => {
  if (req.body?.drive) {
    const id = driveID(req.body.drive)
    check(id, 'Hãy chọn tệp hoặc dán liên kết chia sẻ tệp MP3 của Drive.')
    check(
      !recordings.some((t) => t.source === id),
      'MP3 này đã được gắn cho cả đề. Chọn tệp riêng của phần cần thay.',
    )
    req.body = await downloadTrack(id)
  }
  const n = Number(req.params.n)
  check(
    Number.isInteger(n) &&
      n >= 1 &&
      n <= 56 &&
      Buffer.isBuffer(req.body) &&
      (req.body.toString('ascii', 0, 3) === 'ID3' ||
        (req.body[0] === 255 && (req.body[1] & 224) === 224)),
    'Không đọc được MP3. Kiểm tra định dạng và quyền tải tệp.',
  )
  const hash = createHash('sha256').update(req.body).digest('hex')
  check(
    !recordings.some((t) => t.sha256 === hash),
    'Bản gốc này đã được gắn cho cả đề. Chọn tệp riêng của phần cần thay.',
  )
  writeUpload('track-' + n + '.mp3', req.body)
  res.json({})
})
function streamAudio(res, n) {
  const file = 'track-' + n + '.mp3'
  if (existsSync(root + '/' + file)) res.sendFile(file, { root, dotfiles: 'allow' })
  else if ((n - 1) % 7 < 5) res.sendFile(resolve('data/listening/' + Math.ceil(n / 7) + '.mp3'))
  else check(false, 'Chưa có bản thu Speaking.', 404)
}
app.get('/api/media/:id/:type/:n', (req, res) => {
  const a = attempt(req)
  if (!a.finished) available(a)
  const n = Number(req.params.n)
  check(a.test && a.test <= 8 && Number.isInteger(n), 'Không tìm thấy nội dung.', 404)
  if (req.params.type === 'listening') {
    check(a.test === n && ['all', 'Listening'].includes(a.skill), 'Bản thu không thuộc bài.', 403)
    res.sendFile(resolve('data/listening/' + n + '.mp3'))
  } else if (req.params.type === 'audio') {
    const i = n - (a.test - 1) * 7
    check(
      i > 0 && i <= 7 && (a.skill === 'all' || a.skill === (i <= 5 ? 'Listening' : 'Speaking')),
      'Track không thuộc bài.',
      403,
    )
    streamAudio(res, n)
  } else {
    check(false, 'Không tìm thấy nội dung.', 404)
  }
})
// A PET test has one recording for each Listening part, so its number is given.
app.get(['/api/booster/:id/audio', '/api/booster/:id/audio/:track'], (req, res) => {
  const a = attempt(req)
  if (!a.finished) available(a)
  const { audio } = boosters[a.activity] || practices[a.activity] ||
    (a.test > 8 && a.test < 12 && testParts(a.test, a.skill).find((p) => p.track === Number(req.params.track))) || {}
  check(audio, 'Bài này không có bản nghe.', 404)
  res.sendFile(resolve('data', audio))
})
app.get('/api/practice/:id/:file', (req, res) => {
  const a = attempt(req)
  if (!a.finished) available(a)
  const { page, level } = practices[a.activity] || {}
  const file = req.params.file
  check(level === 'KET' && (page === 48 && /^48-[1-3]\.webp$/.test(file) || page === 78 && file === '78-2.webp'),
    'Không tìm thấy hình.', 404)
  res.sendFile(resolve('data/practice', file))
})
app.get('/api/figure/:id/:file', (req, res) => {
  const a = attempt(req)
  if (!a.finished) available(a)
  const { file } = req.params
  const unit = boosters[a.activity]
  const page = unit?.level === 'KET' && unit.page
  check((a.test || page) && /^(l([1-9]|1[0-5])|s[1-5]|w[1-3])\.webp$/.test(file), 'Không tìm thấy hình.', 404)
  const skill = { l: 'Listening', s: 'Speaking', w: 'Writing' }[file[0]]
  check(a.skill === 'all' || a.skill === skill, 'Hình không thuộc bài.', 403)
  const path = page ? resolve('data/booster', String(page), file) : resolve('data/collins', String(a.test), file)
  check(existsSync(path), 'Không tìm thấy hình.', 404)
  res.sendFile(path)
})
app.get('/api/audio/:n', (req, res) => {
  check(req.user.role === 'admin', 'Cần tài khoản giáo viên.', 403)
  const n = Number(req.params.n)
  check(Number.isInteger(n) && n >= 1 && n <= 56, 'Track không hợp lệ.')
  streamAudio(res, n)
})
app.post(
  '/api/admin/lesson/:id',
  express.raw({ type: 'application/pdf', limit: '60mb' }),
  (req, res) => {
    const a = activity(req, req.params.id)
    check(
      a.kind === 'lesson' && Buffer.isBuffer(req.body) && req.body.toString('ascii', 0, 5) === '%PDF-',
      'Chọn tài liệu PDF.',
    )
    const file = 'lesson-' + a.id + '.pdf'
    writeUpload(file, req.body)
    run('UPDATE activities SET pdf=? WHERE id=?', file, a.id)
    res.json({})
  },
)
app.post('/api/admin/pack', express.raw({ type: () => true, limit: '60mb' }), async (req, res) => {
  check(Buffer.isBuffer(req.body), 'Hãy chọn tệp gói đề.')
  const { pack, files } = await readPack(new Blob([req.body]))
  const item = packTests[pack.number - 1]
  // The new folder takes its place only when it is complete.
  const folder = root + '/' + token()
  mkdirSync(folder, { mode: 0o700 })
  writeFileSync(folder + '/pack.json', JSON.stringify(pack), { mode: 0o600 })
  for (const [name, blob] of files) writeFileSync(folder + '/' + name, Buffer.from(await blob.arrayBuffer()), { mode: 0o600 })
  rmSync(packFolder(item.test), { recursive: true, force: true })
  renameSync(folder, packFolder(item.test))
  packs.set(item.test, pack)
  addTest(item)
  res.json({ title: item.title, test: item.test })
})
app.get('/api/pack/:id/:file', (req, res) => {
  const a = attempt(req)
  if (!a.finished) available(a)
  check(a.test > 11 && packFiles(packOf(a.test), a.skill).includes(req.params.file), 'Không tìm thấy nội dung.', 404)
  const entry = published.get(a.test)
  const folder = entry && packs.get(a.test) === entry.pack ? entry.directory : packFolder(a.test)
  res.sendFile(req.params.file, { root: folder, dotfiles: 'allow' })
})
app.get('/api/material/:id/:name', (req, res) => {
  const a = attempt(req)
  if (req.params.name === 'practice' && practices[a.activity]) {
    if (!a.finished) available(a)
    return res.json(practices[a.activity].files.flatMap(read))
  }
  if (req.params.name === 'booster' && boosters[a.activity]) {
    if (!a.finished) available(a)
    return res.json(read(boosters[a.activity].paper))
  }
  if (req.params.name === 'collins' && a.test) {
    if (!a.finished) available(a)
    if (a.test > 11) return res.json(packPapers(packOf(a.test), a.skill))
    if (a.test > 8) return res.json(testParts(a.test, a.skill).map(({ unit }) => read(unit.paper)))
    const paper = read('collins/' + a.test + '/paper.json')
    const fields = {
      Reading: ['notices', 'profiles', 'article', 'cloze', 'email'],
      Writing: ['writing'],
      Listening: ['pictures', 'notes', 'conversation', 'shorts', 'match'],
      Speaking: ['speaking'],
    }
    if (a.skill === 'all') return res.json(paper)
    return res.json(Object.fromEntries(fields[a.skill].map((key) => [key, paper[key]])))
  }
  const book = lessons[a.activity]?.book
  check(book, 'Bài học không tồn tại.', 404)
  if (!a.finished && req.user.role !== 'admin') available(a)
  const name = req.params.name
  check(name === 'lessons' || (name === 'solutions' && book.level === 'KET'), 'Không tìm thấy nội dung.', 404)
  if (name === 'solutions') check(a.finished, 'Hãy nộp bài trước khi xem đáp án.', 403)
  res.json(read((book.level === 'PET' ? 'pet/' : '') + name + '/' + book.id + '.json'))
})
app.get('/api/book/:id/:type/:n', (req, res) => {
  const a = attempt(req)
  const book = lessons[a.activity]?.book
  check(book?.level === 'KET', 'Bài học không tồn tại.', 404)
  if (!a.finished && req.user.role !== 'admin') available(a)
  const { type } = req.params
  const n = Number(req.params.n)
  check(Number.isInteger(n), 'Số trang không hợp lệ.')
  if (type === 'key') {
    check(a.finished && n >= 0 && n < book.keyPages, 'Hãy nộp bài trước khi xem đáp án.', 403)
    res.sendFile(resolve('data/answers/' + book.id + '-' + n + '.webp'))
  } else {
    check(n >= book.theory && n <= book.parts.at(-1).end, 'Không tìm thấy trang.', 404)
    res.sendFile(resolve('data/grammar/' + (book.volume === 1 ? 'v1-' : '') + n + '.webp'))
  }
})
app.get('/api/lesson/:id', (req, res) => {
  const a = activity(req, req.params.id)
  if (req.user.role !== 'admin') available(a)
  check(a.pdf, 'Chưa có tài liệu.', 404)
  res.sendFile(a.pdf, { root, dotfiles: 'allow' })
})
app.post('/api/voice/:id/:part', express.raw({ type: 'audio/*', limit: '25mb' }), (req, res) => {
  const a = attempt(req)
  const { part } = req.params
  const type = req.get('Content-Type')?.split(';')[0]
  check(
    a.user === req.user.id &&
      !a.finished &&
      a.kind !== 'practice' && ['all', 'Speaking'].includes(a.skill) &&
      (levelOf(a) === 'PET' ? /^S[123]$/ : /^S[12]$/).test(part) &&
      (a.kind !== 'booster' || part === 'S' + boosters[a.activity].num),
    'Không thể ghi âm.',
    403,
  )
  available(a)
  check(
    Buffer.isBuffer(req.body) &&
      ['audio/mp4', 'audio/webm', 'audio/mpeg', 'audio/ogg', 'audio/wav'].includes(type),
    'Định dạng ghi âm không hỗ trợ.',
  )
  const file = 'voice-' + a.id + '-' + part
  writeUpload(file, req.body)
  run('INSERT OR REPLACE INTO recordings VALUES(?,?,?,?)', a.id, part, type, file)
  res.json({})
})
app.get('/api/voice/:id/:part', (req, res) => {
  const a = attempt(req)
  const file = get('SELECT * FROM recordings WHERE attempt=? AND part=?', a.id, req.params.part)
  check(file, 'Chưa có bản ghi.', 404)
  res
    .type(file.type)
    .set('X-Content-Type-Options', 'nosniff')
    .sendFile(file.path, { root, dotfiles: 'allow' })
})
app.use('/art', express.static('data/art', { maxAge: '7d' }))
app.use('/photos', express.static('data/pet/photos', { maxAge: '7d' }))
app.use(express.static('dist'))
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)
  if (!error.status) console.error(error)
  res.status(error.status || 500).json({
    error:
      error.status === 413 ? 'Tệp quá lớn.' : error.status ? error.message : 'Không lưu được dữ liệu.',
  })
})
const server = app.listen(Number(process.env.PORT || 3000), '0.0.0.0', () =>
  console.log('KET Builder đang chạy', server.address().port),
)
