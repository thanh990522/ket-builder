import React from 'react'
import { CircleCheck } from 'lucide-react'
import { pages } from './common'

export function partState(part, results, answered, finished) {
  if (part.ids.some((id) => results[id]?.ok === false) && (finished || part.ids.every((id) => results[id]))) return 'miss'
  return part.ids.length && part.ids.every(answered) ? 'done' : ''
}

// The middle of the footer: check one exercise, then see how many answers are right.
export function CheckButton({ part, results, finished, busy, check, flow, hints }) {
  const marked = part.ids.filter((id) => results[id])
  const right = marked.filter((id) => results[id].ok).length
  const auto = check && !finished && !part.manual
  async function run() {
    const first = await check()
    if (first) requestAnimationFrame(() => flow?.show(document.getElementById('item-' + first)))
  }
  return (
    <>
      {!!marked.length && <b className="marked" role="status">Đúng {right}/{marked.length}</b>}
      {auto && (
        <button className="soft check" disabled={busy} onClick={run}><CircleCheck size={17} />
          <span>{marked.length ? 'Kiểm tra lại' : 'Kiểm tra'}</span></button>
      )}
      {part.manual && !marked.length && <small className="manual">{pages ? 'Bài tự luận' : 'Giáo viên nhận xét'}
        {hints && !finished && ' · Gợi ý sau khi nộp'}</small>}
    </>
  )
}
