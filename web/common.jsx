import React, { useEffect } from 'react'
import { X, BookOpen, Headphones, Mic, PenLine, Layers3, LockKeyhole } from 'lucide-react'

export const pages = import.meta.env.MODE === 'pages'
export const skills = {
  all: 'Cả đề',
  Reading: 'Reading',
  Writing: 'Writing',
  Listening: 'Listening',
  Speaking: 'Speaking',
}
export const icons = {
  all: Layers3,
  Reading: BookOpen,
  Listening: Headphones,
  Speaking: Mic,
  Writing: PenLine,
}
export const date = (value) =>
  value
    ? new Date(value).toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : 'Không giới hạn'
export const percent = (correct, total) => (total ? Math.round((correct * 100) / total) + '%' : '—')
export const doneSkills = (attempts) =>
  new Set(
    attempts
      .filter((a) => a.finished)
      .flatMap((a) => (a.skill === 'all' ? Object.keys(skills).slice(1) : a.skill)),
  )
export const score = (a) =>
  a.total
    ? a.correct + '/' + a.total + ' · ' + percent(a.correct, a.total)
    : a.feedback
      ? 'Đã nhận xét'
      : pages ? 'Tự luận' : 'Chờ nhận xét'
export const closed = (a, now) =>
  !a.open ? 'Đã đóng' : a.deadline && a.deadline <= now ? 'Hết hạn' : ''
export async function api(path, body) {
  if (pages) return (await import('./pages')).request(path, body)
  const blob = body instanceof Blob
  const options =
    body === undefined
      ? {}
      : {
          method: 'POST',
          headers: { 'X-KeyUp': '1', 'Content-Type': blob ? body.type : 'application/json' },
          body: blob ? body : JSON.stringify(body),
        }
  const res = await fetch('/api/' + path, options)
  const result = await res.json()
  if (!res.ok) throw new Error(result.error || 'Vui lòng thử lại.')
  return result
}
export function Modal({ title, children, close, wide }) {
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [close])
  return (
    <div
      className="shade"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={'modal ' + (wide ? 'wide' : '')}
      >
        <div className="between">
          <h2>{title}</h2>
          <button className="icon" aria-label="Đóng" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}
export function Empty({ children }) {
  return <div className="empty panel">{children}</div>
}
export function Deadline({ a, now }) {
  const reason = closed(a, now)
  return reason ? (
    <span className="badge off">
      <LockKeyhole size={14} />
      {reason}
    </span>
  ) : (
    <span className="muted">{a.deadline ? 'Hạn nộp ' + date(a.deadline) : 'Đang mở'}</span>
  )
}
