import React, { useState } from 'react'
import {
  Layers3,
  BookOpen,
  NotebookPen,
  LibraryBig,
  CircleCheck,
  ChevronRight,
  ListFilter,
  LockKeyhole,
  Play,
  FileText,
} from 'lucide-react'
import { closed, date, Modal, Empty } from './common'
import decks from '../data/decks.json'

const statuses = ['Tất cả', 'Chưa học', 'Đang học', 'Hoàn thành']
export default function Grammar({ state, review, start }) {
  const [filter, setFilter] = useState(0)
  const [view, setView] = useState()
  const all = state.activities.filter((a) => a.kind === 'lesson')
  const submitted = new Set(state.attempts.filter(a => a.finished).map(a => a.activity))
  const lessons = all
    .filter((a) => a.lesson)
    .sort((a, b) => a.lesson - b.lesson)
    .map((a) => {
      const recent = state.attempts.find((x) => x.activity === a.id)
      return {
        ...a,
        recent,
        status: recent ? (recent.finished ? 3 : 2) : 1,
        locked: closed(a, state.now),
      }
    })
  const extras = all.filter((a) => !a.lesson)
  const visible = lessons.filter((a) => !filter || filter === a.status)
  const completed = lessons.filter(a => submitted.has(a.id)).length
  function open(a) {
    if (a.recent?.finished) review(a.recent.id)
    else start(a.id)
  }
  return (
    <>
      <div className="hero">
        <div className="hero-art" />
        <div className="intro">
          <div className="series">
            <BookOpen size={18} />
            Giáo trình chính
          </div>
          <h1>English Grammar for KET</h1>
          <div className="meta">
            <span>
              <LibraryBig />
              {lessons.length} Lessons
            </span>
            <i />
            <span>
              <Layers3 />
              {lessons.reduce((n, a) => n + decks[a.lesson].slides.length, 0)} slide
            </span>
            <i />
            <span>
              <NotebookPen />
              {lessons.reduce((n, a) => n + a.exercises, 0)} bài tập
            </span>
          </div>
        </div>
      </div>
      <div className="between toolbar">
        <div>
          <h2>Danh sách bài học</h2>
          {completed > 0 && <small>Đã hoàn thành {completed}/{lessons.length} bài</small>}
        </div>
        <div className="filters">
          <div className="tabs">
            {statuses.map((name, i) => (
              <button
                key={name}
                aria-pressed={filter === i}
                onClick={() => setFilter(i)}
                className={filter === i ? 'active' : ''}
              >
                {name}
              </button>
            ))}
          </div>
          <label className="mobile-filter">
            <ListFilter size={18} />
            <select
              aria-label="Lọc theo trạng thái"
              value={filter}
              onChange={(e) => setFilter(Number(e.target.value))}
            >
              {statuses.map((x, i) => (
                <option value={i} key={x}>
                  {x}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      {!visible.length ? (
        <Empty>Chưa có bài học ở trạng thái này.</Empty>
      ) : (
        <ol className="panel lesson-list" aria-label="Danh sách bài học">
          {visible.map((a) => {
            const done = a.status === 3
            const locked = !!a.locked && !done
            const deck = decks[a.lesson]
            return (
              <li key={a.id}>
                <button disabled={locked} onClick={() => open(a)}>
                  <span className="lesson-number">Lesson {a.lesson}</span>
                  <span className="lesson-topic">
                    <strong>{a.title}</strong>
                    <small>{deck.title}</small>
                    {a.deadline && <small>Hạn {date(a.deadline)}</small>}
                  </span>
                  <span className="lesson-size">
                    <span><Layers3 size={16} />{deck.slides.length} slide</span>
                    <span><NotebookPen size={16} />{a.exercises} bài tập</span>
                  </span>
                  <span className={'lesson-status ' + (locked ? 'locked' : 's' + a.status)}>
                    {done ? <CircleCheck size={16} /> : locked ? <LockKeyhole size={15} /> :
                      a.status === 2 ? <Play size={13} fill="currentColor" /> : null}
                    {locked ? a.locked : statuses[a.status]}
                  </span>
                  <ChevronRight size={19} />
                </button>
              </li>
            )
          })}
        </ol>
      )}
      {!!extras.length && (
        <section className="stack extra">
          <h2>Tài liệu bổ sung</h2>
          {extras.map((a) => (
            <div key={a.id} className="panel row">
              <FileText />
              <h3>{a.title}</h3>
              <button className="soft" disabled={!!closed(a, state.now)} onClick={() => setView(a)}>
                {closed(a, state.now) || 'Xem bài học'}
              </button>
            </div>
          ))}
        </section>
      )}
      {view && (
        <Modal wide title={view.title} close={() => setView(null)}>
          <Supplement item={view} />
        </Modal>
      )}
    </>
  )
}
export function Supplement({ item }) {
  return (
    <>
      <p className="prose">{item.content}</p>
      {item.pdf && (
        <>
          <a className="link" href={'/api/lesson/' + item.id} target="_blank" rel="noreferrer">
            Mở tài liệu PDF
          </a>
          <iframe title={item.title} src={'/api/lesson/' + item.id} />
        </>
      )}
    </>
  )
}
