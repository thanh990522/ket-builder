import React, { useState } from 'react'
import {
  Layers3,
  BookOpen,
  NotebookPen,
  LibraryBig,
  Check,
  ArrowRight,
  ChevronRight,
  ListFilter,
  LockKeyhole,
  Play,
  FileText,
  ChevronDown,
} from 'lucide-react'
import { closed, date, Modal, Empty } from './common'

import decks from '../data/decks.json'

const units = [
  ['Danh từ và đại từ', 'Miêu tả và so sánh', 'Giới từ và động từ'],
  ['Cấu trúc câu', 'Liên từ và mệnh đề', 'Biến đổi câu'],
]
const statuses = ['Tất cả', 'Chưa học', 'Đang học', 'Hoàn thành']
export default function Grammar({ state, review, start }) {
  const [filter, setFilter] = useState(0)
  const [view, setView] = useState()
  const all = state.activities.filter((a) => a.kind === 'lesson')
  const books = [1, 2].filter((v) => all.some((a) => a.lesson && Math.ceil(a.lesson / 9) === v))
  const [volume, setVolume] = useState(() => Number(localStorage.getItem('volume')) || books[0])
  const lessons = all
    .filter((a) => a.lesson && Math.ceil(a.lesson / 9) === volume)
    .map((a) => {
      const history = state.attempts.filter((x) => x.activity === a.id)
      const recent = history[0]
      return {
        ...a,
        recent,
        status: recent ? (recent.finished ? 3 : 2) : 1,
        locked: closed(a, state.now),
      }
    })
  const extras = all.filter((a) => !a.lesson)
  const visible = (a) => !filter || filter === a.status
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
            Giáo trình chính <i />{' '}
            {books.length > 1 ? (
              <label className="select-book" title="Chọn quyển 1 hoặc 2">
                Quyển {volume}
                <ChevronDown size={16} />
                <select
                  aria-label="Chọn quyển"
                  value={volume}
                  onChange={(e) => {
                    localStorage.setItem('volume', e.target.value)
                    setVolume(+e.target.value)
                    setFilter(0)
                  }}
                >
                  {books.map((v) => (
                    <option key={v} value={v}>
                      Quyển {v}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              'Quyển ' + volume
            )}
          </div>
          <h1>English Grammar for KET</h1>
          <div className="meta">
            <span>
              <Layers3 />3 Units
            </span>
            <i />
            <span>
              <LibraryBig />
              {lessons.length} Lessons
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
        <h2>Lộ trình học</h2>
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
        </div>
      </div>
      {!lessons.some(visible) && <Empty>Chưa có bài học ở trạng thái này.</Empty>}
      <div className="grid">
        {units[volume - 1].map((title, i) => {
          const group = lessons.slice(i * 3, i * 3 + 3)
          const list = group.filter(visible)
          const done = group.filter((a) => a.status === 3).length
          const options = list.filter((a) => !a.locked || a.status === 3)
          const next =
            options.find((a) => a.status === 2) || options.find((a) => a.status === 1) || options[0]
          if (!list.length) return null
          return (
            <article key={i} className={'unit panel unit' + i}>
              <div className="unit-top">
                <span className="tag">Unit {String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <div
                  className="object"
                  style={{ backgroundPosition: ['0% 0%', '66.6667% 0%', '100% 0%'][i] }}
                />
              </div>
              <div className="meter">
                <div>
                  <i style={{ width: (done * 100) / group.length + '%' }} />
                </div>
                <span>
                  {done}/{group.length} bài
                </span>
              </div>
              <div className="lesson-list">
                {list.map((a) => (
                  <button key={a.id} disabled={!!a.locked && a.status !== 3} onClick={() => open(a)}>
                    <span className={'state s' + a.status}>
                      {a.status === 3 ? (
                        <Check size={15} />
                      ) : a.locked ? (
                        <LockKeyhole size={13} />
                      ) : a.status === 2 ? (
                        <Play size={10} fill="currentColor" />
                      ) : null}
                    </span>
                    <div>
                      <small>
                        Lesson {a.lesson} · {decks[a.lesson].slides.length} slide
                        {a.locked ? ' · ' + a.locked : a.status === 2 ? ' · Đang học' : ''}
                      </small>
                      <strong>{a.title}</strong>
                      {a.deadline && <small>Hạn {date(a.deadline)}</small>}
                    </div>
                    <ChevronRight size={18} />
                  </button>
                ))}
              </div>
              <button className="start" disabled={!next} onClick={() => open(next)}>
                {!next
                  ? 'Đã đóng'
                  : next.status === 3
                    ? 'Xem lại bài'
                    : next.status === 2 || done
                      ? 'Tiếp tục học'
                      : 'Bắt đầu học'}
                <ArrowRight size={18} />
              </button>
            </article>
          )
        })}
      </div>
      <div className="volume-nav">
        <button
          className="soft"
          onClick={() => {
            const other = volume === 1 ? 2 : 1
            setVolume(other)
            localStorage.setItem('volume', String(other))
            setFilter(0)
            window.scrollTo(0, 0)
          }}
        >
          {volume === 1 ? 'Học tiếp quyển 2' : 'Quay lại quyển 1'}
          <ArrowRight size={16} />
        </button>
      </div>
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
