import React, { useState } from 'react'
import { ArrowRight, Bookmark, Check, LockKeyhole, Timer } from 'lucide-react'
import { levelOf, testName } from '../data/levels'
import { pages, date, score, skills, icons, Empty, Modal, doneSkills, closed } from './common'
import { examSkills } from './learning'
import { Head, Filter } from './Shell'
import { Art } from './art'

const statuses = ['Tất cả', 'Chưa làm', 'Đang làm', 'Hoàn thành']
const headings = {
  KET: ['A2 Key for Schools', 'Collins English for Exams', '8 đề thi', '4 kỹ năng', 'Không giới hạn thời gian'],
  PET: ['B1 Preliminary', 'Ghép từ các bài Exam task', '3 đề thi', '4 kỹ năng', 'Không giới hạn thời gian'],
}
const sizes = {
  KET: { all: '4 kỹ năng', Reading: '30 câu', Writing: '2 bài viết', Listening: '25 câu', Speaking: '2 phần' },
  PET: { all: '4 kỹ năng', Reading: '32 câu', Writing: '2 bài viết', Listening: '25 câu', Speaking: '4 phần' },
}

export default function Collins({ state, level, choose, save, review }) {
  const [filter, setFilter] = useState(0)
  const [saved, setSaved] = useState(false)
  const tests = state.activities
    .filter((a) => a.kind === 'test')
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
  const [title, ...meta] = headings[level]
  const list = tests.filter((t) => (!saved || t.saved) && (!filter || t.status === filter))
  return (
    <>
      <Head title={title} meta={meta}>
        <button className={'soft' + (saved ? ' on' : '')} aria-pressed={saved} onClick={() => setSaved(!saved)}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /><span>Đã lưu</span></button>
        <Filter label="Trạng thái" value={filter} change={(x) => setFilter(Number(x))} options={statuses.map((x, i) => [i, x])} />
      </Head>
      {!list.length ? (
        <Empty>{saved ? 'Chưa có đề đã lưu phù hợp. Dùng biểu tượng đánh dấu trên mỗi đề để lưu.' : 'Chưa có đề ở trạng thái này.'}</Empty>
      ) : (
        <div className={'tiles tests' + (level === 'PET' ? ' few' : '')}>
          {list.map((t) => {
            const locked = closed(t, state.now)
            const last = t.history.find((a) => a.finished)
            return (
              <article className={'tile test color' + t.test} key={t.id}>
                <button className="cover" disabled={!!locked && !last} aria-label={t.title}
                  onClick={() => (locked ? review(last.id) : choose(t))} />
                {t.test > 8 ? <Art of={['🧭', '🚀', '🏆'][t.test - 9]} /> : <i className="object" style={{
                  backgroundPosition: (((t.test - 1) % 4) * 100) / 3 + '% ' + (t.test > 4 ? 100 : 0) + '%',
                }} />}
                <strong>{t.title}</strong>
                <span className="test-skills">
                  {examSkills.map((skill) => {
                    const Icon = icons[skill]
                    return <span key={skill} className={t.done.has(skill) ? 'done' : ''}
                      title={skill + (t.done.has(skill) ? ' · Đã nộp' : '')}>
                      {t.done.has(skill) ? <Check size={14} /> : <Icon size={14} />}<small>{skill}</small>
                      {level === 'PET' && <em>{sizes.PET[skill]}</em>}</span>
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
    </>
  )
}

export function Choose({ test, close, start, review }) {
  const hw = test.kind === 'homework'
  const [skill, setSkill] = useState(
    hw ? test.skill : test.history.find((a) => !a.finished)?.skill || 'all',
  )
  const history = test.history.filter((a) => a.skill === skill)
  const current = history.find((a) => !a.finished)
  const previous = history.find((a) => a.finished)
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
          <p>Chọn cả đề hoặc luyện riêng từng kỹ năng.</p>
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
                      : sizes[levelOf(test)][id]}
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
