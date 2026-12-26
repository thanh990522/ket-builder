import React, { useState } from 'react'
import { Trash2, Upload } from 'lucide-react'
import { packTests } from '../data/pack'
import { api, pages, Modal } from './common'
import { Art } from './art'

// The tabs of Luyện đề and the names of the files use the same words.
const label = ({ test }) => (test < 20 ? 'Collins ' + (test - 11) : 'Extra ' + (test - 19))

// Loads practice tests from pack files: into this browser, or by the teacher into the classroom server.
export default function Packs({ activities, wanted, refresh, added, close }) {
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const needed = packTests.find(({ test }) => test === wanted)
  async function run(work) {
    setError('')
    try {
      await work()
    } catch (e) {
      setError(e.message)
    }
    await refresh()
    setStatus('')
  }
  const add = (files) => run(async () => {
    for (const [i, file] of files.entries()) {
      setStatus('Đang nạp tệp ' + (i + 1) + '/' + files.length + '…')
      const pack = await api('admin/pack', file).catch((e) => {
        throw new Error(file.name + ': ' + e.message)
      })
      added?.(pack)
    }
  })
  function remove({ test, title }) {
    if (window.confirm('Xóa ' + title + ' khỏi trình duyệt này? Kết quả đã nộp vẫn được giữ. Nạp lại gói để mở bài.')) {
      run(() => api('pack/' + test, {}))
    }
  }
  return (
    <Modal title="Nạp gói đề" close={close}>
      <div className="row packs-lead"><Art of="📦" />
        <p>{needed && <strong>Bài này cần gói đề {needed.title}. </strong>}
          Chọn một hoặc nhiều tệp gói đề (.zip), không cần giải nén. {pages
            ? 'Đề, hình và audio chỉ lưu trên trình duyệt này, không gửi lên mạng.'
            : 'Đề, hình và audio lưu trên máy chủ của lớp. Học sinh vào Luyện đề để làm bài.'}</p>
      </div>
      <label className={'primary upload' + (status ? ' busy' : '')}><Upload size={17} />{status || 'Chọn tệp gói đề'}
        <input type="file" multiple accept=".zip,application/zip" disabled={!!status} onChange={(e) => {
          const files = [...e.target.files]
          e.target.value = ''
          if (files.length) add(files)
        }} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="packs">
        {packTests.map((pack) => {
          const loaded = activities.some((a) => a.kind === 'test' && a.test === pack.test)
          return (
            <div key={pack.test} className={'panel' + (loaded ? ' loaded' : '')}>
              <div><b>{label(pack)}</b><small>{loaded ? 'Đã nạp' : 'Chưa nạp'}</small></div>
              {loaded && pages && <button className="icon" aria-label={'Xóa ' + pack.title} title="Xóa khỏi trình duyệt này"
                disabled={!!status} onClick={() => remove(pack)}><Trash2 size={16} /></button>}
            </div>
          )
        })}
      </div>
    </Modal>
  )
}
