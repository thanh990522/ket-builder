import { learningProgress } from './learning'
import CollinsPlayer from './CollinsPlayer'
import TrackImport from './TrackImport'
import React, { useState } from 'react'
import { Settings2, Plus, ExternalLink, RefreshCw, Lock, Unlock, Upload } from 'lucide-react'
import { api, skills, Modal, Empty, Deadline } from './common'

const sections = {
  lesson: 'Bài học',
  booster: 'Exam Booster',
  practice: 'Booster Practice',
  test: 'Luyện đề',
  homework: 'Homework',
  students: 'Học sinh',
  audio: 'Audio',
}
function Editor({ item, close, finish, state }) {
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const homework = item.kind === 'homework'
  const lesson = item.kind === 'lesson'
  async function save(e) {
    e.preventDefault()
    setSaving(true)
    const form = Object.fromEntries(new FormData(e.target))
    const { pdf, deadline } = form
    delete form.pdf
    try {
      const { id } = await api('admin/activity', {
        ...item,
        ...form,
        open: !!form.open,
        test: +form.test || item.test,
        student: +form.student || null,
        minutes: +form.minutes || 0,
        deadline: deadline ? Date.parse(deadline + ':00+07:00') : null,
      })
      if (pdf?.size) await api('admin/lesson/' + id, pdf)
      await finish()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }
  return (
    <Modal title={(item.id ? 'Cài đặt ' : 'Thêm ') + sections[item.kind]} close={close}>
      <form className="stack" onSubmit={save}>
        <label>
          Tên bài
          <input required maxLength="120" name="title" defaultValue={item.title} />
        </label>
        {homework && (
          <>
            {!item.id && (
              <>
                <label>
                  Đề thi
                  <select name="test">
                    {state.activities
                      .filter((a) => a.kind === 'test')
                      .map((a) => (
                        <option key={a.id} value={a.test}>
                          {a.title}
                        </option>
                      ))}
                  </select>
                </label>
                <label>
                  Kỹ năng
                  <select name="skill">
                    {Object.entries(skills).map(([s, label]) => (
                      <option value={s} key={s}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Giao cho
                  <select name="student">
                    <option value="">Cả lớp</option>
                    {state.roster
                      .filter((s) => s.login)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} · {s.login}
                        </option>
                      ))}
                  </select>
                </label>
              </>
            )}
            <label>
              Thời gian làm bài (phút)
              <input
                required
                type="number"
                name="minutes"
                min="1"
                max="240"
                defaultValue={item.minutes || 60}
              />
            </label>
            {item.id && <small>Thời lượng mới áp dụng cho lượt làm chưa bắt đầu.</small>}
          </>
        )}
        {lesson && (
          <>
            <label>
              Nội dung bổ sung
              <textarea name="content" rows="4" defaultValue={item.content} maxLength={20000} />
            </label>
            <label>
              {item.pdf ? 'Thay tệp' : 'Đính kèm'} PDF (tối đa 60 MB)
              <input type="file" name="pdf" accept="application/pdf" />
            </label>
          </>
        )}
        <label>
          Hạn nộp (giờ Việt Nam, có thể để trống)
          <input
            name="deadline"
            type="datetime-local"
            defaultValue={
              item.deadline ? new Date(item.deadline + 25200000).toISOString().slice(0, 16) : ''
            }
          />
        </label>
        <label className="inline">
          <input type="checkbox" name="open" defaultChecked={!!item.open} />
          Mở cho học sinh
        </label>
        {error && <p className="error">{error}</p>}
        <button className="primary" disabled={saving}>
          {saving ? 'Đang lưu…' : 'Lưu thay đổi'}
        </button>
      </form>
    </Modal>
  )
}

function DriveImport({ n, close, finish }) {
  const [files, setFiles] = useState([])
  const [link, setLink] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  async function load() {
    setLoading(true)
    setError('')
    try {
      const list = await api('admin/drive')
      setFiles(list)
      if (!list.length) setError('Chưa thấy MP3 trong thư mục. Bạn có thể dán liên kết chia sẻ của tệp.')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }
  async function attach() {
    setLoading(true)
    setError('')
    try {
      await api('admin/track/' + n, { drive: link })
      await finish()
      close()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }
  return (
    <Modal title={'Google Drive · Track ' + n} close={close}>
      <div className="stack">
        <p>Chọn MP3 riêng của phần thi. Các bản gốc trong thư mục Collins đã được gắn cho cả đề.</p>
        {files.length ? (
          <select aria-label="Tệp MP3" onChange={(e) => setLink(e.target.value)} value={link}>
            <option value="">Chọn MP3</option>
            {files.map((f) => (
              <option key={f.id} value={f.id} disabled={!!f.fullTest}>
                {f.name}
                {f.fullTest ? ' · Đã gắn cả đề' : ''}
              </option>
            ))}
          </select>
        ) : (
          <button className="soft" onClick={load} disabled={loading}>
            Đọc danh sách từ Drive
          </button>
        )}
        <label>
          Hoặc liên kết của một tệp MP3
          <input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://drive.google.com/file/d/…"
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="primary" disabled={!link || loading} onClick={attach}>
          {loading ? 'Đang tải…' : 'Dùng cho Track ' + n}
        </button>
      </div>
    </Modal>
  )
}
function AudioManager({ state, refresh, fail }) {
  const [batch, showBatch] = useState(false)
  const [drive, selectDrive] = useState(0)
  const [test, setTest] = useState(1)
  const [uploading, setUploading] = useState(0)
  const [version, setVersion] = useState(0)
  async function upload(n, file) {
    if (!file) return
    setUploading(n)
    try {
      await api('admin/track/' + n, new Blob([file], { type: 'audio/mpeg' }))
      await refresh()
      setVersion((v) => v + 1)
    } catch (e) {
      fail(e)
    } finally {
      setUploading(0)
    }
  }
  return (
    <div className="stack">
      <div className="panel pad stack">
        <div className="between">
          <h3>Bản nghe Collins</h3>
          <button className="primary" onClick={() => showBatch(true)}>
            Nhập nhiều MP3
          </button>
        </div>
        <small>
          8 đề Listening có bản gốc Collins · {16 - state.tracks.filter((n) => (n - 1) % 7 >= 5).length}{' '}
          phần Speaking đang dùng câu hỏi dạng chữ.
        </small>
        {batch && (
          <TrackImport
            existing={state.tracks}
            close={() => showBatch(false)}
            refresh={async () => {
              await refresh()
              setVersion((v) => v + 1)
            }}
          />
        )}
        <p>
          Đã gắn 8 file gốc theo từng đề. Để thay riêng một phần, chọn đúng đoạn MP3 của phần đó (tối đa
          60 MB). Khi làm và chữa bài, học sinh sẽ nghe bản thay thế.
        </p>
        <a
          className="link"
          target="_blank"
          rel="noreferrer"
          href="https://drive.google.com/drive/folders/1d5RvVaGGuXR7UKG3hQB99F9pjvF2yhov"
        >
          Mở thư mục gốc trên Drive <ExternalLink size={16} />
        </a>
        <select aria-label="Đề nghe" value={test} onChange={(e) => setTest(+e.target.value)}>
          {state.activities
            .filter((a) => a.kind === 'test')
            .map((a) => (
              <option value={a.test} key={a.id}>
                {a.title}
              </option>
            ))}
        </select>
      </div>
      {Array.from({ length: 7 }, (_, i) => {
        const n = (test - 1) * 7 + i + 1,
          original = state.tracks.includes(n)
        return (
          <div className="panel row track" key={n}>
            <div>
              <strong>
                Track {n} · {i < 5 ? 'Listening ' + (i + 1) : 'Speaking ' + (i - 4)}
              </strong>
              <p>{original ? 'Bản thu giáo viên' : i < 5 ? 'Bản gốc Collins' : 'Câu hỏi dạng chữ'}</p>
            </div>
            {i < 5 && !original ? (
              <CollinsPlayer admin test={test} part={i + 1} src={'/api/audio/' + n + '?v=' + version} />
            ) : (
              original && <audio controls preload="none" src={'/api/audio/' + n + '?v=' + version} />
            )}
            <button className="link" onClick={() => selectDrive(n)}>
              Chọn từ Drive
            </button>
            <label className="soft inline">
              <Upload size={17} />
              {uploading === n ? 'Đang tải…' : original ? 'Thay MP3' : 'Tải MP3 lên'}
              <input
                hidden
                type="file"
                accept=".mp3,audio/mpeg"
                disabled={!!uploading}
                onChange={(e) => {
                  upload(n, e.target.files[0])
                  e.target.value = ''
                }}
              />
            </label>
          </div>
        )
      })}
      {drive > 0 && (
        <DriveImport
          n={drive}
          close={() => selectDrive(0)}
          finish={async () => {
            await refresh()
            setVersion((v) => v + 1)
          }}
        />
      )}
    </div>
  )
}

export default function Admin({ state, review, refresh, fail, Progress }) {
  const [section, select] = useState(() => sessionStorage.getItem('admin-section') || 'lesson')
  const [editing, edit] = useState()
  const [student, choose] = useState(() => Number(sessionStorage.getItem('student')))
  const id = state.roster.find((s) => s.id === student)?.id || state.roster[0]?.id
  const items = state.activities.filter((a) => a.kind === section)
  const attempts = state.reports.filter(r => r.user === id)
  const set = (s) => {
    sessionStorage.setItem('admin-section', s)
    select(s)
  }
  async function toggle(item) {
    try {
      await api('admin/activity', { ...item, open: !item.open })
      await refresh()
    } catch (e) {
      fail(e)
    }
  }
  return (
    <div className="stack admin">
      <div className="between">
        <h2>Quản trị giáo viên</h2>
        <button className="icon" title="Cập nhật" onClick={() => refresh().catch(fail)}>
          <RefreshCw size={20} />
        </button>
      </div>
      <div className="tabs">
        {Object.entries(sections).map(([key, title]) => (
          <button key={key} onClick={() => set(key)} className={section === key ? 'active' : ''}>
            {title}
          </button>
        ))}
      </div>
      {section === 'audio' ? (
        <AudioManager {...{ state, refresh, fail }} />
      ) : section === 'students' ? (
        state.roster.length ? (
          <div className="stack">
            <label>
              Chọn học sinh
              <select
                value={id}
                onChange={(e) => {
                  choose(+e.target.value)
                  sessionStorage.setItem('student', e.target.value)
                }}
              >
                {state.roster.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} · {s.login || 'Khách'}
                  </option>
                ))}
              </select>
            </label>
            <Progress key={id} attempts={attempts} review={review} admin
              stats={learningProgress(attempts, state.activities, id, state.roster.find(s => s.id === id)?.wordCount)} />
          </div>
        ) : (
          <Empty>Chưa có học sinh.</Empty>
        )
      ) : (
        <>
          {!['test', 'booster', 'practice'].includes(section) && (
            <div className="between">
              <h3>
                {items.length} {section === 'lesson' ? 'bài học' : 'bài đã tạo'}
              </h3>
              <button className="primary" onClick={() => edit({ kind: section, open: 1 })}>
                <Plus size={17} />
                {section === 'lesson' ? 'Thêm tài liệu' : 'Giao bài'}
              </button>
            </div>
          )}
          {!items.length && <Empty>Chưa giao bài tập.</Empty>}
          {items.map((a) => (
            <div className="panel row" key={a.id}>
              <div>
                <strong>
                  {a.lesson ? 'Lesson ' + a.lesson + ' · ' : ''}
                  {a.title}
                </strong>
                {a.kind === 'homework' && (
                  <p>
                    Test {a.test} · {skills[a.skill]} · {a.minutes} phút ·{' '}
                    {a.student ? state.roster.find((s) => s.id === a.student)?.name : 'Cả lớp'}
                  </p>
                )}
                <p>
                  <Deadline a={a} now={state.now} /> ·{' '}
                  {state.reports.filter((x) => x.activity === a.id && x.finished).length} lượt nộp
                </p>
              </div>
              <div className="actions">
                <button className="soft" onClick={() => toggle(a)}>
                  {a.open ? (
                    <>
                      <Lock size={16} />
                      Đóng bài
                    </>
                  ) : (
                    <>
                      <Unlock size={16} />
                      Mở bài
                    </>
                  )}
                </button>
                <button className="icon" aria-label={'Cài đặt ' + a.title} onClick={() => edit(a)}>
                  <Settings2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </>
      )}
      {editing && (
        <Editor
          state={state}
          item={editing}
          close={() => edit(null)}
          finish={async () => {
            await refresh()
            edit(null)
          }}
        />
      )}
    </div>
  )
}
