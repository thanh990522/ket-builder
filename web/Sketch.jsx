import React from 'react'

/* Small drawings that show a rule. decks.json describes them, one entry for each card of a slide:
   time    "-2.4 since; -2.4..0 for"  events and periods on a line with the present at 0; ~ joins two moments
   bars    "2 3 4*"                   amounts side by side, * stands out
   places  "in, on, at"               a ball and a box before each part of the formula */

const at = (moment) => ((Number(moment) + 3.3) / 6.6) * 100

export function TimeLine({ of }) {
  // The more labels, the more room the line asks for beside the title.
  const labels = of.replace(/[-\d.~; ]+/g, '').length
  return (
    <span className="time-line" aria-hidden="true" style={{ flexBasis: 5.6 + labels * 0.3 + 'em' }}>
      <i className="now" style={{ left: at(0) + '%' }}><small>now</small></i>
      {of.split('; ').map((mark) => {
        const [when, ...label] = mark.split(' ')
        const [from, to] = when.split(/\.\.|~/)
        return (
          <i key={mark} className={!to ? 'event' : when.includes('~') ? 'jump' : 'period'}
            style={{ left: at(from) + '%', width: to && at(to) - at(from) + '%' }}>
            {!!label.length && <small>{label.join(' ')}</small>}
          </i>
        )
      })}
    </span>
  )
}

export function Bars({ of }) {
  return (
    <span className="bars" aria-hidden="true">
      {of.split(' ').map((bar, i) => (
        <i key={i} className={bar.endsWith('*') ? 'top' : ''} style={{ height: parseFloat(bar) * 25 + '%' }} />
      ))}
    </span>
  )
}

const ball = (x, y, r = 3.4) => <circle cx={x} cy={y} r={r} />
const box = (x, y, w, h = w) => <rect x={x} y={y} width={w} height={h} rx="1.6" />
const line = (d) => <path d={d} />
const places = {
  in: <>{line('M4 8v12h16V8')}{ball(12, 15.4)}</>,
  on: <>{box(4, 12, 16, 9)}{ball(12, 7.6)}</>,
  at: <>{line('M17 21V9M3 21h18')}{box(12.5, 2.5, 9, 6.5)}{ball(9, 16.6)}</>,
  'next to': <>{box(11, 9, 11, 12)}{ball(6.6, 17)}</>,
  near: <>{box(14, 9, 9, 12)}{ball(4.4, 17)}</>,
  between: <>{box(1, 9, 6, 12)}{box(17, 9, 6, 12)}{ball(12, 17)}</>,
  among: <>{box(1.5, 2.5, 6)}{box(16.5, 2.5, 6)}{box(1.5, 15.5, 6)}{box(16.5, 15.5, 6)}{ball(12, 12)}</>,
  'in front of': <>{box(5, 3, 14, 14)}{ball(12, 16.6, 4.4)}</>,
  behind: <>{ball(12, 7, 4.4)}{box(5, 8, 14, 13)}</>,
  opposite: <>{box(15, 8, 8, 12)}{ball(4.4, 14)}{line('M11 3v3M11 9v3M11 15v3M11 21v1')}</>,
  above: <>{box(4, 15, 16, 7)}{ball(12, 5.4)}</>,
  under: <>{line('M3 8h18M6 8v13M18 8v13')}{ball(12, 17)}</>,
  to: <>{box(16, 7, 7, 13)}{ball(4.4, 14)}{line('M9 14h5M12 11.6l2.4 2.4-2.4 2.4')}</>,
  into: <>{line('M7 9v12h15V9M4 3q10-1 10.5 6M11.6 6.6l2.9 2.9 2.9-2.9')}{ball(14.5, 16)}</>,
  'out of': <>{line('M2 9v12h15V9M9.5 10Q10 2.5 18 3.5M15.5 0.8l2.7 2.7-2.7 2.7')}{ball(9.5, 16)}</>,
}

export function Formula({ text, draw }) {
  if (!draw) return text
  const names = draw.split(', ')
  return text.split(' · ').map((part, i, all) => (
    <React.Fragment key={part}>
      {!!i && ' '}
      <span className="place">
        {names[i] && <svg viewBox="0 0 24 24" aria-hidden="true">{places[names[i]]}</svg>}{part}{i + 1 < all.length && ' ·'}
      </span>
    </React.Fragment>
  ))
}
