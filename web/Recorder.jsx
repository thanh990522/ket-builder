import React, { useEffect, useRef, useState } from 'react'
import { Mic, Square, Upload } from 'lucide-react'
import { api, pages } from './common'

export default function Recorder({ attempt, id, fail, setRecording, saved }) {
  const rec = useRef(null)
  const [version, bump] = useState(0)
  const [progress, set] = useState('')
  useEffect(
    () => () => {
      rec.current?.stream.getTracks().forEach((t) => t.stop())
    },
    [],
  )
  async function upload(file) {
    if (!file) return
    setRecording(true)
    set('Đang lưu…')
    try {
      await api('voice/' + attempt.id + '/' + id, file)
      bump((v) => v + 1)
      saved(id)
    } catch (e) {
      fail(e)
    } finally {
      setRecording(false)
      set('')
    }
  }
  async function start() {
    try {
      setRecording(true)
      set('Chờ micro…')
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      rec.current = recorder
      const chunks = []
      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        upload(new Blob(chunks, { type: recorder.mimeType }))
      }
      recorder.start()
      set('Dừng ghi')
    } catch (e) {
      rec.current?.stream.getTracks().forEach((t) => t.stop())
      setRecording(false)
      set('')
      fail(new Error('Không truy cập được micro. Bạn có thể tải bản ghi lên.'))
    }
  }
  const hasFile = attempt.recordings.includes(id)
  const [localSource, setLocalSource] = useState()
  useEffect(() => {
    if (!pages || !hasFile) return
    let active = true, url
    api('voice/' + attempt.id + '/' + id).then(blob => {
      if (active && blob) {
        url = URL.createObjectURL(blob)
        setLocalSource(url)
      }
    }).catch(fail)
    return () => {
      active = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [hasFile, attempt.id, id, version])
  return (
    <div className="recorder">
      {!attempt.finished && (
        <>
          <button className={progress === 'Dừng ghi' ? 'primary live' : 'primary'}
            disabled={!!progress && progress !== 'Dừng ghi'}
            onClick={() => (progress ? rec.current.stop() : start())}>
            {progress ? <Square size={16} /> : <Mic size={16} />}
            {progress || 'Ghi âm câu trả lời'}
          </button>
          <label className="soft" title="Tệp âm thanh tối đa 25 MB">
            <Upload size={16} /> Tải bản thu
            <input type="file" disabled={!!progress} accept="audio/*" onChange={(e) => upload(e.target.files[0])} />
          </label>
        </>
      )}
      {hasFile && <audio controls aria-label="Bản ghi của học sinh"
        src={pages ? localSource : '/api/voice/' + attempt.id + '/' + id + '?v=' + version} />}
    </div>
  )
}
