import React, { useState } from 'react'
import { Link2, Copy, Check } from 'lucide-react'
import { testName } from '../data/levels'
import { Modal, api, skills, date } from './common'
import { homeworkURL } from './sharing'

export default function ShareHomework({ tasks, refresh, close, existing }) {
  const [task, setTask] = useState(existing)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  async function create(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const { title, test, skill, minutes, deadline } = Object.fromEntries(new FormData(event.target))
    try {
      const newTask = await api('homework', {
        title: title.trim() || (test > 8 ? '' : 'Practice ') + testName(test) + ' · ' + skills[skill],
        test: +test, skill, minutes: +minutes,
        deadline: deadline ? Date.parse(deadline + ':00+07:00') : null,
      })
      setTask(newTask)
      await refresh()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }
  const link = task && homeworkURL(task, location.href)
  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setError('')
    } catch {
      setError('Hãy chọn liên kết rồi sao chép thủ công.')
    }
  }
  return (
    <Modal title={task ? 'Chia sẻ Homework' : 'Tạo Homework'} close={close}>
      {task ? (
        <div className="stack">
          <strong>{task.title}</strong>
          <p>{testName(task.test)} · {skills[task.skill]} · {task.minutes} phút
            {task.deadline && ' · Hạn ' + date(task.deadline)}</p>
          <label>Liên kết bài tập
            <input readOnly value={link} onFocus={e => e.target.select()} />
          </label>
          <button className="primary" onClick={copy}>
            {copied ? <Check size={18}/> : <Copy size={18}/>}
            {copied ? 'Đã sao chép' : 'Sao chép liên kết'}
          </button>
          <small>Gửi liên kết cho học sinh. Sau khi nộp, học sinh tải tệp kết quả CSV và gửi lại cho bạn.</small>
        </div>
      ) : (
        <form className="stack" onSubmit={create}>
          <label>Tên bài (tùy chọn)
            <input name="title" maxLength={120} placeholder="Luyện nghe tuần 1" />
          </label>
          <label>Đề thi
            <select name="test">
              {tasks.filter(a => a.kind === 'test').map(a =>
                <option key={a.id} value={a.test}>{a.title}</option>
              )}
            </select>
          </label>
          <label>Kỹ năng
            <select name="skill">
              {Object.entries(skills).map(([key, label]) =>
                <option key={key} value={key}>{label}</option>
              )}
            </select>
          </label>
          <label>Thời gian làm bài (phút)
            <input type="number" required name="minutes" min="1" max="240" defaultValue={60} />
          </label>
          <label>Hạn nộp (giờ Việt Nam, tùy chọn)
            <input type="datetime-local" name="deadline" />
          </label>
          <small>Ai có liên kết cũng mở được bài. Tránh nhập thông tin cá nhân trong tên bài.</small>
          <button className="primary" disabled={busy}><Link2 size={17}/>Tạo liên kết</button>
        </form>
      )}
      {error && <p className="error" role="alert">{error}</p>}
    </Modal>
  )
}
