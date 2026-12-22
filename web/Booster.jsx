import React, { useState } from 'react'
import {
  BookOpen, BookA, Headphones, Search, NotebookPen, Layers3, ChevronRight, LockKeyhole, CircleCheck,
  Sun, Building2, BellRing, Leaf, GraduationCap, Plane, MessagesSquare, Smile, Guitar, Trophy,
  Clapperboard, Bus, HeartPulse, Users, Utensils, Shirt, CloudSun, ShoppingBag, CalendarDays,
  Laptop, House, Lightbulb, RotateCw, X, Check,
} from 'lucide-react'
import tips from '../data/booster/tips.json'
import corrections from '../data/booster/corrections.json'
import { practices, practiceId } from '../data/practice'
import { boosters, topics } from '../data/booster'
import { closed, date, icons, Empty, score } from './common'
import './booster.css'

const symbols = [
  Sun, Building2, BellRing, Leaf, GraduationCap, Plane, MessagesSquare, Smile, Guitar, Trophy,
  Clapperboard, Bus, HeartPulse, Users, Utensils, Shirt, CloudSun, ShoppingBag, CalendarDays, Laptop, House,
]
const simplify = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')
const source = 'https://www.cambridge.org/a2keybooster'

export function CourseTabs({ course, change }) {
  return (
    <div className="tabs courses" aria-label="Chọn giáo trình">
      {[['grammar', 'Ngữ pháp', BookOpen], ['booster', 'Exam Booster · Theo chủ đề', Layers3], ['vocabulary', 'Vocabulary', BookA]].map(([id, title, Icon]) =>
        <button key={id} onClick={() => change(id)} className={course === id ? 'active' : ''}
          aria-label={title} aria-pressed={course === id}><Icon size={17} /><span className={id === 'booster' ? 'course-long' : ''}>{title}</span>
          {id === 'booster' && <span className="course-short" aria-hidden="true">Exam Booster</span>}</button>)}
    </div>
  )
}

export default function Booster({ state, start, review, filters, setFilters }) {
  const { query, skill, topicIndex = 'all' } = filters
  const completed = new Set(state.attempts.filter(a => a.kind === 'booster' && a.finished).map(a => a.activity))
  const practised = new Set(state.attempts.filter(a => a.kind === 'practice' && a.finished).map(a => a.activity))
  const visible = topics.map((topic, index) => {
    const items = topic.pages.map(p => boosters[-p]).filter(unit => {
      const match = skill === 'all' || unit.skill === skill || (skill === 'Listening' && unit.track)
      return match && simplify([topic.title, topic.vi, unit.name, unit.track && 'Track ' + unit.track].join(' '))
        .includes(simplify(query.trim()))
    })
    return { ...topic, index, items }
  }).filter(t => t.items.length && (topicIndex === 'all' || String(t.index) === topicIndex))
  const count = Object.keys(boosters).length
  return (
    <div className="booster">
      <div className="hero">
        <div className="hero-art" />
        <div className="intro">
          <div className="series"><Layers3 size={17} /> Luyện tập theo chủ đề</div>
          <h1>A2 Key Exam Booster</h1>
          <div className="meta">
            <span><BookOpen />{topics.length} chủ đề</span><i />
            <span><NotebookPen />{count} bài học</span><i />
            <span><Headphones />17 bản nghe</span>
          </div>
        </div>
      </div>
      <div className="between boost-toolbar">
        <div className="tabs">
          {['all', 'Reading', 'Listening', 'Writing', 'Speaking'].map(id =>
            <button key={id} aria-pressed={skill === id} className={skill === id ? 'active' : ''}
              onClick={() => setFilters({ ...filters, skill: id })}>{id === 'all' ? 'Tất cả' : id}</button>)}
        </div>
        <div className="boost-find">
          <select aria-label="Lọc chủ đề" value={topicIndex}
            onChange={e => setFilters({ topicIndex: e.target.value, skill: 'all', query: '' })}>
            <option value="all">Mọi chủ đề</option>
            {topics.map((t, index) => <option key={t.title} value={index}>{t.title} · {t.vi}</option>)}
          </select>
          <label className="boost-search">
            <Search size={18} />
            <input type="search" value={query} aria-label="Tìm chủ đề hoặc bài học"
              placeholder="Tìm bài học…" onChange={e => setFilters({ ...filters, query: e.target.value })} />
          </label>
        </div>
      </div>
      <div className="between boost-count">
        <h2>{visible.length} chủ đề</h2>
        <span><CircleCheck size={16} /> Practice {practised.size}/{count} · Exam task {completed.size}/{count}</span>
      </div>
      {!visible.length && <Empty>Không tìm thấy bài phù hợp. <button className="link"
        onClick={() => setFilters({ skill: 'all', query: '' })}>Xóa bộ lọc</button></Empty>}
      <div className="boost-list">
        {visible.map(({ title, vi, index, items }) => {
          const Icon = symbols[index]
          return (
            <section className="panel boost-topic" key={title}>
              <div className="boost-title">
                <span><Icon size={22} /></span>
                <div><h3 lang="en">{title}</h3><small>{vi}</small></div>
                <small className="boost-number">Chủ đề {String(index + 1).padStart(2, '0')}</small>
              </div>
              {items.map(({ id, page, skill: type, num, name, track }) => {
                const item = state.activities.find(a => a.id === id)
                if (!item) return null
                const Skill = icons[type]
                return (
                  <div className="boost-sheet" data-sheet={page} key={page}>
                    <div className="boost-info">
                      <strong>{item.title === boosters[id].title ? name : item.title}</strong>
                      <small>
                        <Skill size={14} />{type} {num} · tr. {page}–{page + 1}
                        {track && <> · {type !== 'Listening' && <Headphones size={14} />} Track {track}</>}
                      </small>
                    </div>
                    <div className="boost-starts">
                      {[practiceId(page), id].map(key => {
                        const task = state.activities.find(a => a.id === key)
                        if (!task) return null
                        const recent = state.attempts.find(a => a.activity === key)
                        const done = recent?.finished
                        const locked = !done && closed(task, state.now)
                        const drill = practices[key]
                        return (
                          <button key={key} data-practice={drill ? page : undefined} data-page={drill ? undefined : page}
                            className={drill ? 'boost-drill' : 'boost-row'} disabled={!!locked} title={task.title}
                            onClick={() => done ? review(recent.id) : start(key, !drill && skill === 'Listening')}>
                            <span>
                              {drill ? 'Practice' : 'Exam task'}
                              {locked ? <small><LockKeyhole size={13} />{locked}</small> :
                                done ? <small className="boost-done"><CircleCheck size={14} />{recent.total ? score(recent) : 'Xem lại'}</small> :
                                recent ? <small>Tiếp tục</small> : drill ? <small>{drill.parts.length} phần</small> :
                                <small>{track && type === 'Reading' ? 'Đọc và nghe' : 'Luyện thi'}</small>}
                              {task.deadline && <small>Hạn {date(task.deadline)}</small>}
                            </span>
                            <ChevronRight size={15} />
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </section>
          )
        })}
      </div>
      <p className="boost-credit">A2 Key and A2 Key for Schools Exam Booster · 2020 · Cambridge University Press &amp; Cambridge Assessment · <a href={source} target="_blank" rel="noreferrer">Nguồn audio Cambridge</a></p>
    </div>
  )
}

function VocabCard({ word, meaning }) {
  const [show, flip] = useState(false)
  return <button aria-pressed={show} onClick={() => flip(!show)} lang={show ? 'vi' : 'en'}>
    {show ? meaning : word}<RotateCw size={14} />
  </button>
}

function QuickCheck({ prompt, choices, tip }) {
  const [answer, select] = useState(null)
  return (
    <>
      <p lang="en">{prompt}</p>
      <div className="actions">
        {choices.map(option => {
          const right = option.startsWith('*')
          const active = answer === option
          return <button key={option} className={'soft ' + (active ? right ? 'hit' : 'miss' : '')}
            aria-pressed={active} onClick={() => select(option)}>
            {option.replace('*', '')}{active && (right ? <Check size={16} /> : <X size={16} />)}
          </button>
        })}
      </div>
      {answer && <p role="status">{answer.startsWith('*') ? 'Chính xác! ' : 'Thử lại nhé. '}{tip}</p>}
    </>
  )
}

export function Warmup({ unit }) {
  const [prompt, first, second, tip] = corrections[unit.group]
  return (
    <details className="panel boost-warmup">
      <summary><Lightbulb size={19} /> Khởi động · {unit.name}<ChevronRight size={17} /></summary>
      <div className="boost-exercise">
        <div>
          <strong>{unit.topic.title}</strong>
          <p>Chạm vào thẻ để xem nghĩa.</p>
          <div className="boost-words">
            {unit.topic.words.map(([word, meaning]) => <VocabCard key={word} {...{ word, meaning }} />)}
          </div>
        </div>
        <div>
          <strong>Thử sức · Không tính điểm</strong>
          <QuickCheck {...unit.warmup} />
        </div>
        <div>
          <strong>Get it right! · Chọn cách viết đúng</strong>
          <QuickCheck prompt={prompt} choices={[first, second]} tip={tip} />
        </div>
        <div>
          <strong>Exam tips · {unit.skill} {unit.num}</strong>
          <ul lang="en">{tips[unit.group].map(tip => <li key={tip}>{tip}</li>)}</ul>
        </div>
      </div>
    </details>
  )
}
