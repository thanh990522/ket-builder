import React, { useState } from 'react'
import { ArrowRight, Bookmark, Check, FolderInput, LockKeyhole, Timer } from 'lucide-react'
import { testName } from '../data/levels'
import { missingPack } from '../data/pack'
import { pages, date, score, skills, icons, Empty, Modal, doneSkills, closed } from './common'
import { examSkills } from './learning'
import { Head, Filter } from './Shell'
import { Art } from './art'
import Packs from './Packs'

const statuses = ['Tất cả', 'Chưa làm', 'Đang làm', 'Hoàn thành']
const headings = {
  KET: ['A2 Key for Schools', 'Collins English for Exams'],
  PET: ['B1 Preliminary', 'Collins English for Exams'],
  Extra: ['B1 Preliminary', 'Cambridge Exams Extra', 'Cấu trúc trước 2020'],
  Booster: ['B1 Preliminary', 'Ghép từ các bài Exam task'],
}
const sizes = {
  KET: { all: '4 kỹ năng', Reading: '30 câu', Writing: '2 bài viết', Listening: '25 câu', Speaking: '2 phần' },
  PET: { all: '4 kỹ năng', Reading: '32 câu', Writing: '2 bài viết', Listening: '25 câu', Speaking: '4 phần' },
  Extra: { all: '4 kỹ năng', Reading: '35 câu', Writing: '5 câu, 2 bài', Listening: '25 câu', Speaking: '3 phần' },
}
sizes.Booster = sizes.PET
const sourceOf = ({ test }) => (test < 9 ? 'KET' : test < 12 ? 'Booster' : test < 20 ? 'PET' : 'Extra')
// Few tests get large tiles, each with a picture of its own.
const covers = { Booster: ['🧭', '🚀', '🏆'], Extra: ['🎯', '🧩', '🎓', '🏅'] }
// The tab that was open before a test.
let opened

export default function Collins({ state, level, choose, save, review, refresh }) {
  const [filter, setFilter] = useState(0)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)
  // Show the available books for this level, including tests previously saved in this browser.
  const all = state.activities.filter((a) => a.kind === 'test')
  const [source, setSource] = useState(opened)
  const open = (id) => setSource(opened = id)
  const sources = ['KET', 'PET', 'Extra', 'Booster'].filter((id) => all.some((a) => sourceOf(a) === id))
  const shown = sources.includes(source) ? source : sources[0] || level
  const cover = covers[shown]
  const tests = all.filter((a) => sourceOf(a) === shown)
    .map((a) => {
      const history = state.attempts.filter((x) => x.activity === a.id)
      const done = doneSkills(history)
      return {
        ...a,
        history,
        done,
        status: done.size === 4 ? 3 : history.length ? 2 : 1,
        saved: state.saved.includes(a.id),
      }
    })
  // The tabs leave less room for the line below the title.
  const [title, ...meta] = [...headings[shown], tests.length + ' đề thi', ...(sources.length > 1 ? [] : ['4 kỹ năng', 'Không giới hạn thời gian'])]
  const list = tests.filter((t) => (!saved || t.saved) && (!filter || t.status === filter))
  return (
    <>
      <Head title={title} meta={meta}>
        {sources.length > 1 && <div className="switch">
          {sources.map((id) => <button key={id} aria-pressed={id === shown} onClick={() => open(id)}>
            {{ PET: 'Đề Collins', Extra: 'Đề Extra', Booster: 'Đề Booster' }[id]}</button>)}
        </div>}
        {level === 'PET' && state.user.role === 'admin' && (
          <button className="soft" aria-label="Nạp gói đề" onClick={() => setLoading(true)}>
            <FolderInput size={17} /><span>Nạp gói đề</span></button>
        )}
        <button className={'soft' + (saved ? ' on' : '')} aria-label="Đã lưu" aria-pressed={saved} onClick={() => setSaved(!saved)}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /><span>Đã lưu</span></button>
        <Filter label="Trạng thái" value={filter} change={(x) => setFilter(Number(x))} options={statuses.map((x, i) => [i, x])} />
      </Head>
      {!list.length ? (
        <Empty>{saved ? 'Chưa có đề đã lưu phù hợp. Dùng biểu tượng đánh dấu trên mỗi đề để lưu.' : 'Chưa có đề ở trạng thái này.'}</Empty>
      ) : (
        <div className={'tiles tests' + (cover ? ' few' : '') + (cover?.length > 3 ? ' four' : '')} style={{ '--tests': cover?.length }}>
          {list.map((t) => {
            const locked = closed(t, state.now)
            const last = t.history.find((a) => a.finished)
            return (
              <article className="tile test" key={t.id}>
                <button className="cover" disabled={!!locked && !last} aria-label={t.title}
                  onClick={() => (locked ? review(last.id) : choose(t))} />
                {cover ? <Art of={cover[(t.test - 9) % 11]} /> : <i className="object" style={{
                  backgroundPosition: (((t.test - (level === 'PET' ? 12 : 1)) % 4) * 100) / 3 + '% ' + (t.test % 11 > 4 ? 100 : 0) + '%',
                }} />}
                <strong>{t.title.replace('PET ', '')}</strong>
                <span className="test-skills">
                  {examSkills.map((skill) => {
                    const Icon = icons[skill]
                    return <span key={skill} className={t.done.has(skill) ? 'done' : ''}
                      title={skill + (t.done.has(skill) ? ' · Đã nộp' : '')}>
                      {t.done.has(skill) ? <Check size={14} /> : <Icon size={14} />}<small>{skill}</small>
                      {cover && <em>{sizes[shown][skill]}</em>}</span>
                  })}
                </span>
                {t.deadline && <small>Hạn nộp {date(t.deadline)}</small>}
                <span className="go">
                  {locked ? <><LockKeyhole size={14} />{last ? 'Xem kết quả' : locked}</>
                    : <>{['', 'Bắt đầu', 'Tiếp tục', 'Luyện lại'][t.status]}<ArrowRight size={16} /></>}
                </span>
                <button className={'icon save' + (t.saved ? ' selected' : '')} aria-pressed={t.saved}
                  aria-label={(t.saved ? 'Bỏ lưu ' : 'Lưu ') + t.title} onClick={() => save(t)}>
                  <Bookmark size={20} fill={t.saved ? 'currentColor' : 'none'} />
                </button>
              </article>
            )
          })}
        </div>
      )}
      {loading && <Packs {...{ refresh }} activities={all} added={(test) => open(sourceOf(test))} close={() => setLoading(false)} />}
    </>
  )
}

export function Choose({ test, close, start, review, activities }) {
  const hw = test.kind === 'homework'
  const [skill, setSkill] = useState(
    hw ? test.skill : test.history.find((a) => !a.finished)?.skill || 'all',
  )
  const history = test.history.filter((a) => a.skill === skill)
  const current = history.find((a) => !a.finished)
  const previous = history.find((a) => a.finished)
  // Do not start a timer for an unpublished test from an older link.
  if (pages && test.test > 11 && !activities.some((a) => a.kind === 'test' && a.test === test.test)) {
    return <Modal title={test.title} close={close}><p role="alert">{missingPack(test.test)}</p></Modal>
  }
  return (
    <Modal title={test.title} close={close}>
      {hw ? (
        <div className="stack">
          <p>
            {testName(test.test)} · {skills[skill]}
          </p>
          <p>
            <Timer size={18} /> {test.minutes} phút · Tự nộp khi hết giờ hoặc đến hạn.{' '}
            {pages ? 'Mỗi trình duyệt lưu một lượt làm bài.' : 'Mỗi học sinh làm một lần.'}{' '}
            Đồng hồ vẫn chạy khi rời trang.
          </p>
          {test.deadline && <p>Hạn nộp {date(test.deadline)} (giờ Việt Nam)</p>}
        </div>
      ) : (
        <>
          <p>Chọn cả đề hoặc luyện riêng từng kỹ năng. Không giới hạn thời gian.</p>
          <div className="skill-choices">
            {Object.entries(skills).map(([id, label]) => {
              const Icon = icons[id],
                last = test.history.find((a) => a.skill === id)
              return (
                <button aria-pressed={id === skill} key={id} onClick={() => setSkill(id)}>
                  <Icon size={20} />
                  <b>{label}</b>
                  <small>
                    {last
                      ? last.finished
                        ? score(last)
                        : 'Đang làm'
                      : sizes[sourceOf(test)][id]}
                  </small>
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
