// Exercise text carries its own controls: ___ is a box, {a|b|c} is a choice, *text* is underlined.
const TOKEN = /(___|\{[^{}]*\}|\*[^*]+\*)/
const CONTROL = /___|\{[^{}]*\}/g

export const pieces = (text) => text.split(TOKEN).filter(Boolean)
export const controlCount = (text) => (text.match(CONTROL) || []).length
export const choicesIn = (piece) => piece.slice(1, -1).split('|')

// A question is still saved as one string, so attempts made with the former single box stay readable.
export function splitAnswer(value, count) {
  if (count < 2) return [value]
  const list = value.split(', ')
  if (list.length === count) return list
  const words = value.trim().split(/\s+/)
  return words.length === count ? words : [value, ...Array(count - 1).fill('')]
}
export function joinAnswer(list) {
  return list.some((x) => x.trim()) ? list.join(', ') : ''
}
export function setPart(value, count, index, text) {
  if (count < 2) return text
  const list = splitAnswer(value, count)
  list[index] = text.replaceAll(',', '')
  return joinAnswer(list)
}

// Each blank gets its own share of the key. A key without that structure is shown whole.
export function keyShares(alternatives, count) {
  const keys = alternatives.map((k) => (count > 1 ? k.split(', ') : [k]))
  return keys.every((k) => k.length === count) ? keys : null
}

// A rewriting task shows the given beginning of the answer on lines that start with an arrow.
export function starters(text) {
  const lines = text.split('\n')
  const given = lines.filter((x) => x.startsWith('→') && !controlCount(x))
  return { body: lines.filter((x) => !given.includes(x)).join('\n'), given }
}
export function splitLines(value, count) {
  const list = value.split('\n')
  return Array.from({ length: count }, (_, i) =>
    i === count - 1 ? list.slice(i).join(' ') : list[i] || '')
}
export function setLine(value, count, index, text) {
  const list = splitLines(value, count)
  list[index] = text.replaceAll('\n', ' ')
  return list.some((x) => x.trim()) ? list.join('\n') : ''
}

// “12. text” lines, with any following unnumbered line belonging to the same question.
export function solutionLines(text, count) {
  const list = []
  for (const line of text.split('\n')) {
    const start = /^(\d+)\.\s*(.*)$/.exec(line)
    if (start && Number(start[1]) === list.length + 1) list.push(start[2])
    else if (list.length) list[list.length - 1] += '\n' + line
  }
  return list.length === count ? list : null
}

export const curly = (text) => text.replaceAll("'", '’')
// The answers worth showing: real alternatives, not every accepted spelling of the same one.
export function shown(keys) {
  const plain = (k) => ` ${k.toLowerCase().replace(/[^\p{L}\d’' ]/gu, '').replace(/ll/g, 'l').replace(/\s+/g, ' ')} `
  const digits = (k) => k.replace(/\D/g, '').replace(/0+$/, '')
  const list = []
  for (const k of keys) {
    const repeats = (x) => plain(x) === plain(k) || (digits(x) && [digits(x), ''].includes(digits(k))) ||
      (keys.length > 3 && plain(x).includes(plain(k)))
    if (!list.some(repeats)) list.push(k)
  }
  let room = 45
  return list.filter((k, i) => (room -= k.length) >= 0 || i < 2)
}
// Words that belong together stay on one line.
export const together = (text) => (text.length < 18 ? text.replaceAll(' ', '\u00a0') : text)
