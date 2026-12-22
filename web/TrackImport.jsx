import React, { useState } from 'react'
import { api, Modal } from './common'
import { suggestTrack, trackNumbers, trackLabel } from './tracks'

export default function TrackImport({ existing, close, refresh }) {
  const [rows, setRows] = useState([])
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [report, setReport] = useState('')
  const pending = rows.filter((row) => row.n && !row.done)
  const duplicate = (n) =>
    n && rows.some((row, i) => row.n === n && rows.findIndex((other) => other.n === n) !== i)
  const hasDuplicates = pending.some((row) => duplicate(row.n))

  function prepare(files) {
    const complete = files.filter((f) => f.fullTest)
    setReport(
      complete.length
        ? complete.length +
            ' tệp Listening trọn đề đã có sẵn trong KET Builder. Chỉ nhập thêm các đoạn MP3 riêng nếu cần thay thế.'
        : '',
    )
    const eligible = files.filter((f) => !f.fullTest && /\.mp3$/i.test(f.name))
    setError(
      eligible.length || complete.length ? '' : 'Chưa tìm thấy MP3. Bạn có thể chọn nhiều tệp trên máy.',
    )
    setRows(
      eligible.map((file) => {
        const n = suggestTrack(file.name)
        return { file, n: existing.includes(n) ? 0 : n }
      }),
    )
  }
  async function load() {
    setBusy('Đang đọc thư mục Drive…')
    setError('')
    try {
      prepare(await api('admin/drive'))
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy('')
    }
  }
  async function save() {
    if (busy || !pending.length || hasDuplicates) return
    setError('')
    setReport('')
    let completed = 0
    for (const row of pending) {
      setBusy('Đang nhập ' + trackLabel(row.n))
      const { file } = row
      let result
      try {
        await api(
          'admin/track/' + row.n,
          file.id ? { drive: file.id } : new Blob([file], { type: 'audio/mpeg' }),
        )
        result = { done: true, issue: '' }
        completed++
      } catch (e) {
        result = { issue: e.message }
      }
      setRows((old) => old.map((item) => (item.file === file ? { ...item, ...result } : item)))
    }
    setReport('Đã gắn ' + completed + '/' + pending.length + ' bản thu. Các tệp lỗi có thể thử lại.')
    try {
      await refresh()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy('')
    }
  }
  return (
    <Modal
      wide
      title="Nhập nhiều bản thu"
      close={() => {
        if (!busy) close()
      }}
    >
      <div className="stack">
        <p>
          Chọn MP3 từ thư mục Collins hoặc từ máy. Kiểm tra tên tệp và phần thi trước khi nhập. Các track
          đã có bản thu được bỏ qua mặc định.
        </p>
        <div className="actions">
          <button disabled={!!busy} className="soft" onClick={load}>
            Đọc thư mục Drive
          </button>
          <label className="inline soft">
            Chọn nhiều MP3
            <input
              aria-label="Chọn nhiều MP3"
              type="file"
              multiple
              hidden
              accept=".mp3,audio/mpeg"
              disabled={!!busy}
              onChange={(e) => {
                if (e.target.files.length) prepare([...e.target.files])
                e.target.value = ''
              }}
            />
          </label>
        </div>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {!!rows.length && (
          <>
            <div className="batch-tracks">
              {rows.map(({ file, n, done, issue }, i) => (
                <div className="batch-file" key={i}>
                  <div>
                    <strong>{file.name}</strong>
                    {issue && <p className="error">{issue}</p>}
                    {!!n && duplicate(n) && <p className="error">Trùng phần thi</p>}
                    {done ? (
                      <p>Đã lưu</p>
                    ) : (
                      existing.includes(n) && <p className="error">Sẽ thay bản thu hiện tại</p>
                    )}
                  </div>
                  <select
                    aria-label={'Phần thi cho ' + file.name}
                    disabled={!!busy || done}
                    value={n}
                    onChange={(e) =>
                      setRows((old) =>
                        old.map((r, j) => (i === j ? { ...r, n: +e.target.value, issue: '' } : r)),
                      )
                    }
                  >
                    <option value={0}>Bỏ qua</option>
                    {trackNumbers.map((t) => (
                      <option key={t} value={t}>
                        {trackLabel(t)}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            {hasDuplicates && <p className="error">Chỉ chọn một tệp cho mỗi phần thi.</p>}
            <div className="between">
              <small>
                {rows.length} tệp · {rows.filter((r) => !r.n).length} bỏ qua
              </small>
              <button
                className="primary"
                disabled={!!busy || !pending.length || hasDuplicates}
                onClick={save}
              >
                Gắn {pending.length} bản thu
              </button>
            </div>
          </>
        )}
        <p role="status">{busy || report}</p>
      </div>
    </Modal>
  )
}
