import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BookOpen,
  NotebookPen,
  ClipboardCheck,
  ChartNoAxesColumn,
  Bell,
  ChevronDown,
  Bookmark,
  Layers3,
  Headphones,
  Mic,
  ArrowRight,
  Clock3,
  GraduationCap,
  LogOut,
  LogIn,
  UserRound,
  ShieldCheck,
  LayoutGrid,
  ListFilter,
  Check,
  X,
  Timer,
  ChevronRight,
  LockKeyhole,
  Link2,
  Plus,
} from 'lucide-react'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'
import { api, pages, date, score, skills, icons, Empty, Modal, doneSkills, closed } from './common'
import Grammar from './Grammar'
import { practices } from '../data/practice'
import Booster, { CourseTabs } from './Booster'
import Exam from './Exam'
import Admin from './Admin'
import ShareHomework from './ShareHomework'
import { LearnerBar, LearnerDialog, LearningSummary, Overall, displayName } from './Learner'
import { learningProgress } from './learning'
import './style.css'
import './learner.css'

const Vocabulary = React.lazy(() => import('./Vocabulary'))

const navigation = {
  grammar: ['Bài học', BookOpen],
  practice: ['Luyện đề', NotebookPen],
  homework: ['Homework', ClipboardCheck],
  progress: ['Tiến độ', ChartNoAxesColumn],
}
const statuses = ['Tất cả', 'Chưa làm', 'Đang làm', 'Hoàn thành']
function Header({ page, go, state, account, logout }) {
  const [menu, setMenu] = useState('')
  const area = useRef()
  const { user, activities, attempts } = state
  const admin = user.role === 'admin'
  const news = [
    ...activities
      .filter(
        (a) =>
          a.kind === 'homework' &&
          !closed(a, state.now) &&
          !attempts.some((x) => x.activity === a.id && x.finished),
      )
      .map((a) => [
        a.title,
        'homework',
        a.deadline ? 'Hạn nộp ' + date(a.deadline) : a.minutes + ' phút',
      ]),
    ...attempts.filter((a) => a.feedback).map((a) => [a.title, 'progress', 'Có nhận xét của giáo viên']),
  ]
  useEffect(() => {
    const hide = (e) => {
      if (!area.current?.contains(e.target)) setMenu('')
    }
    document.addEventListener('pointerdown', hide)
    return () => document.removeEventListener('pointerdown', hide)
  }, [])
  function action(fn) {
    setMenu('')
    fn()
  }
  return (
    <header>
      <div className="wrap top">
        <button className="brand" onClick={() => go('grammar')}>
          <span className="logo">
            <BookOpen size={28} strokeWidth={2.6} />
          </span>
          <span>
            KET <b>Builder</b>
          </span>
        </button>
        <nav>
          {Object.entries(navigation).map(([id, [label, Icon]]) => (
            <button key={id} className={page === id ? 'current' : ''} onClick={() => go(id)}>
              <Icon size={20} />
              {label}
            </button>
          ))}
        </nav>
        <div className="profile" ref={area}>
          <button
            aria-label="Thông báo"
            className="icon bell"
            onClick={() => setMenu(menu === 'news' ? '' : 'news')}
          >
            <Bell size={22} />
            {news.length > 0 && <i />}
          </button>
          <span className="line" />
          <button
            className="user"
            aria-label="Tài khoản"
            onClick={() => setMenu(menu === 'user' ? '' : 'user')}
          >
            <img src={pages ? './site/avatar.webp' : '/avatar.webp'} alt="" />
            <span>{displayName(user) || 'Nhập tên'}</span>
            <ChevronDown size={16} />
          </button>
          {menu === 'user' && (
            <div className="pop panel">
              <strong>{displayName(user) || 'Tự học'}</strong>
              {!admin && <button onClick={() => action(() => account('learner'))}>
                <UserRound />Hồ sơ học tập
              </button>}
              {pages ? (
                <>
                  <small>Bài làm và bản ghi chỉ lưu trong trình duyệt này. Xóa dữ liệu trang web sẽ xóa tiến độ.</small>
                  <button onClick={() => action(() => go('progress'))}><ChartNoAxesColumn/>Xem tiến độ</button>
                  <button onClick={() => action(() => go('homework'))}><Link2/>Chia sẻ Homework</button>
                </>
              ) : (
              <>
              <small>{user.login || 'Tài khoản trên thiết bị này'}</small>
              {user.role === 'guest' && (
                <button onClick={() => action(() => account('register'))}>
                  <GraduationCap />
                  Tạo tài khoản
                </button>
              )}
              {user.role === 'guest' && (
                <button onClick={() => action(() => account('login'))}>
                  <LogIn />
                  Đăng nhập
                </button>
              )}
              <button onClick={() => action(() => (admin ? go('admin') : account('admin')))}>
                <ShieldCheck />
                Quản trị giáo viên
              </button>
              {user.role !== 'guest' && (
                <button onClick={() => action(logout)}>
                  <LogOut />
                  Đăng xuất
                </button>
              )}
              </>
              )}
            </div>
          )}
          {menu === 'news' && (
            <div className="pop panel">
              <strong>Thông báo</strong>
              {news.length === 0 ? (
                <p>Chưa có thông báo mới.</p>
              ) : (
                news.map(([title, p, sub], i) => (
                  <button key={i} className="news" onClick={() => action(() => go(p))}>
                    {title}
                    <small>{sub}</small>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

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

function Practice({ state, choose, save, review }) {
  const [filter, setFilter] = useState(0)
  const [saved, setSaved] = useState(false)
  const tests = state.activities
    .filter((a) => a.kind === 'test')
    .map((a) => {
      const history = state.attempts.filter((x) => x.activity === a.id)
      const count = doneSkills(history).size
      return {
        ...a,
        history,
        count,
        status: count === 4 ? 3 : history.length ? 2 : 1,
        saved: state.saved.includes(a.id),
      }
    })
  const list = tests.filter((t) => (!saved || t.saved) && (!filter || t.status === filter))
  return (
    <>
      <div className="hero">
        <div className="hero-art" />
        <div className="intro">
          <span className="series">
            <BookOpen size={17} strokeWidth={2.2} /> Collins English for Exams
          </span>
          <h1>A2 Key for Schools</h1>
          <div className="meta">
            <span>
              <Layers3 />8 đề thi
            </span>
            <i />
            <span>
              <LayoutGrid />4 kỹ năng
            </span>
            <i />
            <span>
              <Clock3 />
              Không giới hạn thời gian
            </span>
          </div>
        </div>
      </div>
      <div className="between toolbar">
        <h2>
          Danh sách đề <span className="count">{list.length}</span>
        </h2>
        <div className="filters">
          <div className="tabs">
            {statuses.map((name, i) => (
              <button onClick={() => setFilter(i)} className={filter === i ? 'active' : ''} key={name}>
                {name}
              </button>
            ))}
          </div>
          <label className="mobile-filter">
            <ListFilter size={18} />
            <select value={filter} onChange={(e) => setFilter(Number(e.target.value))}>
              {statuses.map((x, i) => (
                <option value={i} key={x}>
                  {x}
                </option>
              ))}
            </select>
          </label>
          <button
            className={'save-filter icon ' + (saved ? 'selected' : '')}
            aria-pressed={saved}
            title="Chỉ xem đề đã lưu"
            aria-label="Chỉ xem đề đã lưu"
            onClick={() => setSaved(!saved)}
          >
            <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      <div className="grid">
        {list.map((t) => {
          const locked = closed(t, state.now)
          const status = locked || statuses[t.status]
          return (
            <article className={'test panel color' + t.test} key={t.id}>
              <div className="between">
                <div
                  className="object"
                  style={{
                    backgroundPosition:
                      (((t.test - 1) % 4) * 100) / 3 + '% ' + (t.test > 4 ? 100 : 0) + '%',
                  }}
                />
                <div className="actions">
                  <span className={'badge ' + (locked ? 'off' : 's' + t.status)}>
                    {locked ? <LockKeyhole size={13} /> : <i />}
                    {status}
                  </span>
                  <button
                    className={'icon save ' + (t.saved ? 'selected' : '')}
                    aria-label={(t.saved ? 'Bỏ lưu ' : 'Lưu ') + t.title}
                    aria-pressed={t.saved}
                    onClick={() => save(t)}
                  >
                    <Bookmark size={21} fill={t.saved ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
              <h3>{t.title}</h3>
              <div className="skills">
                <span>
                  <BookOpen />
                  Reading & Writing
                </span>
                <span>
                  <Headphones />
                  Listening
                </span>
                <span>
                  <Mic />
                  Speaking
                </span>
              </div>
              {t.deadline && <small>Hạn nộp {date(t.deadline)}</small>}
              <button
                className="start"
                disabled={!!locked && !t.history.some((a) => a.finished)}
                onClick={() => (locked ? review(t.history.find((a) => a.finished).id) : choose(t))}
              >
                {locked
                  ? t.history.some((a) => a.finished)
                    ? 'Xem kết quả'
                    : locked
                  : ['', 'Bắt đầu làm bài', 'Tiếp tục luyện', 'Xem lại & luyện lại'][t.status]}{' '}
                <ArrowRight size={18} />
              </button>
            </article>
          )
        })}
      </div>
      {!list.length && (
        <Empty>
          {saved
            ? 'Chưa có đề đã lưu phù hợp. Dùng biểu tượng đánh dấu trên mỗi đề để lưu.'
            : 'Chưa có đề ở trạng thái này.'}
        </Empty>
      )}
    </>
  )
}

function Choose({ test, close, start, review }) {
  const hw = test.kind === 'homework'
  const [skill, setSkill] = useState(
    hw ? test.skill : test.history.find((a) => !a.finished)?.skill || 'all',
  )
  const history = test.history.filter((a) => a.skill === skill)
  const current = history.find((a) => !a.finished)
  const previous = history.find((a) => a.finished)
  return (
    <Modal title={test.title} close={close}>
      {hw ? (
        <div className="stack">
          <p>
            Practice Test {test.test} · {skills[skill]}
          </p>
          <p>
            <Timer /> {test.minutes} phút · Tự nộp khi hết giờ hoặc đến hạn.{' '}
            {pages ? 'Mỗi trình duyệt lưu một lượt làm bài.' : 'Mỗi học sinh làm một lần.'}{' '}
            Đồng hồ vẫn chạy khi rời trang.
          </p>
          {test.deadline && <p>Hạn nộp {date(test.deadline)} (giờ Việt Nam)</p>}
        </div>
      ) : (
        <>
          <p>Chọn cả đề hoặc luyện riêng từng kỹ năng.</p>
          <div className="choices">
            {Object.entries(skills).map(([id, label]) => {
              const Icon = icons[id],
                last = test.history.find((a) => a.skill === id)
              return (
                <button className={id === skill ? 'chosen' : ''} key={id} onClick={() => setSkill(id)}>
                  <Icon />
                  {label}
                  <small>
                    {last
                      ? last.finished
                        ? score(last)
                        : 'Đang làm'
                      : {
                          all: '4 kỹ năng',
                          Reading: '30 câu',
                          Writing: '2 bài viết',
                          Listening: '25 câu',
                          Speaking: '2 phần',
                        }[id]}
                  </small>
                  {skill === id && <Check size={17} />}
                </button>
              )
            })}
          </div>
        </>
      )}
      <div className="stack">
        {previous && (
          <button className="soft" onClick={() => review(previous.id)}>
            Xem kết quả lần trước
          </button>
        )}
        <button className="primary" onClick={() => start(test.id, skill)}>
          {current ? 'Tiếp tục làm bài' : previous ? 'Làm lại' : hw ? 'Bắt đầu tính giờ' : 'Bắt đầu'}
          <ArrowRight size={18} />
        </button>
      </div>
    </Modal>
  )
}

function Homework({ state, choose, account, review, refresh }) {
  const [share, setShare] = useState(null)
  const tasks = state.activities.filter((a) => a.kind === 'homework').reverse()
  if (pages && state.linked) tasks.sort((a,b) => Number(b.id === state.linked) - Number(a.id === state.linked))
  return (
    <div className="stack">
      <div className="between">
        <h2>Homework</h2>
        {pages && <button className="primary" onClick={() => setShare({})}><Plus size={16}/>Tạo bài</button>}
      </div>
      {pages && (
        <p>Tạo đề bấm giờ để tự luyện hoặc gửi liên kết cho lớp. Bài làm lưu trên trình duyệt này.
          Sau khi nộp, hãy tải kết quả CSV để gửi giáo viên.</p>
      )}
      {pages && share && (
        <ShareHomework existing={share.id ? share : null} tasks={state.activities}
          refresh={refresh} close={() => setShare(null)} />
      )}
      {state.user.role === 'guest' && (
        <div className="panel row">
          <span>Đăng nhập để nhận và nộp bài tập theo tên của bạn.</span>
          <button className="primary" onClick={() => account('login')}>
            Đăng nhập
          </button>
        </div>
      )}
      {!tasks.length && <Empty>{pages ? 'Mở liên kết giáo viên gửi hoặc chọn Tạo bài để bắt đầu.' : 'Giáo viên chưa giao bài tập.'}</Empty>}
      {tasks.map((a) => {
        const attempt = state.attempts.find((x) => x.activity === a.id)
        const reason = closed(a, state.now)
        return (
          <div className="panel row" key={a.id}>
            <div>
              <h3>{a.title}</h3>
              <p>
                Test {a.test} · {skills[a.skill]} · {a.minutes} phút
              </p>
              {a.deadline && <small>Hạn nộp {date(a.deadline)} (giờ Việt Nam)</small>}
            </div>
            {pages && <button className="link" onClick={() => setShare(a)}><Link2 size={16}/>Liên kết</button>}
            {attempt?.finished ? (
              <button className="soft" onClick={() => review(attempt.id)}>
                Xem kết quả · {score(attempt)}
              </button>
            ) : (
              <button
                className="primary"
                disabled={!!reason || state.user.role === 'admin'}
                onClick={() =>
                  state.user.role === 'guest'
                    ? account('login')
                    : choose({ ...a, history: attempt ? [attempt] : [] })
                }
              >
                {reason || (attempt ? 'Tiếp tục' : 'Làm bài')}
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}

export function Progress({ attempts, review, stats, admin = false }) {
  const [type, setType] = useState('all')
  const visible = attempts.filter((a) => type === 'all' || a.kind === type)
  return (
    <section className="stack">
      {admin ? <Overall stats={stats} /> : <h2>Tiến độ học tập</h2>}
      <LearningSummary stats={stats} />
      <h3>Lịch sử làm bài</h3>
      <div className="tabs">
        {Object.entries({
          all: 'Tất cả',
          lesson: 'Ngữ pháp',
          practice: 'Booster · Practice',
          booster: 'Booster · Exam task',
          test: 'Luyện đề',
          homework: 'Homework',
        }).map(([id, label]) => (
          <button key={id} className={type === id ? 'active' : ''} onClick={() => setType(id)}>
            {label}
          </button>
        ))}
      </div>
      {!visible.length && <Empty>Chưa có bài làm.</Empty>}
      {visible.map((a) => (
        <div key={a.id} className="panel row">
          <div>
            <strong>
              {a.title}{!['booster', 'practice'].includes(a.kind) && ' · ' + (skills[a.skill] || 'Grammar')}
            </strong>
            <p>
              {a.kind === 'test' ? 'Luyện đề' : a.kind === 'lesson' ? 'Ngữ pháp' : ['booster', 'practice'].includes(a.kind) ? 'Exam Booster' : 'Homework'} ·{' '}
              {date(a.finished || a.started)}
            </p>
            {a.feedback && <small>Đã có nhận xét</small>}
          </div>
          <b>{a.finished ? score(a) : 'Đang làm · ' + a.answered + ' câu'}</b>
          {(a.finished || !admin) && (
            <button className="soft" onClick={() => review(a.id)}>
              {a.finished ? 'Xem lại' : 'Tiếp tục'}
              <ChevronRight size={16} />
            </button>
          )}
        </div>
      ))}
    </section>
  )
}
function App() {
  const [state, setState] = useState()
  const linked = useRef()
  const [course, setCourse] = useState('grammar')
  const [filters, setFilters] = useState({ skill: 'all', query: '' })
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
    async function load(initial = false) {
      if (pages && location.hash.startsWith('#homework=')) {
        const hash = location.hash
        try {
          linked.current = (await api('homework', { hash })).id
          history.replaceState(null, '', location.pathname + location.search)
          go('homework')
        } catch (e) {
          fail(e)
        }
      }
      if (location.hash === '#vocabulary') {
        go('grammar')
        setCourse('vocabulary')
        history.replaceState(null, '', location.pathname + location.search)
      }
      if (location.hash === '#booster') {
        go('grammar')
        setCourse('booster')
        history.replaceState(null, '', location.pathname + location.search)
      }
      if (location.hash === '#progress') {
        go('progress')
        history.replaceState(null, '', location.pathname + location.search)
      }
      if (location.hash === '#collins') {
        go('practice')
        history.replaceState(null, '', location.pathname + location.search)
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
        history.replaceState(null, '', location.pathname + location.search)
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
    window.scrollTo(0, 0)
  }
  async function open(path, body, listen = false) {
    if (busy) return
    setBusy(true)
    try {
      const a = await api(path, body)
      setChoice(null)
      setExam(listen ? { ...a, openListening: true } : a)
      window.scrollTo(0, 0)
    } catch (e) {
      fail(e)
      refresh().catch(fail)
    } finally {
      setBusy(false)
    }
  }
  const review = (id) => open('attempt/' + id)
  async function leave() {
    await refresh()
    setExam(null)
    if (page === 'grammar' && ['booster', 'practice'].includes(exam.kind)) {
      requestAnimationFrame(() => document.querySelector('[data-sheet="' + (practices[exam.activity]?.page || -exam.activity) + '"]')?.scrollIntoView({ block: 'center' }))
    } else window.scrollTo(0, 0)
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
      setFilters({ skill: 'all', query: '' })
      setChoice(null)
    }
    await refresh()
    setModal('')
  }
  const account = async () => {
    const s = await refresh()
    go(s.user.role === 'admin' ? 'admin' : page === 'admin' ? 'practice' : page)
  }
  if (!state) return <div className="empty">{error || 'Đang tải KET Builder…'}</div>
  const stats = learningProgress(state.attempts, state.activities, state.user.id, state.known?.length)
  return (
    <>
      {exam ? (
        <Exam
          key={exam.id}
          start={(id) => open('start/' + id, {})}
          initial={exam}
          state={state}
          leave={leave}
          fail={fail}
        />
      ) : (
        <>
          <Header
            {...{ state, page, go }}
            account={setModal}
            logout={async () => {
              try {
                await api('account', { action: 'logout' })
                await refresh()
                go('grammar')
              } catch (e) {
                fail(e)
              }
            }}
          />
          <main className="wrap" key={state.user.id}>
            {state.user.role !== 'admin' && (
              <LearnerBar user={state.user} stats={stats} change={changeLearner}
                manage={() => setModal('learner')} details={page !== 'progress' ? () => go('progress') : null} />
            )}
            {page === 'practice' && <Practice {...{ state, review, save }} choose={setChoice} />}
            {page === 'homework' && (
              <Homework {...{ state, review, refresh }} choose={setChoice} account={setModal} />
            )}
            {page === 'grammar' && (
              <>
                <CourseTabs course={course} change={setCourse} />
                {course === 'vocabulary'
                  ? <React.Suspense fallback={<p>Đang tải thẻ từ…</p>}>
                      <Vocabulary state={state} refresh={refresh} />
                    </React.Suspense>
                  : course === 'booster'
                  ? <Booster {...{ state, review, filters, setFilters }} start={(id, listen) => open('start/' + id, {}, listen)} />
                  : <Grammar {...{ state, review }} start={(id) => open('start/' + id, {})} />}
              </>
            )}
            {page === 'progress' && <Progress attempts={state.attempts} stats={stats} review={review} />}
            {page === 'admin' && state.user.role === 'admin' && (
              <Admin {...{ state, review, refresh, fail, Progress }} />
            )}
          </main>
          <footer className="wrap between">
            <span>KET Builder · A2 Key for Schools</span>
            {pages ? <span>Tiến độ lưu trên trình duyệt này</span> :
            <button onClick={() => (state.user.role === 'admin' ? go('admin') : setModal('admin'))}>
              <ShieldCheck size={16} />
              Quản trị giáo viên
            </button>}
          </footer>
          {modal === 'learner' ? (
            <LearnerDialog state={state} change={changeLearner} close={() => setModal('')} />
          ) : modal && <Auth key={modal} mode={modal} set={setModal} finish={account} name={displayName(state.user)} />}
          {choice && (
            <Choose
              test={choice}
              close={() => setChoice(null)}
              start={(id, skill) => open('start/' + id, { skill })}
              review={review}
            />
          )}
        </>
      )}
      {error && (
        <div role="alert" className="toast">
          {error}
          <button onClick={() => setError('')}>
            <X />
          </button>
        </div>
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
