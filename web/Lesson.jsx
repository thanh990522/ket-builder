import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, Eye, EyeOff,
  Lightbulb, Maximize2, Minimize2, NotebookPen, Presentation,
} from 'lucide-react'
import { api, date, pages } from './common'
import { Supplement } from './Grammar'
import decks from '../data/decks.json'
import './lesson.css'

function Slide({ slide }) {
  const [reveal, setReveal] = useState(false)
  return (
    <>
      <div className="rules">
        {slide.cards.map(([title, formula, description, example], i) => (
          <article key={title}>
            <h3><span>{i + 1}</span>{title}</h3>
            <div className="formula">{formula}</div>
            <p>{description}</p>
            <blockquote lang="en">
              {example.split('*').map((s, j) => j % 2 ? <strong key={j}>{s}</strong> : s)}
            </blockquote>
          </article>
        ))}
      </div>
      <div className="teaching-tip"><Lightbulb size={20} />{slide.tip}</div>
      <div className="quick-check">
        <div>
          <b>Thử sức</b>
          <span lang="en">{slide.question}</span>
        </div>
        <button className="soft" aria-expanded={reveal} onClick={() => setReveal(!reveal)}>
          {reveal ? <EyeOff size={17} /> : <Eye size={17} />}
          {reveal ? 'Ẩn đáp án' : 'Xem đáp án'}
        </button>
        {reveal && <p><strong>{slide.answer}</strong> · {slide.reason}</p>}
      </div>
    </>
  )
}

// Only request the answer material in review mode. The classroom server enforces submission.
function useMaterial(attempt, name, enabled) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)
  const lesson = attempt.book.id
  useEffect(() => {
    if (!enabled || data) return
    let active = true
    async function load() {
      if (!pages) return api('material/' + attempt.id + '/' + name)
      const res = await fetch('./data/' + name + '/' + lesson + '.json')
      if (!res.ok) throw new Error('Không tải được nội dung bài học.')
      return res.json()
    }
    setError('')
    load().then((value) => {
      if (active) setData(value)
    }).catch((e) => {
      if (active) setError(e.message)
    })
    return () => { active = false }
  }, [enabled, name, lesson, attempt.id, reload, data])
  return [data, error ? (
    <p role="alert">{error} <button className="link" onClick={() => setReload(reload + 1)}>Thử lại</button></p>
  ) : <p role="status">Đang tải…</p>]
}

function Practice({ attempt, part, question, checks, checkExercise, busy, material, loading }) {
  const [solutions, pending] = useMaterial(attempt, 'solutions', !!attempt.finished && part.manual)
  const task = material?.[part.num - 1]
  if (!task) return loading
  const checked = !attempt.finished && part.ids.every((id) => checks[id])
  const button = !attempt.finished && !part.manual && (
    <button className="primary" disabled={busy} onClick={checkExercise}>
      <CheckCircle2 size={17} />Kiểm tra
    </button>
  )
  return (
    <div className="worksheet">
      <div className="instructions">
        <h3 lang="en">{task.title}</h3>
        {part.note && <p>{part.note}</p>}
        {part.manual ? (
          <p>{pages ? 'Bài tự luận. Nộp bài để xem gợi ý.' : 'Giáo viên nhận xét phần này.'}
            {attempt.book.id === 16 && part.num === 4 && ' Các nhóm A–I có 5 câu mỗi nhóm. Điền theo thứ tự từ 1 đến 45.'}
          </p>
        ) : !part.options && <p>Điền các từ theo thứ tự, cách nhau bằng dấu cách.</p>}
        {task.bank && <div className="word-bank" lang="en">{task.bank.map((s, i) => <span key={i}>{s}</span>)}</div>}
        {task.intro && <p lang="en" className="passage">{task.intro}</p>}
        {attempt.finished && part.manual && (
          <details key={part.num} className="references">
            <summary>Gợi ý đáp án · Exercise {part.num}</summary>
            {solutions ? <p className="passage">{solutions[part.num]}</p> : pending}
          </details>
        )}
      </div>
      <div className={task.passage ? 'with-text' : ''}>
        {task.passage && <div className="passage exercise-text" lang="en">{task.passage}</div>}
        <div className="questions">
          <div className="between">
            <strong>{attempt.finished ? 'Chữa bài' : 'Phiếu trả lời'} · {part.ids.length} câu</strong>
            {button}
          </div>
          {checked && <p className="check-result" role="status">
            Đúng {part.ids.filter((id) => checks[id].ok).length}/{part.ids.length} câu. Bạn có thể sửa trước khi nộp.
          </p>}
          <div className={task.compact ? 'short-questions' : ''}>
            {part.ids.map((id, i) => question(id, task.questions?.[i], task.choices?.[i]))}
          </div>
          {button}
        </div>
      </div>
    </div>
  )
}

export default function Lesson(props) {
  const { attempt, item, parts, index, move, answered, confirm, finish, busy } = props
  const { book, finished } = attempt
  const deck = decks[book.id]
  const part = parts[index]
  const theory = !!part.slide
  const total = deck.slides.length
  const [material, loading] = useMaterial(attempt, 'lessons', !theory)
  const [presenting, setPresenting] = useState(false)
  const panel = useRef(null)
  const lastSlide = useRef(0)
  const lastTask = useRef(total)
  useEffect(() => {
    if (theory) lastSlide.current = index
    else lastTask.current = index
    panel.current.scrollTop = 0
  }, [index, theory])
  function closePresentation() {
    if (document.fullscreenElement === panel.current) document.exitFullscreen().catch(() => {})
    setPresenting(false)
  }
  function togglePresentation() {
    if (presenting) return closePresentation()
    setPresenting(true)
    // Keep the in-window presentation on browsers without the fullscreen API.
    panel.current.requestFullscreen?.().catch(() => {})
  }
  useEffect(() => {
    if (!presenting) return
    const listener = () => {
      if (!document.fullscreenElement) setPresenting(false)
    }
    document.addEventListener('fullscreenchange', listener)
    return () => document.removeEventListener('fullscreenchange', listener)
  }, [presenting])
  useEffect(() => {
    if (!theory && presenting) closePresentation()
  }, [theory, presenting])
  useEffect(() => {
    if (!theory || confirm) return
    function key(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable]')) return
      if (e.key === 'Escape' && presenting) closePresentation()
      if (e.key === 'ArrowLeft' && index > 0) move(index - 1)
      if (e.key === 'ArrowRight' && index + 1 < total) move(index + 1)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [theory, index, total, confirm, presenting, move])
  const end = index === parts.length - 1
  const nextPractice = index + 1 === total
  const unit = Math.floor(((book.id - 1) % 9) / 3) + 1
  return (
    <section ref={panel} className={'lesson-deck' + (presenting ? ' presenting' : '')}>
      <div className="deck-inner">
        <div className="deck-tools">
          {!presenting ? (
            <div className="switch-mode">
              <button aria-pressed={theory} onClick={() => move(lastSlide.current)}>
                <BookOpen size={17} />Lý thuyết <span>{total}</span>
              </button>
              <button aria-pressed={!theory} onClick={() => move(lastTask.current)}>
                <NotebookPen size={17} />Practice <span>{book.parts.length}</span>
              </button>
            </div>
          ) : <strong className="inline"><Presentation size={22} />{deck.title} · {attempt.title}</strong>}
          {theory && (
            <button className="primary present-toggle" onClick={togglePresentation}>
              {presenting ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
              {presenting ? 'Thoát' : 'Trình chiếu'}
            </button>
          )}
          {!theory && item?.deadline && <small>Hạn nộp {date(item.deadline)}</small>}
        </div>
        <div className="deck-heading">
          <div>
            <div className="eyebrow">Quyển {book.volume} · Unit {unit} · Lesson {book.id} · {deck.title}</div>
            <h1 aria-live="polite">{theory ? part.slide.title : 'Exercise ' + part.num}</h1>
          </div>
          {theory && (
            <label className="slide-jump">
              Slide {part.num} / {total}<ChevronDown size={16} />
              <select aria-label="Chọn slide" value={index} onChange={(e) => move(Number(e.target.value))}>
                {deck.slides.map((s, i) => <option key={i} value={i}>{i + 1}. {s.title}</option>)}
              </select>
            </label>
          )}
        </div>
        {theory ? (
          <Slide key={index} slide={part.slide} />
        ) : (
          <>
            <div className="steps exercise-list" aria-label="Chọn bài tập">
              {parts.slice(total).map((p, i) => (
                <button
                  key={i}
                  title={'Exercise ' + p.num}
                  aria-current={p === part ? 'step' : undefined}
                  className={p === part ? 'here'
                    : finished && p.ids.some((id) => attempt.result[id]?.ok === false) ? 'miss'
                    : p.ids.every(answered) ? 'filled' : ''}
                  onClick={() => move(i + total)}
                >{p.num}</button>
              ))}
            </div>
            <Practice {...props} {...{ part, material, loading }} />
          </>
        )}
        <div className="deck-pages">
          <button className="soft" disabled={index === 0} onClick={() => move(index - 1)}>
            <ArrowLeft size={17} />Trước
          </button>
          {theory ? (
            <div className="slide-dots">
              {deck.slides.map((s, i) => (
                <button key={s.title} title={s.title} aria-label={'Slide ' + (i + 1)}
                  aria-current={i === index ? 'step' : undefined} onClick={() => move(i)} />
              ))}
            </div>
          ) : <small>{part.num} / {book.parts.length}</small>}
          <button className="primary" disabled={busy} onClick={() => end ? finish() : move(index + 1)}>
            {end ? (finished ? 'Hoàn tất' : 'Nộp bài') : nextPractice ? 'Làm Practice' : 'Tiếp theo'}
            <ArrowRight size={17} />
          </button>
        </div>
        {!presenting && theory && index === 0 && (item?.content || item?.pdf) && <Supplement item={item} />}
      </div>
    </section>
  )
}
