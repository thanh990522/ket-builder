import React, { useState, useEffect, useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Check,
  X,
  Timer,
  Send,
  Mic,
  Square,
  RotateCcw,
  RotateCw,
  FileText,
  CircleCheck,
  BookOpen,
} from 'lucide-react'
import { api, pages, icons, Modal, score, date, closed } from './common'
import { boosters, boosterParts } from '../data/booster'
import { practices } from '../data/practice'
import TopicPractice from './TopicPractice'
import { Warmup } from './Booster'
import CollinsPaper from './CollinsPaper'
import CollinsPlayer from './CollinsPlayer'
import { reportCSV } from './sharing'
import Lesson from './Lesson'
import decks from '../data/decks.json'

const sequence = (first, last) => Array.from({ length: last - first + 1 }, (_, i) => first + i)
function partsFor(attempt) {
  if (attempt.kind === 'practice') return practices[attempt.activity].parts
  if (attempt.kind === 'booster') return boosterParts(boosters[attempt.activity])
  if (attempt.book) {
    const { book } = attempt
    return [
      ...decks[book.id].slides.map((slide, i) => ({
        skill: 'Lý thuyết',
        num: i + 1,
        slide,
        ids: [],
      })),
      ...book.parts.map(({ count, options, manual, note, labels }, i) => ({
        skill: 'Practice',
        num: i + 1,
        options,
        manual,
        note,
        labels,
        ids: sequence(1, count).map((n) => 'G' + (i + 1) + '_' + n),
      })),
    ]
  }
  const parts = []
  function add(skill, num, start, end, options, track) {
    if (attempt.skill !== 'all' && attempt.skill !== skill) return
    parts.push({
      skill,
      num,
      ids: sequence(start, end).map((n) => skill[0] + n),
      options: options ? [...options] : null,
      track,
      manual: ['Writing', 'Speaking'].includes(skill),
    })
  }
  add('Reading', 1, 1, 6, 'ABC')
  add('Reading', 2, 7, 13, 'ABC')
  add('Reading', 3, 14, 18, 'ABC')
  add('Reading', 4, 19, 24, 'ABC')
  add('Reading', 5, 25, 30)
  add('Writing', 6, 31, 31)
  add('Writing', 7, 32, 32)
  for (let i = 1; i <= 5; i++)
    add(
      'Listening',
      i,
      i * 5 - 4,
      i * 5,
      i === 2 ? null : i === 5 ? 'ABCDEFGH' : 'ABC',
      i,
    )
  add('Speaking', 1, 1, 1, null, 6)
  add('Speaking', 2, 2, 2, null, 7)
  return parts
}
function AudioPlayer({ n, attemptId, src }) {
  const player = useRef()
  const [speed, setSpeed] = useState(1)
  const [error, setError] = useState(false)
  const seek = (by) => {
    const audio = player.current
    audio.currentTime = Math.min(audio.duration || 0, Math.max(0, audio.currentTime + by))
  }
  return (
    <div className="audio-box">
      <div className="between">
        <strong>Track {n}</strong>
        <small>{src ? 'Cambridge · Exam Booster' : 'Bản thu giáo viên'}</small>
      </div>
      <audio
        ref={player}
        controls
        preload="metadata"
        onError={() => setError(true)}
        src={src || '/api/media/' + attemptId + '/audio/' + n}
      />
      {error && <p className="error">Không thể tải bản nghe. Hãy tải lại trang.</p>}
      <div className="between controls">
        <button onClick={() => seek(-10)}>
          <RotateCcw />
          10s
        </button>
        <button
          onClick={() => {
            player.current.currentTime = 0
            player.current.play().catch(() => setError(true))
          }}
        >
          Phát lại
        </button>
        <button onClick={() => seek(10)}>
          10s
          <RotateCw />
        </button>
        <select
          value={speed}
          aria-label="Tốc độ phát"
          onChange={(e) => {
            setSpeed(+e.target.value)
            player.current.playbackRate = +e.target.value
          }}
        >
          {[0.5, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2].map((s) => (
            <option value={s} key={s}>
              {s}×
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
function Transcript({ script, part }) {
  let start = 0
  const blocks = []
  script.hints.forEach((hint, i) => {
    const where = script.text.indexOf(hint, start)
    if (where < 0) return
    blocks.push(
      script.text.slice(start, where),
      <mark key={i} id={'hint-' + part.ids[i]}>
        <b>{part.skill === 'Practice' ? i + 1 : part.ids[i].slice(1)}</b> {hint}
      </mark>,
    )
    start = where + hint.length
  })
  return (
    <article className="transcript">
      <h3>{part.bonus ? 'Lời thoại · Track ' + part.track : part.skill === 'Speaking' ? 'Hội thoại mẫu' : 'Lời thoại · Listening Part ' + part.num}</h3>
      {blocks}
      {script.text.slice(start)}
    </article>
  )
}
function Recorder({ attempt, id, fail, setRecording, saved }) {
  const rec = useRef(null)
  const [version, bump] = useState(0)
  const [progress, set] = useState('')
  useEffect(
    () => () => {
      rec.current?.stream.getTracks().forEach((t) => t.stop())
    },
    [],
  )
  async function upload(file) {
    if (!file) return
    setRecording(true)
    set('Đang lưu…')
    try {
      await api('voice/' + attempt.id + '/' + id, file)
      bump((v) => v + 1)
      saved(id)
    } catch (e) {
      fail(e)
    } finally {
      setRecording(false)
      set('')
    }
  }
  async function start() {
    try {
      setRecording(true)
      set('Chờ micro…')
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      rec.current = recorder
      const chunks = []
      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        upload(new Blob(chunks, { type: recorder.mimeType }))
      }
      recorder.start()
      set('Dừng ghi')
    } catch (e) {
      rec.current?.stream.getTracks().forEach((t) => t.stop())
      setRecording(false)
      set('')
      fail(new Error('Không truy cập được micro. Bạn có thể tải bản ghi lên.'))
    }
  }
  const hasFile = attempt.recordings.includes(id)
  const [localSource, setLocalSource] = useState()
  useEffect(() => {
    if (!pages || !hasFile) return
    let active = true, url
    api('voice/' + attempt.id + '/' + id).then(blob => {
      if (active && blob) {
        url = URL.createObjectURL(blob)
        setLocalSource(url)
      }
    }).catch(fail)
    return () => {
      active = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [hasFile, attempt.id, id, version])
  return (
    <div className="stack">
      {hasFile && (
        <>
          <small>Bản ghi của học sinh</small>
          <audio controls src={pages ? localSource : '/api/voice/' + attempt.id + '/' + id + '?v=' + version} />
        </>
      )}
      {!attempt.finished && (
        <>
          <button
            className="soft"
            disabled={!!progress && progress !== 'Dừng ghi'}
            onClick={() => (progress ? rec.current.stop() : start())}
          >
            {progress ? <Square size={16} /> : <Mic size={16} />}
            {progress || 'Ghi âm câu trả lời'}
          </button>
          <label>
            Hoặc tải bản thu (tối đa 25 MB)
            <input
              type="file"
              disabled={!!progress}
              accept="audio/*"
              onChange={(e) => upload(e.target.files[0])}
            />
          </label>
        </>
      )}
    </div>
  )
}

function Question({ id, part, prompt, choices, value, change, attempt, checks, fail, setRecording, saved, showHint }) {
  const result = attempt.result?.[id] || checks[id]
  const review = !!attempt.finished
  const number = id.split('_')[1] || id.slice(1)
  const essay = /^[WS]/.test(id)
  const pictures = part.skill === 'Listening' && part.num === 1 && typeof choices?.[0] !== 'string'
  return (
    <div id={'item-' + id} className={'question ' + (result ? (result.ok ? 'correct' : 'wrong') : '')}>
      <div className="between">
        <strong>
          {part.skill === 'Speaking' ? 'Phần ' : 'Câu '}
          {number} {part.labels?.[number - 1]}
        </strong>
        {result && (
          <b>
            {result.ok ? (
              <>
                <Check size={16} />
                Đúng
              </>
            ) : (
              <>
                <X size={16} />
                {value ? 'Sai' : 'Bỏ trống'}
              </>
            )}
          </b>
        )}
      </div>
      {prompt && <p className="prompt" lang="en">
        {prompt.split('*').map((s, j) => j % 2 ? <strong key={j}>{s}</strong> : s)}
      </p>}
      {part.skill === 'Speaking' && <Recorder {...{ id, attempt, fail, setRecording, saved }} />}
      {part.options ? (
        <div className={choices ? 'options word-choices' : 'options'}>
          {part.options.map((option, i) => (
            <button
              disabled={review}
              aria-pressed={value === option}
              aria-label={pictures ? 'Câu ' + number + ' · Hình ' + option : undefined}
              className={(value === option ? 'chosen ' : '') + (result?.key === option ? 'answer' : '')}
              key={option}
              onClick={() => change(id, value === option ? '' : option)}
            >
              {attempt.book ? option : <span className="cx-letter">{option}</span>}
              {choices && <span lang="en">{choices[i]}</span>}
            </button>
          ))}
        </div>
      ) : essay || part.manual ? (
        <>
          <textarea
            aria-label={'Câu ' + number}
            disabled={review}
            rows={essay ? 8 : 2}
            value={value}
            maxLength={essay ? 4000 : 450}
            placeholder={part.skill === 'Speaking' ? 'Ghi chú (nếu có)' : 'Nhập câu trả lời…'}
            onChange={(e) => change(id, e.target.value)}
          />
          {part.skill === 'Writing' && (
            <small>{value.trim().split(/\s+/).filter(Boolean).length} từ</small>
          )}
        </>
      ) : (
        <input
          aria-label={'Câu ' + number}
          disabled={review}
          spellCheck="false"
          maxLength={100}
          value={value}
          onChange={(e) => change(id, e.target.value)}
          placeholder="Nhập đáp án"
        />
      )}
      {result && !result.ok && (
        <small className="correction">
          Đáp án đúng · {result.alternatives?.join(' / ') || result.key}
        </small>
      )}
      {result && part.skill === 'Listening' && (
        <button className="link" onClick={() => showHint(id)}>
          <FileText size={15} />
          Xem trong lời thoại
        </button>
      )}
    </div>
  )
}

export default function Exam({ initial, state, leave, fail, start }) {
  const [attempt, setAttempt] = useState(initial)
  const unit = boosters[attempt.activity]
  const practice = practices[attempt.activity]
  const parts = partsFor(attempt)
  const { book, finished } = attempt
  const previousPosition = 'keyup-position-' + attempt.id
  const position = book ? 'keyup-slide-' + attempt.id : previousPosition
  const [index, setIndex] = useState(() => {
    if (book && initial.openSlides) return 0
    if (finished || initial.openListening) return Math.max(0, parts.findIndex((p) => p.track || p.skill === 'Practice'))
    let saved = Number(localStorage.getItem(position))
    if (book && localStorage.getItem(position) === null) {
      // Preserve the current exercise when upgrading from the page-based reader.
      const oldPractice = book.parts[0].start - book.theory
      const oldIndex = Number(localStorage.getItem(previousPosition))
      if (oldIndex >= oldPractice) saved = decks[book.id].slides.length + oldIndex - oldPractice
    }
    return Number.isInteger(saved) && parts[saved] ? saved : 0
  })
  const part = parts[index]
  const keys = [...new Set(parts.map((p) => p.skill))]
  const [view, setView] = useState(finished && part.track ? 'script' : 'page')
  const [checks, setChecks] = useState({})
  // Older print layouts included six extra free-response boxes in Lesson 4.
  const [answers, setAnswers] = useState(() => {
    if (book?.id !== 4) return attempt.answers
    const valid = new Set(parts.flatMap((p) => p.ids))
    return Object.fromEntries(Object.entries(attempt.answers).filter(([id]) => valid.has(id)))
  })
  const [recording, setRecording] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [feedback, setFeedback] = useState(initial.feedback)
  const [sent, setSent] = useState(false)
  const [now, setNow] = useState(attempt.now)
  const expires = Math.min(attempt.expires || Infinity, attempt.deadline || Infinity)
  const seconds = Math.max(0, Math.ceil((expires - now) / 1000))
  const current = useRef(answers),
    revision = useRef(initial.revision),
    queue = useRef(Promise.resolve()),
    pending = useRef(),
    complete = useRef(!!finished)
  const ids = parts.flatMap((p) => p.ids)
  const answered = (id) => !!answers[id]?.trim() || attempt.recordings.includes(id)
  const count = ids.filter(answered).length
  const item = state.activities.find((a) => a.id === attempt.activity)
  const teacher = state.user.role === 'admin' && state.user.id !== attempt.user
  async function checkExercise() {
    setBusy(true)
    try {
      await persist()
      if (!complete.current) {
        const results = await api('check/' + attempt.id + '/' + part.num, { revision: revision.current })
        setChecks((old) => ({ ...old, ...results }))
        if (practice) {
          const firstMiss = part.ids.find(id => results[id]?.ok === false)
          if (firstMiss) requestAnimationFrame(() =>
            document.getElementById('item-' + firstMiss)?.scrollIntoView({ block: 'center' }))
        } else {
          const sheet = document.querySelector('.questions')
          sheet?.scrollTo(0, 0)
          if (sheet?.getBoundingClientRect().top < 0) sheet.scrollIntoView({ block: 'start' })
        }
      }
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }
  useEffect(() => {
    const questions = document.querySelector('.questions')
    if (questions) questions.scrollTop = 0
  }, [index, finished])
  function move(i, submitted = !!finished) {
    if (recording) return
    setIndex(i)
    if (!submitted) localStorage.setItem(position, i)
    setView(submitted && parts[i].track ? 'script' : 'page')
    window.scrollTo(0, 0)
  }
  function persist(submit = false) {
    clearTimeout(pending.current)
    const data = current.current
    queue.current = queue.current
      .catch(() => {})
      .then(async () => {
        if (complete.current) return
        try {
          const res = await api('attempt/' + attempt.id, {
            answers: data,
            revision: revision.current,
            submit,
          })
          revision.current = res.revision
          if (res.finished) {
            complete.current = true
            setAttempt(res)
            setAnswers(res.answers)
            setConfirm(false)
            localStorage.removeItem(position)
            const first = parts.findIndex((p) => p.track || p.skill === 'Practice')
            move(first < 0 ? 0 : first, true)
          } else if (current.current === data) setStatus('Đã lưu')
        } catch (e) {
          setStatus('Chưa lưu')
          throw e
        }
      })
    return queue.current
  }
  function change(id, value) {
    if (finished || busy) return
    setChecks((old) => ({ ...old, [id]: null }))
    current.current = { ...current.current, [id]: value }
    setAnswers(current.current)
    setStatus('Đang lưu…')
    clearTimeout(pending.current)
    pending.current = setTimeout(() => persist().catch(fail), 400)
  }
  useEffect(() => {
    if (finished) return
    const onLeave = () => {
      if (document.hidden && pending.current && !complete.current) persist().catch(fail)
    }
    document.addEventListener('visibilitychange', onLeave)
    const offset = attempt.now - Date.now()
    const timer = Number.isFinite(expires) && setInterval(() => {
      const time = Date.now() + offset
      setNow(time)
      if (time >= expires && !complete.current) persist().catch(fail)
    }, 1000)
    return () => {
      clearInterval(timer)
      clearTimeout(pending.current)
      document.removeEventListener('visibilitychange', onLeave)
    }
  }, [finished, expires])
  async function action(submit = false) {
    if (recording || busy) return
    setBusy(true)
    try {
      if (!finished) await persist(submit)
      if (!submit) await leave()
    } catch (e) {
      fail(e)
      if (
        !submit &&
        status !== 'Đang lưu…' &&
        window.confirm('Chưa thể đồng bộ. Rời trang và giữ bản lưu gần nhất?')
      )
        await leave()
    } finally {
      setBusy(false)
    }
  }
  const track = unit ? part.track : part.track ? (attempt.test - 1) * 7 + part.track : null
  function downloadReport() {
    const file = new Blob([reportCSV({ ...attempt, name: pages ? state.user.name : attempt.name }, parts)], { type: 'text/csv;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = 'KET-Builder-' + (practice ? 'Practice-' + practice.page : unit ? 'Exam-Booster-' + unit.page : book ? 'Lesson-' + book.id : 'Test-' + attempt.test + '-' + attempt.skill) + '-' + attempt.finished + '.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  }
  const time = [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':')
  const script = unit ? part.track && attempt.script : attempt.scripts?.[part.track - 1]
  function showHint(id) {
    setView('script')
    requestAnimationFrame(() => {
      const hint = document.getElementById('hint-' + id)
      if (!hint) return
      hint.scrollIntoView({ behavior: 'smooth', block: 'center' })
      hint.animate?.([{ background: '#ffb727' }, { background: '#ffed91' }], { duration: 2200 })
    })
  }
  const nextLesson =
    book && state.activities.find((a) => a.lesson === book.id + 1 && !closed(a, state.now))
  const examTask = practice && state.activities.find(a => a.id === -practice.page && !closed(a, state.now))
  const nextUnit = unit?.topic.pages.slice(unit.topic.pages.indexOf(unit.page) + 1)
    .map(page => state.activities.find(a => a.id === -page))
    .find(a => a && !closed(a, state.now) &&
      !state.attempts.some(x => x.activity === a.id && x.finished))
  const partTitle = 'Part '
  function question(id, prompt, choices) {
    return (
      <Question
        key={id}
        {...{ id, part, prompt, choices, attempt, checks, fail, setRecording, change, showHint }}
        saved={(id) => setAttempt((a) => ({ ...a, recordings: [...a.recordings, id] }))}
        value={answers[id] || ''}
      />
    )
  }
  return (
    <div className={'exam' + (practice || unit ? ' booster-exam' : '')}>
      <header>
        <div className="wrap between exam-head">
          <button
            className="icon"
            disabled={busy || recording}
            aria-label="Quay lại"
            onClick={() => action()}
          >
            <ChevronLeft />
          </button>
          <div className="exam-title">
            <strong>
              {book ? 'Lesson ' + book.id + ' · ' : ''}
              {attempt.title}
            </strong>
            <small>
              {finished
                ? 'Đã nộp · ' + date(finished)
                : count + '/' + ids.length + ' câu' + (status ? ' · ' + status : '')}
            </small>
          </div>
          {!finished && attempt.kind === 'homework' && (
            <b className="time">
              <Timer size={18} />
              {time}
            </b>
          )}
          {finished ? (
            <button className="soft" onClick={() => action()}>
              Hoàn tất
            </button>
          ) : (
            <button className="primary" disabled={recording || busy} onClick={() => setConfirm(true)}>
              Nộp bài
              <Send size={16} />
            </button>
          )}
        </div>
      </header>
      <main className="wrap">
        {finished && (
          <section className="panel summary stack">
            <div className="between">
              <h3>
                {teacher ? attempt.name : 'Kết quả'} · {score(attempt)}
              </h3>
              {(book || unit || practice) && !teacher && (
                <div className="actions">
                  {!closed(item, state.now) && (
                    <button className="soft" onClick={() => start(item.id)}>
                      Học lại
                    </button>
                  )}
                  {examTask && (
                    <button className="primary" onClick={() => start(examTask.id)}>
                      Làm Exam task <ArrowRight size={16} />
                    </button>
                  )}
                  {nextUnit && (
                    <button className="primary" onClick={() => start(nextUnit.id)}>
                      {nextUnit.skill} {boosters[nextUnit.id].num}
                      <ArrowRight size={16} />
                    </button>
                  )}
                  {nextLesson && (
                    <button className="primary" onClick={() => start(nextLesson.id)}>
                      Lesson {nextLesson.lesson}
                      <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              )}
            </div>
            {!!attempt.total && (
              <small>
                Điểm tính trên các câu chấm tự động.{' '}
                {parts.some((p) => p.manual) && (pages ? 'Gửi phần tự luận cho giáo viên để được nhận xét.' : 'Phần tự luận do giáo viên nhận xét.')}
              </small>
            )}
            {pages && (
              <div className="between report">
                <small>Kết quả lưu trên trình duyệt này. Tải bảng trả lời để gửi giáo viên.
                  {!!attempt.recordings.length && ' Tệp CSV không kèm bản ghi âm.'}</small>
                <button className="soft" onClick={downloadReport}>Tải kết quả CSV</button>
              </div>
            )}
            {teacher ? (
              <>
                <textarea
                  aria-label="Nhận xét"
                  rows="3"
                  maxLength={4000}
                  value={feedback}
                  onChange={(e) => {
                    setFeedback(e.target.value)
                    setSent(false)
                  }}
                  placeholder="Nhận xét bài làm…"
                />
                <button
                  className="soft"
                  onClick={async () => {
                    try {
                      await api('admin/feedback/' + attempt.id, { feedback })
                      setSent(true)
                    } catch (e) {
                      fail(e)
                    }
                  }}
                >
                  {sent ? 'Đã lưu nhận xét' : 'Gửi nhận xét'}
                </button>
              </>
            ) : (
              attempt.feedback && (
                <div className="prose">
                  <strong>Nhận xét của giáo viên</strong>
                  <p>{attempt.feedback}</p>
                </div>
              )
            )}
          </section>
        )}
        {practice ? (
          <TopicPractice
            {...{ attempt, parts, index, move, answers, answered, change, checks, checkExercise, busy }}
            unit={boosters[-practice.page]}
            player={part.track && <AudioPlayer n={part.track}
              src={pages ? './data/booster/audio/' + part.track + '.mp3' : '/api/booster/' + attempt.id + '/audio'} />}
            transcript={part.track && attempt.script && <Transcript script={attempt.script} part={{ ...part, bonus: true }} />}
            finish={() => (finished ? action() : setConfirm(true))}
          />
        ) : book ? (
          <Lesson
            {...{ attempt, item, parts, index, move, question, answered, checks, checkExercise, busy, confirm }}
            finish={() => (finished ? action() : setConfirm(true))}
          />
        ) : (
          <>
            {unit && !finished && <Warmup unit={unit} />}
            {(!unit || parts.length > 1) && <div className="exam-nav">
              <div className="tabs">
                {keys.map((s) => {
                  const Icon = icons[s] || BookOpen
                  return (
                    <button
                      disabled={recording}
                      className={s === part.skill ? 'active' : ''}
                      key={s}
                      onClick={() => move(parts.findIndex((p) => p.skill === s))}
                    >
                      <Icon size={17} />
                      {s}{unit && (s === 'Listening' ? ' · Track ' + unit.track : ' · Part ' + unit.num)}
                    </button>
                  )
                })}
              </div>
              {!unit && <div className="steps">
                <small>{partTitle}</small>
                {parts.map((p, i) =>
                  p.skill !== part.skill ? null : (
                    <button
                      key={i}
                      disabled={recording}
                      title={partTitle + p.num}
                      className={
                        i === index
                          ? 'here'
                          : finished && p.ids.some((id) => attempt.result[id]?.ok === false)
                            ? 'miss'
                            : p.ids.length && p.ids.every(answered)
                              ? 'filled'
                              : ''
                      }
                      onClick={() => move(i)}
                    >
                      {p.num}
                    </button>
                  ),
                )}
              </div>}
            </div>}
            <CollinsPaper
              {...{ unit, attempt, part, question, answers, change, showHint, answered }}
              transcript={script && view === 'script' && <Transcript script={script} part={part} />}
              toggle={script && (
                <button className="link" onClick={() => setView(view === 'script' ? 'page' : 'script')}>
                  {view === 'script' ? 'Ẩn lời thoại' : 'Xem lời thoại'}
                </button>
              )}
              player={
                unit ? track && (
                  <AudioPlayer n={track} key={track}
                    src={pages ? './data/booster/audio/' + track + '.mp3' : '/api/booster/' + attempt.id + '/audio'} />
                ) : part.skill === 'Listening' && !state.tracks.includes(track) ? (
                  <CollinsPlayer
                    key={finished ? 'review' : 'practice'}
                    test={attempt.test}
                    part={part.num}
                    src={pages ? './data/listening/' + attempt.test + '.mp3' : '/api/media/' + attempt.id + '/listening/' + attempt.test}
                    review={!!finished}
                    next={part.num < 5 && !state.tracks.includes(track + 1) ? () => move(index + 1) : null}
                  />
                ) : (
                  track && state.tracks.includes(track) && (
                    <AudioPlayer
                      key={track}
                      n={track}
                      attemptId={attempt.id}
                    />
                  )
                )
              }
            />
            <div className="between pager">
              <button
                className="soft"
                style={unit && !index ? { visibility: 'hidden' } : undefined}
                disabled={index === 0 || recording}
                onClick={() => move(index - 1)}
              >
                <ChevronLeft size={16} />
                Trước
              </button>
              {index < parts.length - 1 ? (
                <button className="primary" disabled={recording} onClick={() => move(index + 1)}>
                  {unit ? 'Làm bài nghe' : 'Tiếp theo'}
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  className="primary"
                  disabled={recording}
                  onClick={() => (finished ? action() : setConfirm(true))}
                >
                  {finished ? 'Hoàn tất' : 'Nộp bài'}
                </button>
              )}
            </div>
          </>
        )}
      </main>
      {confirm && (
        <Modal
          title={practice ? 'Nộp tất cả các phần Practice?' : book ? 'Nộp toàn bộ Lesson ' + book.id + '?' : 'Nộp bài?'}
          close={() => setConfirm(false)}
        >
          <div className="stack">
            <p>
              {unit && parts.length > 1 && <strong>Bài này gồm cả Reading và Listening. </strong>}
              Bạn đã trả lời {count}/{ids.length} câu.{' '}
              {count < ids.length ? 'Câu bỏ trống ở phần chấm tự động sẽ tính sai.' : ''}{' '}
              {attempt.kind === 'homework' ? 'Bạn chỉ được nộp một lần.' : ''}
            </p>
            <button className="primary" disabled={busy} onClick={() => action(true)}>
              <CircleCheck size={18} />
              Xác nhận nộp
            </button>
            <button className="soft" onClick={() => setConfirm(false)}>
              Tiếp tục làm bài
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
