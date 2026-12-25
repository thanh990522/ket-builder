import React, { useState } from 'react'
import { ChevronRight, Info } from 'lucide-react'
import { pages, date, score, skills, Empty } from './common'
import { Head, Filter } from './Shell'
import { Paged, useMedia } from './flow'
import { Art } from './art'
import { LearningSummary, Overall, metricNote } from './Learner'

const kinds = {
  all: 'Tất cả',
  lesson: 'Ngữ pháp',
  practice: 'Booster · Practice',
  booster: 'Booster · Exam task',
  test: 'Luyện đề',
  homework: 'Homework',
}
const pictures = { lesson: '📗', practice: '✏️', booster: '🎯', test: '📚', homework: '🎒' }

export default function Progress({ attempts, review, stats, admin = false }) {
  const [type, setType] = useState('all')
  // An upright phone shows the numbers and the history in turn.
  const upright = useMedia('(max-width: 760px) and (min-height: 481px)')
  const [side, setSide] = useState('stats')
  const tab = (id, label) => <button aria-pressed={side === id} onClick={() => setSide(id)}>{label}</button>
  const visible = attempts.filter((a) => type === 'all' || a.kind === type)
  const filter = <Filter label="Loại bài" value={type} change={setType} options={Object.entries(kinds)} />
  return (
    <>
      {admin ? <Overall stats={stats} /> : <Head title="Tiến độ học tập" meta={[
        stats.overall.count + '/' + stats.overall.total + ' bài hoàn thành', stats.inProgress > 0 && stats.inProgress + ' đang học',
        pages && 'Lưu trên trình duyệt này'].filter(Boolean)}>{filter}</Head>}
      {upright && <div className="switch">{tab('stats', 'Kết quả')}{tab('history', 'Lịch sử · ' + visible.length + ' lượt')}</div>}
      <div className="progress-page">
        {(!upright || side === 'stats') && <div className="progress-side">
          <LearningSummary stats={stats} />
          <p className="note"><Info size={15} />{metricNote}</p>
        </div>}
        {(!upright || side === 'history') && <section className="history">
          {(!upright || admin) && <div className="between"><h2>Lịch sử làm bài</h2>
            {admin ? filter : <small>{visible.length} lượt</small>}</div>}
          {!visible.length ? <Empty><Art of="🌱" />Chưa có bài làm. Hãy bắt đầu với một bài học nhé!</Empty> : (
            <Paged watch={type + visible.length} col={24}>
              {visible.map((a) => (
                <div key={a.id} className="panel row">
                  <Art of={pictures[a.kind]} />
                  <div>
                    <strong>{a.title}{a.kind === 'test' || a.kind === 'homework' ? ' · ' + skills[a.skill] : ''}</strong>
                    <small>{kinds[a.kind]} · {date(a.finished || a.started)}{a.feedback && ' · Có nhận xét'}</small>
                  </div>
                  <b>{a.finished ? score(a) : a.answered + ' câu'}</b>
                  {(a.finished || !admin) && (
                    <button className="soft" aria-label={(a.finished ? 'Xem lại ' : 'Tiếp tục ') + a.title} onClick={() => review(a.id)}>
                      <span>{a.finished ? 'Xem lại' : 'Tiếp tục'}</span><ChevronRight size={16} /></button>
                  )}
                </div>
              ))}
            </Paged>
          )}
        </section>}
      </div>
    </>
  )
}
