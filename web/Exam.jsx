import React, { useState, useEffect, useRef } from 'react'
import { ArrowRight, ChevronLeft, CircleCheck, Download, RotateCcw, Send, Timer, Trophy } from 'lucide-react'
import { api, pages, Modal, score, percent, date, closed } from './common'
import { boosters, boosterParts, testParts } from '../data/booster'
import { levelOf, testName } from '../data/levels'
import { practices } from '../data/practice'
import TopicPractice from './TopicPractice'
import CollinsPaper from './CollinsPaper'
import Player, { CollinsPlayer } from './Player'
import { reportCSV } from './sharing'
import Lesson, { LessonTabs } from './Lesson'
import { useNarrow } from './flow'
import { Art } from './art'
import { deckOf } from './decks'
import { packFile } from './packs'
import './work.css'

const sequence = (first, last) => Array.from({ length: last - first + 1 }, (_, i) => first + i)
function partsFor(attempt) {
  if (attempt.kind === 'practice') return practices[attempt.activity].parts
  if (attempt.kind === 'booster') return boosterParts(boosters[attempt.activity])
  if (attempt.test > 8) return testParts(attempt.test, attempt.skill)
  if (attempt.book) {
    const { book } = attempt
    return [
      ...deckOf(book).slides.map((slide, i) => ({
        skill: 'Lý thuyết',
        num: i + 1,
        slide,
        ids: [],
      })),
      ...book.parts.map(({ count, start, end, ...part }, i) => ({
        ...part,
        skill: 'Practice',
        num: i + 1,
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

function Feedback({ attempt, value, set, fail }) {
  const [sent, setSent] = useState(false)
  return (
    <>
      <textarea aria-label="Nhận xét" rows="4" maxLength={4000} value={value} placeholder="Nhận xét bài làm…"
        onChange={(e) => {
          set(e.target.value)
          setSent(false)
        }} />
      <button className="soft" onClick={async () => {
        try {
          await api('admin/feedback/' + attempt.id, { feedback: value })
          setSent(true)
        } catch (e) {
          fail(e)
        }
      }}>{sent ? 'Đã lưu nhận xét' : 'Gửi nhận xét'}</button>
    </>
  )
}

function Results({ attempt, parts, teacher, close, again, following, report, children }) {
  const rate = attempt.total ? attempt.correct / attempt.total : 0
  return (
    <Modal title={teacher ? attempt.name : 'Kết quả'} close={close}>
      <div className="results">
        <Art of={attempt.total ? (rate >= 0.8 ? '🏆' : rate >= 0.5 ? '🌟' : '💪') : '📝'} />
        <div>
          <strong>{attempt.total ? attempt.correct + '/' + attempt.total + ' câu đúng' : score(attempt)}</strong>
          {!!attempt.total && <><progress max={attempt.total} value={attempt.correct} aria-label="Tỉ lệ đúng" />
            <small>{percent(attempt.correct, attempt.total)} · nộp {date(attempt.finished)}</small></>}
        </div>
      </div>
      {parts.some((p) => p.manual) && (
        <p>{attempt.total ? 'Điểm tính trên các câu chấm tự động. ' : ''}
          {pages ? 'Gửi phần tự luận cho giáo viên để được nhận xét.' : 'Phần tự luận do giáo viên nhận xét.'}</p>
      )}
      {children}
      <div className="actions stretch">
        <button className="soft" onClick={close}><CircleCheck size={17} />Xem chữa bài</button>
        {again && <button className="soft" onClick={again}><RotateCcw size={17} />Học lại</button>}
        {report && <button className="soft" onClick={report}><Download size={17} />Tải kết quả CSV</button>}
        {following && <button className="primary" onClick={following.start}>{following.label}<ArrowRight size={17} /></button>}
      </div>
      {report && <small>Kết quả lưu trên trình duyệt này. Tải bảng trả lời để gửi giáo viên.
        {!!attempt.recordings.length && ' Tệp CSV không kèm bản ghi âm.'}</small>}
    </Modal>
  )
}

export default function Exam({ initial, state, leave, fail, start }) {
  const [attempt, setAttempt] = useState(initial)
  const level = levelOf(attempt)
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
    if (book?.level === 'KET' && localStorage.getItem(position) === null) {
      // Preserve the current exercise when upgrading from the page-based reader.
      const oldPractice = book.parts[0].start - book.theory
      const oldIndex = Number(localStorage.getItem(previousPosition))
      if (oldIndex >= oldPractice) saved = deckOf(book).slides.length + oldIndex - oldPractice
    }
    return Number.isInteger(saved) && parts[saved] ? saved : 0
  })
  const part = parts[index]
  const narrow = useNarrow()
  const [checks, setChecks] = useState({})
  // Older print layouts included six extra free-response boxes in Lesson 4 of KET.
  const [answers, setAnswers] = useState(() => {
    if (book?.level !== 'KET' || book.id !== 4) return attempt.answers
    const valid = new Set(parts.flatMap((p) => p.ids))
    return Object.fromEntries(Object.entries(attempt.answers).filter(([id]) => valid.has(id)))
  })
  const [recording, setRecording] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [summary, setSummary] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [feedback, setFeedback] = useState(initial.feedback)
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
  const slides = book ? deckOf(book).slides.length : 0
  const last = useRef({ slide: 0, task: slides })
  if (book) last.current[part.slide ? 'slide' : 'task'] = index
  // Marks the current exercise and returns the first wrong question.
  async function check() {
    setBusy(true)
    try {
      await persist()
      if (complete.current) return
      const results = await api('check/' + attempt.id + '/' + part.num, { revision: revision.current })
      setChecks((old) => ({ ...old, ...results }))
      return part.ids.find((id) => results[id]?.ok === false)
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }
  function move(i, submitted = !!finished) {
    if (recording) return
    setIndex(i)
    if (!submitted) localStorage.setItem(position, i)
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
            setSummary(true)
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
    setChecks((old) => (old[id] ? { ...old, [id]: null } : old))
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
  function downloadReport() {
    const file = new Blob([reportCSV({ ...attempt, name: pages ? state.user.name : attempt.name }, parts)], { type: 'text/csv;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = level + '-Builder-' + (practice ? 'Practice-' + practice.page : unit ? 'Exam-Booster-' + unit.page : book ? 'Lesson-' + book.id : testName(attempt.test).replace('PET ', '').replaceAll(' ', '-') + '-' + attempt.skill) + '-' + attempt.finished + '.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  }
  const time = [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':')
  const available = (match) => state.activities.find((a) => levelOf(a) === level && match(a) && !closed(a, state.now))
  // After a lesson comes the next one, after Practice its Exam task, then the topic's next unit.
  const nextLesson = book && available((a) => a.lesson === book.id + 1)
  const examTask = practice && available((a) => a.id === practice.booster)
  const nextUnit = unit?.topic.pages.slice(unit.topic.pages.indexOf(unit.page) + 1)
    .map((page) => available((a) => boosters[a.id]?.page === page))
    .find((a) => a && !state.attempts.some((x) => x.activity === a.id && x.finished))
  const following = nextLesson ? { start: () => start(nextLesson.id), label: 'Lesson ' + nextLesson.lesson }
    : examTask ? { start: () => start(examTask.id), label: 'Làm Exam task' }
    : nextUnit && { start: () => start(nextUnit.id), label: nextUnit.skill + ' ' + boosters[nextUnit.id].num }
  const track = part.audio ? part.track : part.track ? (attempt.test - 1) * 7 + part.track : null
  const boosterPlayer = (n, audio, disc) => <Player title={(disc ? 'CD' + disc + ' · ' : '') + 'Track ' + n} key={n}
    src={attempt.test > 11 ? packFile(attempt, audio) : pages ? './data/' + audio
      : '/api/booster/' + attempt.id + '/audio' + (attempt.test ? '/' + n : '')} />
  // Collins parts share one recording, so the player survives a move between them.
  function player(next) {
    if (unit || level === 'PET') return track && boosterPlayer(track, part.audio, part.disc)
    if (part.skill === 'Listening' && !state.tracks.includes(track)) return (
      <CollinsPlayer key={finished ? 'review' : 'practice'} test={attempt.test} part={part.num} review={!!finished}
        src={pages ? './data/listening/' + attempt.test + '.mp3' : '/api/media/' + attempt.id + '/listening/' + attempt.test}
        next={part.num < 5 && !state.tracks.includes(track + 1) ? next : null} />
    )
    return track && state.tracks.includes(track) &&
      <Player key={track} title={'Track ' + track} src={'/api/media/' + attempt.id + '/audio/' + track} />
  }
  const tabs = book && <LessonTabs theory={!!part.slide} slides={slides} tasks={book.parts.length}
    open={(theory) => move(theory ? last.current.slide : last.current.task)} />
  const shared = {
    attempt, item, parts, index, move, answers, answered, change, check, confirm, fail, unit, tabs, setRecording,
    results: finished ? attempt.result : checks,
    busy: busy || recording,
    finish: () => (finished ? action() : setConfirm(true)),
  }
  return (
    <div className={'work' + (part.slide ? ' theory' : '')}>
      <header className="work-head">
        <button className="icon" disabled={busy || recording} aria-label="Quay lại" onClick={() => action()}>
          <ChevronLeft />
        </button>
        <div className="work-title">
          <strong>{book ? 'Lesson ' + book.id + ' · ' : ''}{attempt.title}</strong>
          <small>{finished ? 'Đã nộp · ' + date(finished)
            : count + '/' + ids.length + ' câu' + (status ? ' · ' + status : '')}</small>
        </div>
        {!narrow && tabs}
        {!finished && attempt.kind === 'homework' && <b className="time"><Timer size={18} />{time}</b>}
        {finished ? (
          <button className="primary" onClick={() => setSummary(true)}><Trophy size={16} />
            <span>{teacher ? 'Nhận xét' : 'Kết quả'}</span>{!!attempt.total && ' ' + percent(attempt.correct, attempt.total)}</button>
        ) : (
          <button className="primary" disabled={recording || busy} onClick={() => setConfirm(true)}>Nộp bài<Send size={16} /></button>
        )}
      </header>
      {practice ? (
        <TopicPractice {...shared} unit={boosters[practice.booster]} player={part.track && boosterPlayer(part.track, practice.audio)} />
      ) : book ? (
        <Lesson {...shared} />
      ) : (
        <CollinsPaper {...shared} player={player}
          script={unit ? part.track && attempt.script : attempt.scripts?.[level === 'PET' ? index : part.track - 1]}
          sample={unit ? attempt.sample : attempt.samples?.[index]}
          saved={(id) => setAttempt((a) => ({ ...a, recordings: [...a.recordings, id] }))} />
      )}
      {summary && (
        <Results {...{ attempt, parts, teacher, following: teacher ? null : following }} close={() => setSummary(false)}
          again={!teacher && (book || unit || practice) && !closed(item, state.now) ? () => start(item.id) : null}
          report={pages ? downloadReport : null}>
          {teacher ? <Feedback {...{ attempt, fail }} value={feedback} set={setFeedback} /> : attempt.feedback && (
            <div className="prose"><strong>Nhận xét của giáo viên</strong><p>{attempt.feedback}</p></div>
          )}
        </Results>
      )}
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
