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
import Homework from './Homework'
import Progress from './Progress'
import Exam from './Exam'
import Admin from './Admin'
import { LearnerDialog, displayName } from './Learner'
import { learningProgress } from './learning'
import { practices } from '../data/practice'
import { topics } from '../data/booster'
import './style.css'

const Vocabulary = React.lazy(() => import('./Vocabulary'))
const anyTopic = { skill: 'all', query: '', topic: 0 }
const links = { '#vocabulary': 'vocabulary', '#booster': 'booster', '#progress': 'progress', '#collins': 'practice' }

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
  const [filters, setFilters] = useState(anyTopic)
  const [page, setPage] = useState('grammar')
  const [modal, setModal] = useState('')
  const [choice, setChoice] = useState()
  const [exam, setExam] = useState()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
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
          linked.current = (await api('homework', { hash })).id
          clear()
          go('homework')
        } catch (e) {
          fail(e)
        }
      }
      if (links[location.hash]) {
        go(links[location.hash])
        clear()
      }
      const dashboard = await refresh()
      const link = initial && pages && /^#grammar\/(\d+)\/ly-thuyet$/.exec(location.hash)
      if (link) {
        const lesson = dashboard.activities.find((a) => a.lesson === Number(link[1]))
        if (!lesson) return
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
  function go(p) {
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
    if (['booster', 'practice'].includes(exam.kind)) {
      const sheet = practices[exam.activity]?.page || -exam.activity
      setFilters((f) => ({ ...f, topic: topics.findIndex((t) => t.pages.includes(sheet)) }))
    }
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
      setFilters(anyTopic)
      setChoice(null)
    }
    await refresh()
    setModal('')
  }
  const account = async () => {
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
  const stats = learningProgress(state.attempts, state.activities, state.user.id, state.known?.length)
  return (
    <>
      {exam ? (
        <Exam key={exam.id} start={start} initial={exam} {...{ state, leave, fail }} />
      ) : (
        <Shell {...{ state, page, go, stats, logout, changeLearner }} account={setModal}>
          {page === 'grammar' && <Grammar {...{ state, review, start }} />}
          {page === 'booster' && <Booster {...{ state, review, filters, setFilters }} start={(id, listen) => start(id, {}, listen)} />}
          {page === 'vocabulary' && (
            <React.Suspense fallback={<p>Đang tải thẻ từ…</p>}><Vocabulary {...{ state, refresh }} /></React.Suspense>
          )}
          {page === 'practice' && <Collins {...{ state, review, save }} choose={setChoice} />}
          {page === 'homework' && <Homework {...{ state, review, refresh }} choose={setChoice} account={setModal} />}
          {page === 'progress' && <Progress attempts={state.attempts} {...{ stats, review }} />}
          {page === 'admin' && state.user.role === 'admin' && <Admin {...{ state, review, refresh, fail }} />}
        </Shell>
      )}
      {modal === 'learner' ? (
        <LearnerDialog state={state} change={changeLearner} close={() => setModal('')} />
      ) : modal && <Auth key={modal} mode={modal} set={setModal} finish={account} name={displayName(state.user)} />}
      {choice && !exam && (
        <Choose test={choice} close={() => setChoice(null)} start={(id, skill) => start(id, { skill })} review={review} />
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
