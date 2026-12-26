import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { X } from 'lucide-react'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'
import { api, pages, Modal } from './common'
import Shell from './Shell'
import Grammar from './Grammar'
import Booster from './Booster'
import Collins, { Choose } from './Collins'
import Packs from './Packs'
import { allPublished } from './packs'
import Homework from './Homework'
import Progress from './Progress'
import Exam from './Exam'
import Admin from './Admin'
import { LearnerDialog, displayName } from './Learner'
import { learningProgress } from './learning'
import { practices } from '../data/practice'
import { boosters, topics } from '../data/booster'
import { levelOf, levels } from '../data/levels'
import './style.css'

const Vocabulary = React.lazy(() => import('./Vocabulary'))
const anyTopic = { skill: 'all', query: '', topic: 0 }
// Links open a place of a level: “#pet”, “#pet/booster”, “#vocabulary”.
const places = {
  grammar: 'grammar', booster: 'booster', vocabulary: 'vocabulary', collins: 'practice', tests: 'practice',
  homework: 'homework', progress: 'progress',
}
const levelKey = (user) => 'ket-level:' + location.pathname + ':' + user
// The teacher's own documents belong to both levels.
const onLevel = (level) => (a) => levelOf(a) === level || (a.kind === 'lesson' && !a.lesson)

function Auth({ mode, set, finish, name }) {
  const register = mode === 'register',
    teacher = mode === 'admin'
  const [error, setError] = useState('')
  async function submit(e) {
    e.preventDefault()
    try {
      await api('account', { action: mode, ...Object.fromEntries(new FormData(e.target)) })
      await finish(teacher)
    } catch (e) {
      setError(e.message)
    }
  }
  return (
    <Modal
      title={register ? 'Tạo tài khoản học sinh' : teacher ? 'Đăng nhập giáo viên' : 'Đăng nhập'}
      close={() => set('')}
    >
      <form onSubmit={submit} className="stack">
        {register && (
          <>
            <p>Lưu tiến độ hiện tại và nhận bài tập từ giáo viên.</p>
            <label>
              Họ và tên
              <input name="name" required maxLength={60} defaultValue={name} />
            </label>
          </>
        )}
        <label>
          Tên đăng nhập
          <input
            name="login"
            required
            defaultValue={teacher ? 'admin' : ''}
            readOnly={teacher}
            autoComplete="username"
          />
        </label>
        <label>
          Mật khẩu
          <input
            name="password"
            type="password"
            minLength={6}
            autoComplete={register ? 'new-password' : 'current-password'}
            required
            placeholder="Từ 6 ký tự"
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="primary">{register ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
        {!teacher && (
          <button className="link" type="button" onClick={() => set(register ? 'login' : 'register')}>
            {register ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Đăng ký'}
          </button>
        )}
      </form>
    </Modal>
  )
}

function App() {
  const [state, setState] = useState()
  const linked = useRef()
  const [kept, setFilters] = useState(anyTopic)
  const [page, setPage] = useState('grammar')
  const [modal, setModal] = useState('')
  const [choice, setChoice] = useState()
  const [exam, setExam] = useState()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  // The level chosen in this window, or the last one of this learner. Filters belong to one level.
  const [chosen, setLevel] = useState()
  const user = state?.user.id
  const level = chosen || localStorage.getItem(levelKey(user)) || 'KET'
  const filters = kept.level === level ? kept : { ...anyTopic, level }
  useEffect(() => {
    if (user && chosen) localStorage.setItem(levelKey(user), chosen)
  }, [user, chosen])
  useEffect(() => {
    if (user) document.title = level + ' Builder · ' + levels[level].exam
  }, [user, level])
  async function refresh() {
    const s = await api('state')
    setState({ ...s, linked: linked.current })
    return s
  }
  function fail(e) {
    setError(e.message)
  }
  useEffect(() => {
    const clear = () => history.replaceState(null, '', location.pathname + location.search)
    async function load(initial = false) {
      if (pages && location.hash.startsWith('#homework=')) {
        const hash = location.hash
        try {
          const task = await api('homework', { hash })
          linked.current = task.id
          clear()
          go('homework', levelOf(task))
        } catch (e) {
          fail(e)
        }
      }
      // An old pack link opens practice directly when the website has every paper.
      // The Pages module registers the published tests during the first refresh.
      const packLink = pages && location.hash === '#pet/packs'
      if (packLink) {
        go('practice', 'PET')
        clear()
      }
      const place = /^#(?:(ket|pet)\b\/?)?(\w+)?$/.exec(location.hash)
      if (place && (places[place[2]] || (place[1] && !place[2]))) {
        go(places[place[2]] || 'grammar', place[1]?.toUpperCase())
        clear()
      }
      const dashboard = await refresh()
      if (packLink && !allPublished()) setModal('packs')
      const link = initial && pages && /^#(?:(ket|pet)\/)?grammar\/(\d+)\/ly-thuyet$/.exec(location.hash)
      if (link) {
        const wanted = (link[1] || 'ket').toUpperCase()
        const lesson = dashboard.activities.find((a) => a.lesson === Number(link[2]) && levelOf(a) === wanted)
        if (!lesson) return
        setLevel(wanted)
        const recent = dashboard.attempts.find((a) => a.activity === lesson.id)
        const attempt = recent?.finished
          ? await api('attempt/' + recent.id)
          : await api('start/' + lesson.id, {})
        setExam({ ...attempt, openSlides: true })
        clear()
      }
    }
    const reload = () => load().catch(fail)
    load(true).catch(fail)
    if (pages) {
      window.addEventListener('hashchange', reload)
      return () => window.removeEventListener('hashchange', reload)
    }
  }, [])
  useEffect(() => {
    if (exam || !state) return
    const id = setInterval(() => refresh().catch(fail), 30000)
    return () => clearInterval(id)
  }, [!!state, !!exam])
  function go(p, at) {
    if (at) setLevel(at)
    setPage(p)
    setChoice(null)
    setModal('')
  }
  async function open(path, body, listen = false) {
    if (busy) return
    setBusy(true)
    try {
      const a = await api(path, body)
      setChoice(null)
      setLevel(levelOf(a))
      setExam(listen ? { ...a, openListening: true } : a)
    } catch (e) {
      fail(e)
      refresh().catch(fail)
    } finally {
      setBusy(false)
    }
  }
  const review = (id) => open('attempt/' + id)
  const start = (id, body = {}, listen) => open('start/' + id, body, listen)
  async function leave() {
    await refresh()
    const unit = boosters[practices[exam.activity]?.booster || exam.activity]
    if (unit) setFilters({ ...filters, topic: topics.filter((t) => t.level === level).indexOf(unit.topic) })
    setExam(null)
  }
  async function save(t) {
    try {
      await api('save/' + t.id, { saved: !t.saved })
      await refresh()
    } catch (e) {
      fail(e)
    }
  }
  async function changeLearner(change) {
    await api('learner', change)
    if (change.action !== 'rename') {
      linked.current = undefined
      setLevel()
      setFilters(anyTopic)
      setChoice(null)
    }
    await refresh()
    setModal('')
  }
  const account = async () => {
    setLevel()
    const s = await refresh()
    go(s.user.role === 'admin' ? 'admin' : page === 'admin' ? 'practice' : page)
  }
  async function logout() {
    try {
      await api('account', { action: 'logout' })
      await refresh()
      go('grammar')
    } catch (e) {
      fail(e)
    }
  }
  if (!state) return <div className="empty">{error || 'Đang tải KET Builder…'}</div>
  // The lists, the progress and the teacher's screen show one level at a time.
  const mine = onLevel(level)
  const here = {
    ...state, activities: state.activities.filter(mine), attempts: state.attempts.filter(mine),
    reports: state.reports?.filter(mine), known: state.known.filter((id) => id.startsWith('PET/') === (level === 'PET')),
  }
  const stats = learningProgress(here.attempts, here.activities, user, here.known.length, level)
  const shared = { state: here, level, review }
  return (
    <>
      {exam ? (
        <Exam key={exam.id} start={start} initial={exam} {...{ state, leave, fail }} />
      ) : (
        <Shell {...{ state, level, setLevel, page, go, stats, logout, changeLearner }} account={setModal}>
          {page === 'grammar' && <Grammar {...shared} start={start} />}
          {page === 'booster' && <Booster {...shared} {...{ filters, setFilters }} start={(id, listen) => start(id, {}, listen)} />}
          {page === 'vocabulary' && (
            <React.Suspense fallback={<p>Đang tải thẻ từ…</p>}><Vocabulary {...shared} refresh={refresh} /></React.Suspense>
          )}
          {page === 'practice' && <Collins {...shared} {...{ save, refresh }} choose={setChoice} />}
          {page === 'homework' && <Homework {...shared} refresh={refresh} choose={setChoice} account={setModal} />}
          {page === 'progress' && <Progress attempts={here.attempts} {...{ stats, level, review }} />}
          {page === 'admin' && state.user.role === 'admin' && <Admin {...shared} {...{ refresh, fail }} />}
        </Shell>
      )}
      {modal === 'packs' ? (
        <Packs activities={state.activities} refresh={refresh} close={() => setModal('')} />
      ) : modal === 'learner' ? (
        <LearnerDialog state={state} change={changeLearner} close={() => setModal('')} />
      ) : modal && <Auth key={modal} mode={modal} set={setModal} finish={account} name={displayName(state.user)} />}
      {choice && !exam && (
        <Choose test={choice} close={() => setChoice(null)} start={(id, skill) => start(id, { skill })}
          review={review} activities={state.activities} />
      )}
      {error && (
        <div role="alert" className="toast">
          {error}
          <button aria-label="Đóng thông báo" onClick={() => setError('')}><X /></button>
        </div>
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
