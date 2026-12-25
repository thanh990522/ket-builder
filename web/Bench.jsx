import React, { useState } from 'react'
import { ChevronDown, Info } from 'lucide-react'
import { Modal } from './common'
import { Art } from './art'
import { useFit, useNarrow } from './flow'

// Where the learner is in the paper: every part at once, or one list on a phone.
export function WorkNav({ groups, index, move, disabled, lead, brief }) {
  const narrow = useNarrow()
  const [open, setOpen] = useState(false)
  const all = groups.flatMap((g) => g.items)
  const current = all.find((x) => x.at === index)
  if (!narrow) return (
    <nav className="work-nav" aria-label="Các phần">
      {all.length > 1 && groups.map(({ label, items }) => (
        <div className="parts" key={label || 'all'}>
          {label && <span>{label}</span>}
          <div>{items.map(({ at, text, title, state }) => (
            <button key={at} title={title} aria-label={title} className={state} disabled={disabled}
              aria-current={at === index ? 'step' : undefined} onClick={() => move(at)}>{text}</button>
          ))}</div>
        </div>
      ))}
    </nav>
  )
  return (
    <div className="work-nav">
      {lead}
      {all.length > 1 ? (
        <label className="part-select">
          <span>{current.title}</span><ChevronDown size={16} />
          <select aria-label="Chọn phần" disabled={disabled} value={index} onChange={(e) => move(Number(e.target.value))}>
            {groups.map(({ label, items }) => {
              const list = items.map(({ at, title, state }) =>
                <option key={at} value={at}>{title}{state === 'done' ? ' ✓' : state === 'miss' ? ' ✗' : ''}</option>)
              return label ? <optgroup key={label} label={label}>{list}</optgroup> : list
            })}
          </select>
        </label>
      ) : <strong className="part-select">{current.title}</strong>}
      {brief && <button className="icon" aria-label="Xem lại đề bài" onClick={() => setOpen(true)}><Info size={20} /></button>}
      {open && <Modal title={current.title} close={() => setOpen(false)}>{brief}</Modal>}
    </div>
  )
}

export function WorkBrief({ children, watch = [], art }) {
  const node = useFit(watch, 12, 17)
  return <aside className="work-brief" ref={node}>{children}<div className="art-room"><Art of={art} /></div></aside>
}
