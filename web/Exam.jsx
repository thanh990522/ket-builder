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
import CollinsPlayer from './CollinsPlayer'
import { reportCSV } from './sharing'
import { Supplement } from './Grammar'

const sequence = (first, last) => Array.from({ length: last - first + 1 }, (_, i) => first + i)
function partsFor(attempt) {
  if (attempt.book) {
    const { book } = attempt
    return [
      ...sequence(book.theory, book.parts[0].start - 1).map((num, i) => ({
        skill: 'Lý thuyết',
        num: i + 1,
        pages: [num],
        ids: [],
      })),
      ...book.parts.map(({ start, end, count, options, manual, note, labels }, i) => ({
        skill: 'Practice',
        num: i + 1,
        pages: sequence(start, end),
        options,
        manual,
        note,
        labels,
        ids: sequence(1, count).map((n) => 'G' + (i + 1) + '_' + n),
      })),
    ]
  }
  const first = 18 + (attempt.test - 1) * 18
  const parts = []
  function add(skill, num, start, end, pages, options, track) {
    if (attempt.skill !== 'all' && attempt.skill !== skill) return
    parts.push({
      skill,
      num,
      pages: pages.map((n) => first + n),
      ids: sequence(start, end).map((n) => skill[0] + n),
      options: options ? [...options] : null,
      track,
      manual: ['Writing', 'Speaking'].includes(skill),
    })
  }
  add('Reading', 1, 1, 6, [0, 1], 'ABC')
  add('Reading', 2, 7, 13, [2, 3], 'ABC')
  add('Reading', 3, 14, 18, [4, 5], 'ABC')
  add('Reading', 4, 19, 24, [6], 'ABC')
  add('Reading', 5, 25, 30, [7])
  add('Writing', 6, 31, 31, [8])
  add('Writing', 7, 32, 32, [9])
  for (let i = 1; i <= 5; i++)
    add(
      'Listening',
      i,
      i * 5 - 4,
      i * 5,
      i === 1 ? [10, 11] : [10 + i],
      i === 2 ? null : i === 5 ? 'ABCDEFGH' : 'ABC',
      i,
    )
  add('Speaking', 1, 1, 1, [], null, 6)
  add('Speaking', 2, 2, 2, [16], null, 7)
  return parts
}
function AudioPlayer({ n, original, attemptId }) {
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
        <small>{original ? 'Bản thu giáo viên' : 'Giọng tổng hợp'}</small>
      </div>
      <audio
        ref={player}
        controls
        preload="metadata"
        onError={() => setError(true)}
        src={pages ? './data/audio/' + n + '.mp3' : '/api/media/' + attemptId + '/audio/' + n}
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
        <b>{part.ids[i].slice(1)}</b> {hint}
      </mark>,
    )
    start = where + hint.length
  })
  return (
    <article className="transcript">
      <h3>{part.skill === 'Speaking' ? 'Hội thoại mẫu' : 'Lời thoại · Listening Part ' + part.num}</h3>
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

function Question({ id, part, value, change, attempt, checks, fail, setRecording, saved, showHint }) {
  const result = attempt.result?.[id] || checks[id]
  const review = !!attempt.finished
  const number = id.split('_')[1] || id.slice(1)
  const essay = /^[WS]/.test(id)
  return (
    <div className={'question ' + (result ? (result.ok ? 'correct' : 'wrong') : '')}>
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
      {part.skill === 'Speaking' && <Recorder {...{ id, attempt, fail, setRecording, saved }} />}
      {part.options ? (
        <div className="options">
          {part.options.map((option) => (
            <button
              disabled={review}
              aria-pressed={value === option}
              className={(value === option ? 'chosen ' : '') + (result?.key === option ? 'answer' : '')}
              key={option}
              onClick={() => change(id, value === option ? '' : option)}
            >
              {option}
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
      {result && id === 'L6' && attempt.test === 6 && (
        <small>
          Bản thu và lời thoại ghi 7.000 người. Đáp án in trong sách ghi 6.700. Cả hai đều được tính
          đúng.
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
  const parts = partsFor(attempt)
  const { book, finished } = attempt
  const position = 'keyup-position-' + attempt.id
  const [index, setIndex] = useState(() =>
    finished
      ? Math.max(
          0,
          parts.findIndex((p) => p.track || p.skill === 'Practice'),
        )
      : Math.min(parts.length - 1, +localStorage.getItem(position) || 0),
  )
  const part = parts[index]
  const keys = [...new Set(parts.map((p) => p.skill))]
  const [view, setView] = useState(finished && part.track ? 'script' : 'page')
  const [checks, setChecks] = useState({})
  const [answers, setAnswers] = useState(attempt.answers)
  const [recording, setRecording] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [feedback, setFeedback] = useState(initial.feedback)
  const [sent, setSent] = useState(false)
  const [now, setNow] = useState(attempt.now)
  const expires = Math.min(attempt.expires || Infinity, attempt.deadline || Infinity)
  const seconds = Math.max(0, Math.ceil((expires - now) / 1000))
  const current = useRef(initial.answers),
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
        document.querySelector('.questions')?.scrollTo(0, 0)
      }
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }
  useEffect(() => {
    if (book) localStorage.setItem('volume', book.volume)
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
    const timer = setInterval(() => {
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
  const track = part.track ? (attempt.test - 1) * 7 + part.track : null
  const theory = part.skill === 'Lý thuyết'
  function pageURL(n, key = false) {
    if (!book) return pages ? './data/book/' + n + '.webp' : '/api/media/' + attempt.id + '/book/' + n
    if (!pages) return '/api/book/' + attempt.id + (key ? '/key/' : '/page/') + n
    const prefix = key ? 'answers/' + book.id + '-' : 'grammar/' + (book.volume === 1 ? 'v1-' : '')
    return './data/' + prefix + n + '.webp'
  }
  function downloadReport() {
    const file = new Blob([reportCSV(attempt, parts)], { type: 'text/csv;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = 'KeyUp-' + (book ? 'Lesson-' + book.id : 'Test-' + attempt.test + '-' + attempt.skill) + '-' + attempt.finished + '.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  }
  const time = [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':')
  const script = attempt.scripts?.[part.track - 1]
  function showHint(id) {
    setView('script')
    requestAnimationFrame(() =>
      document.getElementById('hint-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
    )
  }
  const nextLesson =
    book && state.activities.find((a) => a.lesson === book.id + 1 && !closed(a, state.now))
  const partTitle = theory ? 'Trang ' : book ? 'Exercise ' : 'Part '
  return (
    <div className="exam">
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
              {book && !teacher && (
                <div className="actions">
                  {!closed(item, state.now) && (
                    <button className="soft" onClick={() => start(item.id)}>
                      Học lại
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
        <div className="exam-nav">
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
                  {s}
                </button>
              )
            })}
          </div>
          <div className="steps">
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
          </div>
        </div>
        <div className="papers">
          <section className="panel paper">
            <div className="between paper-head">
              <strong>
                {part.skill} · {partTitle}
                {part.num}
              </strong>
              {script && (
                <button className="link" onClick={() => setView(view === 'script' ? 'page' : 'script')}>
                  {view === 'script' ? 'Xem đề bài' : 'Xem lời thoại'}
                </button>
              )}
              {book && finished && !theory && (
                <button className="link" onClick={() => setView(view === 'key' ? 'page' : 'key')}>
                  {view === 'key' ? 'Xem đề bài' : 'Đáp án sách'}
                </button>
              )}
            </div>
            {theory && index === 0 && (item.content || item.pdf) && (
              <div className="pad">
                <Supplement item={item} />
              </div>
            )}
            {view === 'script' && script ? (
              <Transcript script={script} part={part} />
            ) : view === 'key' ? (
              sequence(0, book.keyPages - 1).map((n) => (
                <img key={n} alt={'Đáp án Lesson ' + book.id} src={pageURL(n, true)} />
              ))
            ) : part.pages.length ? (
              part.pages.map((n) => (
                <img
                  key={n}
                  src={pageURL(n)}
                  alt={part.skill + ' · ' + partTitle + part.num}
                />
              ))
            ) : (
              <div className="empty">
                Nghe giám khảo đặt câu hỏi. Trả lời về bản thân vào khoảng nghỉ của thí sinh B.
              </div>
            )}
            <div className="between pager">
              <button
                className="soft"
                disabled={index === 0 || recording}
                onClick={() => move(index - 1)}
              >
                <ChevronLeft size={16} />
                Trước
              </button>
              {index < parts.length - 1 ? (
                <button className="primary" disabled={recording} onClick={() => move(index + 1)}>
                  {theory && parts[index + 1].skill === 'Practice' ? 'Làm Practice' : 'Tiếp theo'}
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
          </section>
          <aside className="panel sheet">
            {part.skill === 'Listening' && !state.tracks.includes(track) ? (
              <CollinsPlayer
                key={finished ? 'review' : 'practice'}
                test={attempt.test}
                part={part.num}
                src={pages ? './data/listening/' + attempt.test + '.mp3' : '/api/media/' + attempt.id + '/listening/' + attempt.test}
                review={!!finished}
                next={part.num < 5 && !state.tracks.includes(track + 1) ? () => move(index + 1) : null}
              />
            ) : (
              track && (
                <AudioPlayer
                  key={track}
                  n={track}
                  attemptId={attempt.id}
                  original={state.tracks.includes(track)}
                />
              )
            )}
            {theory ? (
              <div className="pad stack">
                <h3>Lesson {book.id}</h3>
                <p>{attempt.title}</p>
                <div className="meter">
                  <div>
                    <i
                      style={{
                        width: ((index + 1) * 100) / parts.filter((p) => !p.ids.length).length + '%',
                      }}
                    />
                  </div>{' '}
                  Trang {index + 1}/{parts.filter((p) => !p.ids.length).length}
                </div>
                <button className="primary" onClick={() => move(index + 1)}>
                  {parts[index + 1].skill === 'Practice' ? 'Làm Practice' : 'Trang tiếp theo'}
                  <ArrowRight size={16} />
                </button>
                <button className="soft" onClick={() => move(parts.findIndex((p) => p.ids.length))}>
                  Practice · {book.parts.length} bài tập
                </button>
                {item.deadline && <small>Hạn nộp {date(item.deadline)}</small>}
              </div>
            ) : (
              <div className="questions">
                <div className="between sheet-top">
                  <h3>{finished ? 'Chữa bài' : 'Phiếu trả lời'}</h3>
                  {book && !finished && !part.manual && (
                    <button className="link" disabled={busy} onClick={checkExercise}>
                      <CircleCheck size={15} />
                      Kiểm tra
                    </button>
                  )}
                </div>
                {part.note && <small>{part.note}</small>}
                {!finished && part.ids.every((id) => checks[id]) && (
                  <p>
                    Đúng {part.ids.filter((id) => checks[id].ok).length}/{part.ids.length} câu. Bạn có
                    thể sửa trước khi nộp.
                  </p>
                )}
                {part.manual && (
                  <small>
                    {pages ? 'Tự luận, không chấm tự động.' : 'Giáo viên nhận xét phần này.'}
                    {book?.id === 16 && part.num === 4
                      ? ' Các nhóm A–I có 5 câu mỗi nhóm. Điền theo thứ tự từ 1 đến 45.'
                      : ''}
                  </small>
                )}
                {book && !part.manual && !part.options && (
                  <small>Điền các từ theo thứ tự, cách nhau bằng dấu cách.</small>
                )}
                {part.ids.map((id) => (
                  <Question
                    key={id}
                    {...{ id, part, attempt, checks, fail, setRecording, change, showHint }}
                    saved={(id) => setAttempt((a) => ({ ...a, recordings: [...a.recordings, id] }))}
                    value={answers[id] || ''}
                  />
                ))}
                {book && (
                  <div className="stack">
                    {!finished && !part.manual && (
                      <button className="soft" disabled={busy} onClick={checkExercise}>
                        Kiểm tra Exercise {part.num}
                      </button>
                    )}
                    {index < parts.length - 1 && (
                      <button className="primary" onClick={() => move(index + 1)}>
                        Exercise {part.num + 1}
                        <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      </main>
      {confirm && (
        <Modal
          title={book ? 'Nộp toàn bộ Lesson ' + book.id + '?' : 'Nộp bài?'}
          close={() => setConfirm(false)}
        >
          <div className="stack">
            <p>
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
