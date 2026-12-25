import { boosters, normalizeBoosterAnswer } from './booster.js'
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
  return normalizeBoosterAnswer(value).replace(/,/g, '').replace(/\s*\/\s*/g, '/')
    .replace(/\s+/g, ' ').replace(/\b(i|you|we|they)'ve\b/g, '$1 have')
    .replace(/\b(i|you|we|they)'d like\b/g, '$1 would like')
    .replace(/\b(you|we|they)'re\b/g, '$1 are').replace(/\b(i|you|we|they)'ll\b/g, '$1 will')
    .replace(/\b(what|who|where|he|she|it|that|there)'s\b/g, '$1 is')
    .replace(/\bcan(?:'t| not)\b/g, 'cannot').replace(/\bwon't\b/g, 'will not')
    .replace(/\bi'm\b/g, 'i am').replace(/n't\b/g, ' not')
}

export function gradePractice(id, answers, solutions) {
  const result = {}
  const blocks = practiceSolutions(id, solutions)
  practices[id].parts.forEach((part, i) => {
    const { keys, strict, initial, initials, outerLetters } = blocks[i]
    keys.forEach((alternatives, j) => {
      if (!alternatives) return
      const qid = part.ids[j]
      const value = normalize(answers[qid] || '', strict)
      const ok = alternatives.some(answer => {
        const expected = normalize(answer, strict)
        if (expected === value) return true
        // Where the prompt supplies letters, accept only the missing portion as well.
        if (outerLetters) return expected.slice(1, -1) === value
        if (initials?.includes(j) && expected.split(' ').map(word => word.slice(1)).join(' ') === value) return true
        return !!initial && expected.slice(1).replace(/^[- ]/, '') === value
      })
      result[qid] = { ok, key: alternatives[0], alternatives }
    })
  })
  return result
}
