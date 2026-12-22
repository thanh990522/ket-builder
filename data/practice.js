import { boosters } from './booster.js'
import catalog from './practice/catalog.json' with { type: 'json' }

// Separate attempts keep the new work out of previously submitted Exam task scores.
// Worksheet files use the printed start page. 200–213 are the 14 shared part reviews.
export const practices = {}
export const practiceId = page => -1000 - page
for (const { page, skill, title, group } of Object.values(boosters)) {
  const id = practiceId(page)
  const review = 200 + group
  const parts = [...catalog[page], ...catalog[review]].map((section, i) => ({
    ...section,
    skill: 'Practice',
    num: i + 1,
    shared: i === catalog[page].length,
    ids: Array.from({ length: section.count }, (_, j) => 'P' + (i + 1) + '_' + (j + 1)),
  }))
  const track = parts.find(part => part.track)?.track
  practices[id] = { id, title: title + ' · Practice', skill, page, review, track, parts }
}

export function practiceSolutions(id, solutions) {
  const { page, review } = practices[id]
  return [...solutions[page], ...solutions[review]]
}

function normalize(text, strict) {
  const value = text.trim().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').replace(/\s+([.,?!])/g, '$1')
  if (strict) return value
  return value.toLowerCase().replace(/[.!?]+$/, '').replace(/,/g, '').replace(/\s*\/\s*/g, '/')
    .replace(/\s+/g, ' ').replace(/\b(i|you|we|they)'ve\b/g, '$1 have')
    .replace(/\bi'm\b/g, 'i am').replace(/\b(did|do|was|were|have|has|must|need)n't\b/g, '$1 not')
}

export function gradePractice(id, answers, solutions) {
  const result = {}
  const blocks = practiceSolutions(id, solutions)
  practices[id].parts.forEach((part, i) => {
    const { keys, strict, initial } = blocks[i]
    keys.forEach((alternatives, j) => {
      if (!alternatives) return
      const qid = part.ids[j]
      const value = normalize(answers[qid] || '', strict)
      const ok = alternatives.some(answer => {
        const expected = normalize(answer, strict)
        return expected === value || (initial && expected.slice(1).replace(/^[- ]/, '') === value)
      })
      result[qid] = { ok, key: alternatives[0], alternatives }
    })
  })
  return result
}
