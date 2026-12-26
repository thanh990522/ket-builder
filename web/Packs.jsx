import React, { useState } from 'react'
import { Download, Trash2, Upload } from 'lucide-react'
import { packTests } from '../data/pack'
import { isPublished, backupPack } from './packs'
import { api, pages, Modal } from './common'
import { Art } from './art'

// The tabs of Luyện đề and the names of the files use the same words.
const label = ({ test }) => (test < 20 ? 'Collins ' + (test - 11) : 'Extra ' + (test - 19))

// Loads practice tests from pack files: into this browser, or by the teacher into the classroom server.
export default function Packs({ activities, refresh, added, close }) {
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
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
  const backup = ({ test, title }) => run(async () => {
    setStatus('Đang tạo bản sao…')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(await backupPack(test))
    link.download = title.replaceAll(' ', '-') + '.zip'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  })
  function remove({ test, title }) {
    if (window.confirm('Xóa ' + title + ' khỏi trình duyệt này? Kết quả đã nộp vẫn được giữ. Nạp lại gói để mở bài.')) {
      run(() => api('pack/' + test, {}))
    }
  }
  return (
    <Modal title={pages ? 'Đề PET trên thiết bị' : 'Nạp gói đề'} close={close}>
      <div className="row packs-lead"><Art of="📦" />
        <p>{pages
          ? 'Chọn biểu tượng tải xuống cạnh đề đã lưu để lấy lại tệp ZIP gồm đề, đáp án, hình và audio. Tệp không chứa thông tin học sinh hay bài làm.'
          : 'Chọn các tệp ZIP để thêm đề vào máy chủ lớp. Học sinh mở mục Luyện đề để làm bài.'}</p>
      </div>
      <label className={'primary upload' + (status ? ' busy' : '')}><Upload size={17} />{status || (pages ? 'Khôi phục từ tệp ZIP trên máy' : 'Chọn tệp gói đề')}
        <input type="file" multiple accept=".zip,application/zip" disabled={!!status} onChange={(e) => {
          const files = [...e.target.files]
          e.target.value = ''
          if (files.length) add(files)
        }} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="packs">
        {packTests.map((pack) => {
          const online = isPublished(pack.test)
          const loaded = activities.some((a) => a.kind === 'test' && a.test === pack.test)
          return (
            <div key={pack.test} className={'panel' + (loaded ? ' loaded' : '')}>
              <div><b>{label(pack)}</b><small>{online ? 'Có trên web' : loaded ? 'Đã lưu' : 'Chưa có'}</small></div>
              {loaded && pages && !online && <>
                <button className="icon" disabled={!!status} aria-label={'Tải ZIP ' + pack.title} title="Tải bản sao ZIP"
                  onClick={() => backup(pack)}><Download size={16} /></button>
                <button className="icon" aria-label={'Xóa ' + pack.title} title="Xóa khỏi trình duyệt này"
                  disabled={!!status} onClick={() => remove(pack)}><Trash2 size={16} /></button>
              </>}
            </div>
          )
        })}
      </div>
    </Modal>
  )
}
