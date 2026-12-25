import React from 'react'
import { Check, CircleCheck, Headphones, LockKeyhole, Search } from 'lucide-react'
import { practices, practiceId } from '../data/practice'
import { boosters, topics } from '../data/booster'
import { levels } from '../data/levels'
import { closed, date, icons, Empty, Modal, score } from './common'
import { Head, Filter } from './Shell'
import { Art } from './art'
import { useFit, useMedia } from './flow'

const simplify = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')
const book = 'Cambridge University Press & Cambridge Assessment, 2020'
const credits = {
  KET: <a className="credit" href="https://www.cambridge.org/a2keybooster" target="_blank" rel="noreferrer">{book} · Nguồn audio</a>,
  PET: <p className="credit">Bài tự soạn, giọng đọc tổng hợp. Chủ đề, dạng bài và số trang theo <a target="_blank" rel="noreferrer"
    href="https://www.cambridge.org/b1preliminarybooster">Exam Booster for B1 Preliminary</a>, {book}, để học kèm sách.</p>,
}

function Unit({ unit, state, start, review, skill }) {
  const { id, page, skill: type, num, name, track } = unit
  const item = state.activities.find(a => a.id === id)
  if (!item) return null
  const Skill = icons[type]
  return (
    <div className="unit">
      <strong>{item.title === unit.title ? name : item.title}</strong>
      <small><Skill size={14} />{type} {num} · trang {page}–{page + 1}
        {track && <> · {type !== 'Listening' && <Headphones size={14} />}Track {track}</>}</small>
      <div>
        {[practiceId(-id), id].map(key => {
          const task = state.activities.find(a => a.id === key)
          if (!task) return null
          const recent = state.attempts.find(a => a.activity === key)
          const done = recent?.finished
          const locked = !done && closed(task, state.now)
          const drill = practices[key]
          return (
            <button key={key} className={drill ? '' : 'exam-task'} disabled={!!locked} title={task.title}
              onClick={() => done ? review(recent.id) : start(key, !drill && skill === 'Listening')}>
              <b>{drill ? 'Practice' : 'Exam task'}</b>
              <small className={done ? 'done' : ''}>
                {locked ? <><LockKeyhole size={13} />{locked}</> :
                  done ? <><CircleCheck size={14} />{recent.total ? score(recent) : 'Xem lại'}</> :
                  recent ? 'Tiếp tục' : drill ? drill.parts.length + ' phần' :
                  track && type === 'Reading' ? 'Đọc và nghe' : 'Luyện thi'}
                {task.deadline && ' · Hạn ' + date(task.deadline)}
              </small>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Booster({ state, level, start, review, filters, setFilters }) {
  const { query, skill, topic: chosen, open } = filters
  const narrow = useMedia('(max-width: 900px), (max-height: 480px)')
  const finished = kind => new Set(state.attempts.filter(a => a.kind === kind && a.finished).map(a => a.activity))
  const completed = finished('booster'), practised = finished('practice')
  const units = Object.values(boosters).filter(unit => unit.level === level)
  const visible = topics.filter(topic => topic.level === level).map((topic, index) => {
    const all = topic.pages.map(page => units.find(unit => unit.page === page))
    const items = all.filter(unit => {
      const match = skill === 'all' || unit.skill === skill || (skill === 'Listening' && unit.track)
      return match && simplify([topic.title, topic.vi, unit.name, unit.track && 'Track ' + unit.track].join(' '))
        .includes(simplify(query.trim()))
    })
    const steps = all.flatMap(u => [practised.has(practiceId(-u.id)), completed.has(u.id)])
    return { ...topic, index, items, steps }
  }).filter(t => t.items.length)
  const topic = visible.find(t => t.index === chosen) || visible[0]
  const panel = useFit([topic?.index, skill, query, narrow, open], 11, 15)
  const detail = topic && <>
    <div className="topic-head">
      <Art of={topic.art} />
      <div><h2 lang="en">{topic.title}</h2><p>{topic.vi}</p></div>
    </div>
    <ul className="topic-words">{topic.words.map(([word, meaning]) => <li key={word}><b lang="en">{word}</b> {meaning}</li>)}</ul>
    {topic.items.map(unit => <Unit key={unit.id} {...{ unit, state, start, review, skill }} />)}
  </>
  return (
    <>
      <Head title="Exam Booster" meta={[levels[level].exam, new Set(units.map(u => u.topic)).size + ' chủ đề', units.length + ' bài học',
        units.filter(u => u.track).length + ' bản nghe',
        'Practice ' + practised.size + '/' + units.length, 'Exam task ' + completed.size + '/' + units.length]}>
        <label className="search"><Search size={17} /><input type="search" value={query} aria-label="Tìm chủ đề hoặc bài học"
          placeholder="Tìm bài học…" onChange={e => setFilters({ ...filters, query: e.target.value })} /></label>
        <Filter label="Kỹ năng" value={skill} change={x => setFilters({ ...filters, skill: x })}
          options={[['all', 'Mọi kỹ năng'], ...['Reading', 'Listening', 'Writing', 'Speaking'].map(x => [x, x])]} />
      </Head>
      {!topic ? <Empty>Không tìm thấy bài phù hợp. <button className="link"
        onClick={() => setFilters({ ...filters, skill: 'all', query: '' })}>Xóa bộ lọc</button></Empty> : (
        <div className="booster">
          <div className={'tiles topics' + (level === 'PET' ? ' many' : '')}>
            {visible.map(({ art, title, vi, index, steps }) => {
              const done = steps.filter(Boolean).length
              return (
                <button key={title} className="tile" aria-pressed={!narrow && index === topic.index}
                  onClick={() => setFilters({ ...filters, topic: index, open: true })}>
                  <Art of={art} />
                  <span className="tile-text"><strong lang="en">{title}</strong><span>{vi}</span></span>
                  <span className="dots" title={'Đã xong ' + done + '/' + steps.length + ' phần'}>
                    {done === steps.length ? <Check size={15} /> : steps.map((x, i) => <i key={i} className={x ? 'on' : ''} />)}
                  </span>
                </button>
              )
            })}
          </div>
          {!narrow && <aside className="panel topic" ref={panel}>{detail}{credits[level]}</aside>}
          {narrow && open && <Modal title={'Chủ đề ' + (topic.index + 1)} close={() => setFilters({ ...filters, open: false })}>
            <div className="topic" ref={panel}>{detail}{level === 'PET' && credits.PET}</div></Modal>}
        </div>
      )}
    </>
  )
}
