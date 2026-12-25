import React, { useState } from 'react'
import { ChevronRight, PencilLine, UserRound, UserRoundPlus, UsersRound } from 'lucide-react'
import { pages, Modal } from './common'
import { Art } from './art'

export function displayName(user) {
  return user.role === 'guest' && user.name === 'Học sinh ' + user.id ? '' : user.name
}

function NameForm({ initial = '', adding = false, change }) {
  const [name, setName] = useState(initial)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function save(e) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      await change({ action: adding ? 'add' : 'rename', name })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form className="learner-form" onSubmit={save}>
      <input value={name} onChange={e => { setName(e.target.value); setError('') }}
        required maxLength={60} autoComplete="off" aria-label="Tên người học"
        placeholder="Nhập tên của bạn" />
      <button className="primary" disabled={busy}>{adding ? 'Tạo hồ sơ' : 'Lưu tên'}</button>
      {error && <small role="alert" className="error">{error}</small>}
    </form>
  )
}

export function LearnerDialog({ state, close, change }) {
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState('')
  const name = displayName(state.user)
  const others = state.learners?.filter(p => p.id !== state.user.id) || []
  return (
    <Modal title="Hồ sơ học tập" close={close}>
      <div className="stack learner-dialog">
        <strong>{adding ? 'Tên người học mới' : name ? 'Đổi tên của bạn' : 'Tên của bạn'}</strong>
        <NameForm key={String(adding)} initial={adding ? '' : name} adding={adding} change={change} />
        {pages ? <>
          <small>{adding ? 'Hồ sơ mới bắt đầu từ 0 bài.' : 'Đổi tên sẽ giữ nguyên lịch sử học tập.'} Bài làm và bản ghi chỉ lưu trong trình duyệt này, ai dùng chung cũng có thể mở. Xóa dữ liệu trang web sẽ xóa tiến độ.</small>
          <button className="soft" onClick={() => setAdding(!adding)}>
            {adding ? <><PencilLine size={17} />Quay lại hồ sơ hiện tại</> :
              <><UserRoundPlus size={18} />Thêm người học</>}
          </button>
          {others.length > 0 && <div className="learner-list">
            <strong>Chuyển người học</strong>
            {others.map(person => (
              <button key={person.id} onClick={() => change({ action: 'switch', id: person.id })
                .catch(err => setError(err.message))}>
                <UserRound size={17} /><span>{person.name || 'Chưa đặt tên'}</span><ChevronRight size={17} />
              </button>
            ))}
          </div>}
          {error && <small className="error" role="alert">{error}</small>}
        </> : <small>Tên này hiển thị trong danh sách học sinh của giáo viên.
          {state.user.role === 'guest' && ' Tạo tài khoản để tiếp tục học trên thiết bị khác.'}</small>}
      </div>
    </Modal>
  )
}

const percentage = stat => stat.total ? stat.percent.toLocaleString('vi-VN') + '%' : '—'

function Meter({ stat, label }) {
  return <progress className="learner-meter" aria-label={label} value={stat.count} max={stat.total || 1} />
}

export function Overall({ stats: { overall, inProgress } }) {
  return (
    <div className="learner-overall">
      <span><strong>{overall.count}/{overall.total} bài</strong>{inProgress > 0 && <small> · {inProgress} đang học</small>}
        <b>{percentage(overall)}</b></span>
      <Meter stat={overall} label="Tiến độ bài học" />
    </div>
  )
}

export function LearnerCard({ user, stats, change, manage, details }) {
  const name = displayName(user)
  return (
    <section className="learner-card" aria-label="Hồ sơ và tiến độ">
      {name ? (
        <div className="learner-welcome">
          <strong title={name}>Chào, {name}!</strong>
          <button onClick={manage} className="icon" title={pages ? 'Đổi người học' : 'Đổi tên'}
            aria-label={pages ? 'Đổi người học' : 'Đổi tên'}>{pages ? <UsersRound size={17} /> : <PencilLine size={17} />}</button>
        </div>
      ) : <NameForm change={change} />}
      <button className="learner-details" onClick={details} title="Xem tiến độ học tập"><Overall stats={stats} /></button>
    </section>
  )
}

const metrics = [
  ['grammar', 'Ngữ pháp', '📗'],
  ['booster', 'Exam Booster', '🎯'],
  ['practice', 'Booster · Practice', '✏️'],
  ['exam', 'Booster · Exam task', '📝'],
  ['words', 'Thẻ từ đã nhớ', '🃏'],
  ['tests', 'Đề Collins', '📚'],
  ['homework', 'Homework đã nộp', '🎒'],
  ['accuracy', 'Trả lời đúng', '✅'],
]
export const metricNote = 'Một bài Booster hoàn thành khi nộp cả Practice và Exam task. Một đề Collins cần đủ 4 kỹ năng. ' +
  'Tỉ lệ đúng tính trên câu tự chấm của mọi lượt nộp.'

export function LearningSummary({ stats }) {
  return (
    <div className="metrics">
      {metrics.map(([id, label, picture]) => (
        <div className="metric" key={id}>
          <Art of={picture} />
          <span>{label}</span>
          <strong>{stats[id].total ? stats[id].count + '/' + stats[id].total : 'Chưa có'}</strong>
          <b>{percentage(stats[id])}</b>
          <Meter stat={stats[id]} label={label} />
        </div>
      ))}
    </div>
  )
}
