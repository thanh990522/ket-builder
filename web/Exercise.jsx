import React from 'react'
import { Lightbulb } from 'lucide-react'
import { choicesIn, controlCount, pieces, setLine, setPart, solutionLines, splitAnswer, splitLines, starters } from './answers'
import { Bank, Blank, Choices, Gap, Lines, Pick, Q } from './fields'

const CONTROL = /^(___|\{.*\})$/
const marks = (text) => (text.match(/\*[^*]+\*/g) || []).length
const letters = 'ABCD'
export const matching = (part) => part.options?.length > 4

// One wrong word out of four: tapping an underlined part writes its letter and the word.
function marked(value, letter, word) {
  const fix = value.includes('→') ? value.split('→')[1].trim() : ''
  return letter + '. ' + word + ' → ' + fix
}

function Sentence({ text, value, result, change, number, size, finished }) {
  const count = controlCount(text)
  const list = splitAnswer(value, count)
  const four = marks(text) === 4
  // Each blank gets its own share of the key. A key without that structure is shown whole.
  const keys = result?.alternatives.map((k) => k.split(', '))
  const shares = keys?.every((k) => k.length === count)
  let blank = -1, mark = -1
  return pieces(text).map((piece, i) => {
    if (CONTROL.test(piece)) {
      const at = ++blank
      const right = shares ? [...new Set(keys.map((k) => k[at]))] : undefined
      const set = (x) => change(setPart(value, count, at, x))
      const label = 'Câu ' + number + (count > 1 ? ', ô ' + (at + 1) : '')
      if (piece === '___') return <Blank key={i} {...{ size, result }} value={list[at] || ''} keys={right}
        change={set} disabled={finished} aria-label={label} />
      const options = choicesIn(piece)
      const chosen = options.find((x) => x.toLowerCase() === list[at]?.toLowerCase()) || ''
      const key = result && options.find((x) => right.some((k) => k.toLowerCase() === x.toLowerCase()))
      return <Choices key={i} {...{ options, label }} value={chosen} change={set} disabled={finished}
        result={result && { key: key || '' }} />
    }
    if (piece.startsWith('*') && piece.endsWith('*') && piece.length > 2) {
      const word = piece.slice(1, -1)
      if (!four) return <u key={i}>{word}</u>
      const letter = letters[++mark]
      return (
        <button key={i} type="button" className="mark" disabled={finished} aria-pressed={value.startsWith(letter + '.')}
          aria-label={letter + ': ' + word} onClick={() => change(marked(value, letter, word))}>
          <u>{word}</u><small>{letter}</small>
        </button>
      )
    }
    return <React.Fragment key={i}>{piece}</React.Fragment>
  })
}

function Item({ id, number, part, text = '', choices, value, result, change, finished, hint }) {
  const { options, manual, size } = part
  const label = 'Câu ' + number
  const set = (x) => change(id, x)
  const inline = controlCount(text)
  const { body, given } = manual ? starters(text) : { body: text, given: [] }
  // With options, ___ only shows where the answer goes.
  const shown = options ? body.replaceAll('___', '……') : body
  const lines = splitLines(value, given.length || 1)
  return (
    <Q {...{ id, number, result }}>
      {shown && <span className="q-text" lang="en">
        <Sentence {...{ value, result, number, finished }} text={shown} change={set} size={manual ? 30 : size} />
      </span>}
      {matching(part) ? (
        <Pick {...{ value, result }} change={set} disabled={finished} aria-label={label}
          options={options.map((x, i) => [x, part.bank ? part.bank[i] : x])} />
      ) : options ? (
        <Choices {...{ options, value, result, label }} texts={choices} change={set} disabled={finished} />
      ) : manual && given.length ? given.map((start, i) => (
        <label className="q-start" key={i}>
          <span lang="en">{start}</span>
          <Lines rows={1} value={lines[i]} maxLength={450} disabled={finished} lang="en" spellCheck="false"
            aria-label={label + (given.length > 1 ? ', câu trả lời ' + (i + 1) : '')}
            change={(x) => set(setLine(value, given.length, i, x))} />
        </label>
      )) : manual && !inline ? (
        <Lines rows={marks(text) === 4 ? 1 : 2} value={value} maxLength={450} disabled={finished} lang="en"
          spellCheck="false" aria-label={label} change={set}
          placeholder={marks(text) === 4 ? 'Chọn từ gạch chân sai rồi viết lại' : ''} />
      ) : !inline && (
        <Blank {...{ value, result, size }} limit={46} change={set} disabled={finished} aria-label={label} />
      )}
      {hint && <span className="q-hint" lang="en"><Lightbulb size={14} />{hint}</span>}
    </Q>
  )
}

// The numbered gaps of a reading passage are the questions themselves.
function Passage({ text, part, answers, results, change, finished }) {
  let n = -1
  return (
    <div className="q-passage" lang="en">
      {text.split('\n').map((line, i) => (
        <p key={i} className={i ? '' : 'q-title'}>
          {pieces(line).map((piece, j) => {
            if (!CONTROL.test(piece)) return <React.Fragment key={j}>{piece.replace(/\s*\(\d+\)\s*$/, ' ')}</React.Fragment>
            const id = part.ids[++n]
            const number = n + 1
            return (
              <Gap key={j} {...{ id, number }}>
                <Sentence text={piece} value={answers[id] || ''} result={results[id]} size={part.size}
                  {...{ number, finished }} change={(x) => change(id, x)} />
              </Gap>
            )
          })}
        </p>
      ))}
    </div>
  )
}

export default function Exercise({ part, task, answers, results, change, finished, solutions }) {
  if (task.passage) return <Passage text={task.passage} {...{ part, answers, results, change, finished }} />
  const hints = finished && part.manual && solutions && solutionLines(solutions, part.ids.length)
  return part.ids.map((id, i) => (
    <React.Fragment key={id}>
      {task.heads?.[i + 1] && <h4 className="q-head" lang="en">{task.heads[i + 1]}</h4>}
      <Item {...{ id, change, finished }} number={i + 1} part={{ ...part, bank: task.bank }}
        text={task.questions?.[i] || part.labels?.[i]} choices={task.choices?.[i]}
        value={answers[id] || ''} result={results[id]} hint={hints?.[i]} />
    </React.Fragment>
  ))
}

// The width in ems that keeps the longest question on one line, up to the width of a comfortable column.
function lineWidth(text, part) {
  const words = text.replace(/___|\{[^{}]*\}/g, '').length * 0.52
  const boxes = (text.match(/___/g) || []).length * (Math.min(24, Math.max(3, part.size || 10)) * 0.56 + 2)
  const chips = (text.match(/\{[^{}]*\}/g) || []).reduce((n, c) => n + c.length * 0.6 + choicesIn(c).length * 1.6, 0)
  return words + boxes + chips
}
export function columnWidth(part, task) {
  if (part.manual) return 24
  const texts = part.ids.map((_, i) => task.questions?.[i] || part.labels?.[i] || '')
  const widest = Math.max(...texts.map((x) => lineWidth(x, part)))
  if (task.choices) return 21.5
  if (matching(part)) return Math.max(15, Math.min(24, widest + 10))
  const outside = part.options ? part.options.join('').length * 0.6 + part.options.length * 1.6
    : texts.some((x) => controlCount(x)) ? 0 : Math.min(46, part.size || 10) * 0.56 + 2
  return Math.max(11, Math.min(21.5, widest + outside + 3))
}

export function Brief({ part, task, used }) {
  return (
    <div className="brief">
      <h2 lang="en">{task.title}</h2>
      {(part.note || task.note) && <p>{part.note || task.note}</p>}
      {task.intro && <p lang="en">{task.intro}</p>}
      {task.bank && <Bank words={task.bank} letters={matching(part) && part.options} used={used} />}
    </div>
  )
}
