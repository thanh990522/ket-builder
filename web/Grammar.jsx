import React, { useState } from 'react'
import { CircleCheck, FolderOpen, LockKeyhole, Play } from 'lucide-react'
import { closed, date, Modal, Empty } from './common'
import { Head, Filter } from './Shell'
import { Art } from './art'
import decks from '../data/decks.json'

const statuses = ['Tất cả', 'Chưa học', 'Đang học', 'Hoàn thành']
export default function Grammar({ state, review, start }) {
  const [filter, setFilter] = useState(0)
  const [view, setView] = useState()
  const [listing, setListing] = useState(false)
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
  return (
    <>
      <Head title="English Grammar for KET" meta={[
        lessons.length + ' bài học',
        lessons.reduce((n, a) => n + decks[a.lesson].slides.length, 0) + ' slide',
        lessons.reduce((n, a) => n + a.exercises, 0) + ' bài tập',
        completed > 0 && 'Đã xong ' + completed,
      ].filter(Boolean)}>
        {!!extras.length && <button className="soft" onClick={() => setListing(true)}>
          <FolderOpen size={17} /><span>Tài liệu ({extras.length})</span></button>}
        <Filter label="Trạng thái" value={filter} change={(x) => setFilter(Number(x))} options={statuses.map((x, i) => [i, x])} />
      </Head>
      {!visible.length ? <Empty>Chưa có bài học ở trạng thái này.</Empty> : (
        <ol className="tiles lessons" aria-label="Danh sách bài học">
          {visible.map((a) => {
            const done = a.status === 3
            const locked = !!a.locked && !done
            const deck = decks[a.lesson]
            return (
              <li key={a.id}>
                <button className={'tile s' + a.status} disabled={locked}
                  onClick={() => (a.recent?.finished ? review(a.recent.id) : start(a.id))}>
                  <Art of={deck.art} />
                  <span className="tile-text">
                    <small><span>Lesson </span>{a.lesson}</small>
                    <strong lang="en">{a.title.split(' · ')[0]}</strong>
                    <span>{deck.title}</span>
                  </span>
                  <small className="tile-state">
                    {locked ? <><LockKeyhole size={14} />{a.locked}</> : done ? <><CircleCheck size={15} />Hoàn thành</> :
                      a.status === 2 ? <><Play size={12} fill="currentColor" />Đang học</> :
                      a.deadline ? 'Hạn ' + date(a.deadline) : <><span>{deck.slides.length} slide</span><span>{a.exercises} bài tập</span></>}
                  </small>
                </button>
              </li>
            )
          })}
        </ol>
      )}
      {listing && (
        <Modal title="Tài liệu bổ sung" close={() => setListing(false)}>
          <div className="stack">{extras.map((a) => (
            <button key={a.id} className="soft" disabled={!!closed(a, state.now)} onClick={() => {
              setListing(false)
              setView(a)
            }}>{a.title}{closed(a, state.now) && ' · ' + closed(a, state.now)}</button>
          ))}</div>
        </Modal>
      )}
      {view && <Modal wide title={view.title} close={() => setView(null)}><Supplement item={view} /></Modal>}
    </>
  )
}
export function Supplement({ item }) {
  return (
    <>
      {item.content && <p className="prose">{item.content}</p>}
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
