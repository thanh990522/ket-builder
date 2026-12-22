import React, { useState } from 'react'
import { ChevronRight, PencilLine, UserRound, UserRoundPlus, UsersRound } from 'lucide-react'
import { pages, Modal } from './common'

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
          <small>{adding ? 'Hồ sơ mới bắt đầu từ 0 bài.' : 'Đổi tên sẽ giữ nguyên lịch sử học tập.'} Mỗi người có tiến độ riêng trên trình duyệt này. Ai dùng chung trình duyệt cũng có thể mở các hồ sơ.</small>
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
      <div>
        <strong>{overall.count}/{overall.total} bài hoàn thành</strong>
        {inProgress > 0 && <small> · {inProgress} đang học</small>}
        <b>{percentage(overall)}</b>
      </div>
      <Meter stat={overall} label="Tiến độ bài học" />
    </div>
  )
}

export function LearnerBar({ user, stats, change, manage, details }) {
  const name = displayName(user)
  return (
    <section className="panel learner-bar" aria-label="Hồ sơ và tiến độ">
      {name ? (
        <div className="learner-welcome">
          <strong title={name}>Chào, {name}!</strong>
          <button onClick={manage} className="link">
            {pages ? <><UsersRound size={16} />Đổi người học</> : <><PencilLine size={16} />Đổi tên</>}
          </button>
        </div>
      ) : <NameForm change={change} />}
      {details ? (
        <button className="learner-details" onClick={details} title="Xem tiến độ học tập">
          <Overall stats={stats} /><ChevronRight size={18} />
        </button>
      ) : <Overall stats={stats} />}
    </section>
  )
}

function Metric({ label, stat }) {
  return (
    <div className="learner-metric">
      <span>{label}</span>
      <strong>{stat.total ? stat.count + '/' + stat.total : 'Chưa có'}</strong>
      <b>{percentage(stat)}</b>
      <Meter stat={stat} label={label} />
    </div>
  )
}

export function LearningSummary({ stats }) {
  return (
    <>
      <div className="learner-summary">
        <div className="panel">
          <h3>Bài học</h3>
          <Metric label="Ngữ pháp" stat={stats.grammar} />
          <Metric label="Exam Booster" stat={stats.booster} />
          <Metric label="Booster · Practice" stat={stats.practice} />
          <Metric label="Booster · Exam task" stat={stats.exam} />
          <small>Nộp bài để hoàn thành bài Ngữ pháp. Mỗi bài Booster cần nộp cả Practice và Exam task. Làm lại chỉ tính một lần.</small>
        </div>
        <div className="panel">
          <h3>Luyện tập và kết quả</h3>
          <Metric label="Thẻ từ đã nhớ" stat={stats.words} />
          <Metric label="Đề Collins" stat={stats.tests} />
          <Metric label="Homework đã nộp" stat={stats.homework} />
          <Metric label="Tỉ lệ trả lời đúng" stat={stats.accuracy} />
          <small>Mỗi đề Collins cần đủ 4 kỹ năng. Tỉ lệ đúng tính trên các câu tự chấm của tất cả lượt nộp, kể cả khi làm lại.</small>
        </div>
      </div>
      {pages && <small>Tiến độ chỉ lưu trên trình duyệt này. Chọn “Xem lại” để tải kết quả từng bài kèm tên người học.</small>}
    </>
  )
}
