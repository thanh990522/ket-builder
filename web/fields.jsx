import React from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { curly, shown, together } from './answers'

const plain = { spellCheck: 'false', autoComplete: 'off', autoCapitalize: 'off', autoCorrect: 'off' }
const same = (a, b) => curly(a.trim().toLowerCase()) === curly(b.toLowerCase())
const tone = (result) => (result ? (result.ok ? ' right' : ' wrong') : '')

function Verdict({ result }) {
  if (!result) return null
  return result.ok ? <Check className="verdict" aria-label="Đúng" /> : <X className="verdict" aria-label="Sai" />
}

// A box inside the sentence. After marking, the right answer stands next to a wrong one.
export function Blank({ value, result, keys = result?.alternatives || [result?.key], size = 10, limit = 24, change, ...props }) {
  const wrong = result && !result.ok && !keys.some((k) => same(value, k))
  return (
    <span className={'blank' + (result ? (wrong ? ' wrong' : ' right') : '')}>
      <input {...plain} maxLength={450} value={value} onChange={(e) => change(e.target.value)}
        style={{ '--size': Math.min(limit, Math.max(3, size)) }} {...props} />
      {wrong && <ins lang="en"> {shown(keys).map(together).join(' / ')}</ins>}
    </span>
  )
}

// A numbered gap in running text. The number stays on the same line as its box.
export function Gap({ id, number, children }) {
  return <span className="q-gap" id={'item-' + id}><b>{number}</b>{children}</span>
}

// The visible label sets the width. The real list lies on top of it.
export function Pick({ value, options, result, change, ...props }) {
  const chosen = options.find(([id]) => id === value)
  const right = result && !result.ok && options.find(([id]) => id === result.key)
  return (
    <span className={'pick' + tone(result)}>
      <span className="pick-box">
        <span aria-hidden="true" lang={chosen ? 'en' : 'vi'}>{chosen ? chosen[1] : 'Chọn…'}</span>
        {!props.disabled && <ChevronDown size={15} />}
        <select value={value} onChange={(e) => change(e.target.value)} {...props}>
          <option value="">Chọn…</option>
          {options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
        </select>
      </span>
      {right && <ins lang="en"> {together(right[1])}</ins>}
    </span>
  )
}

// Buttons for A–D, for a short list of words, or for pictures.
export function Choices({ options, texts, value, result, change, disabled, limit, label }) {
  const chosen = limit ? value.split(' + ') : [curly(value)]
  const keys = result ? result.key.split(' + ') : []
  function choose(option) {
    if (!limit) return change(value === option ? '' : option)
    const next = options.filter((x) => (x === option ? !chosen.includes(x) : chosen.includes(x)))
    if (next.length <= limit) change(next.join(' + '))
  }
  return (
    <span className={'choices' + (texts ? ' lettered' : '')} role="group" aria-label={label}>
      {options.map((option, i) => {
        const on = chosen.includes(option)
        return (
          <button key={option} type="button" aria-pressed={on} lang="en"
            disabled={disabled || (!!limit && !on && chosen.length === limit)}
            className={(keys.includes(option) ? 'key' : on && result ? 'miss' : '')}
            onClick={() => choose(option)}>
            {texts ? <><b>{option}</b><span>{texts[i]}</span></> : option}
          </button>
        )
      })}
    </span>
  )
}

export function Q({ id, number, result, className = '', children }) {
  return (
    <div id={'item-' + id} className={'q ' + className + tone(result)}>
      <b className="q-n">{number}<Verdict result={result} /></b>
      <div className="q-body">{children}</div>
    </div>
  )
}

// Words to choose from. A long list of short words stands in two columns.
export function Bank({ words, letters, ids = letters, used }) {
  const pairs = letters && words.length > 8 && words.every((w) => w.length < 24)
  return (
    <div className={'bank' + (letters ? ' rows' : '') + (pairs ? ' pairs' : '')} lang="en">
      {words.map((word, i) => (
        <span key={i} className={letters && used.has(ids[i]) ? 'used' : ''}>
          {letters && !word.startsWith(letters[i] + '.') && <b>{letters[i]} </b>}{word}</span>
      ))}
    </div>
  )
}

export function Lines({ rows = 2, change, className = '', ...props }) {
  return <textarea className={'lines ' + className} rows={rows} style={{ '--rows': rows }}
    onChange={(e) => change(e.target.value)} {...props} />
}
