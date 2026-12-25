import React, { useState } from 'react'
import { Link2, Plus } from 'lucide-react'
import { testName } from '../data/levels'
import { pages, date, score, skills, closed } from './common'
import { Head } from './Shell'
import { Paged } from './flow'
import { Art } from './art'
import ShareHomework from './ShareHomework'

export default function Homework({ state, choose, account, review, refresh }) {
  const [share, setShare] = useState(null)
  const tasks = state.activities.filter((a) => a.kind === 'homework').reverse()
  if (pages && state.linked) tasks.sort((a, b) => Number(b.id === state.linked) - Number(a.id === state.linked))
  return (
    <>
      <Head title="Homework" meta={[tasks.length ? tasks.length + ' bài' : 'Bài tập có tính giờ']}>
        {pages && <button className="primary" onClick={() => setShare({})}><Plus size={16} /><span>Tạo bài</span></button>}
      </Head>
      {pages && share && (
        <ShareHomework existing={share.id ? share : null} tasks={state.activities}
          refresh={refresh} close={() => setShare(null)} />
      )}
      {state.user.role === 'guest' && (
        <div className="panel row">
          <span>Đăng nhập để nhận và nộp bài tập theo tên của bạn.</span>
          <button className="primary" onClick={() => account('login')}>Đăng nhập</button>
        </div>
      )}
      {!tasks.length ? (
        <div className="empty panel">
          <Art of="🎒" />
          <h2>{pages ? 'Chưa có Homework' : 'Giáo viên chưa giao bài tập'}</h2>
          {pages && <>
            <p>Mở liên kết giáo viên gửi, hoặc tạo một đề bấm giờ để tự luyện và gửi cho lớp.</p>
            <ol className="how">
              <li><Art of="🔗" />Tạo bài và gửi liên kết</li>
              <li><Art of="⏱️" />Học sinh làm bài bấm giờ</li>
              <li><Art of="📨" />Tải kết quả CSV gửi giáo viên</li>
            </ol>
          </>}
        </div>
      ) : (
        <Paged watch={String(tasks.length)}>
          {tasks.map((a) => {
            const attempt = state.attempts.find((x) => x.activity === a.id)
            const reason = closed(a, state.now)
            return (
              <div className="panel row" key={a.id}>
                <Art of="⏱️" />
                <div>
                  <strong>{a.title}</strong>
                  <small>{testName(a.test)} · {skills[a.skill]} · {a.minutes} phút{a.deadline && ' · Hạn ' + date(a.deadline)}</small>
                </div>
                {pages && <button className="icon" aria-label={'Lấy liên kết ' + a.title} title="Lấy liên kết"
                  onClick={() => setShare(a)}><Link2 size={18} /></button>}
                {attempt?.finished ? (
                  <button className="soft" onClick={() => review(attempt.id)}>{score(attempt)}</button>
                ) : (
                  <button className="primary" disabled={!!reason || state.user.role === 'admin'}
                    onClick={() => state.user.role === 'guest' ? account('login')
                      : choose({ ...a, history: attempt ? [attempt] : [] })}>
                    {reason || (attempt ? 'Tiếp tục' : 'Làm bài')}
                  </button>
                )}
              </div>
            )
          })}
        </Paged>
      )}
    </>
  )
}
