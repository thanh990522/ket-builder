import { boosters, normalizeBoosterAnswer } from './booster.js'
import { matches } from './grammar.js'
import ket from './practice/catalog.json' with { type: 'json' }
import pet from './pet/practice/catalog.json' with { type: 'json' }

// Separate attempts keep the new work out of previously submitted Exam task scores.
// Worksheet files use the printed start page. 200–213 are the 14 shared part reviews of KET.
// The PET worksheets are kept under 3000 + page.
export const practices = {}
export const practiceId = page => -1000 - page
for (const { id: booster, level, page, skill, title, group, topic } of Object.values(boosters)) {
  const id = practiceId(-booster)
  const review = level === 'KET' ? 200 + group : undefined
  const own = level === 'KET' ? ket[page] : pet[-booster]
  const parts = [...own, ...(review ? ket[review] : [])].map((section, i) => ({
    ...section,
    skill: 'Practice',
    num: i + 1,
    shared: i === own.length,
    ids: Array.from({ length: section.count }, (_, j) => 'P' + (i + 1) + '_' + (j + 1)),
  }))
  const track = parts.find(part => part.track)?.track
  practices[id] = {
    id, level, booster, title: title + ' · Practice', skill, page, review, track, topic, parts,
    audio: track && boosters[booster].audio,
    files: review ? [page, review].map(n => 'practice/' + n + '.json') : ['pet/practice/' + page + '.json'],
  }
}

export function practiceSolutions(id, solutions) {
  const { booster, review } = practices[id]
  return [...solutions[-booster], ...(review ? solutions[review] : [])]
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
  const { level, parts } = practices[id]
  parts.forEach((part, i) => {
    const { keys, strict, initial, initials, outerLetters } = blocks[i]
    keys.forEach((alternatives, j) => {
      if (!alternatives) return
      const qid = part.ids[j]
      const value = normalize(answers[qid] || '', strict)
      const ok = alternatives.some(answer => {
        const expected = normalize(answer, strict)
        if (expected === value || (level === 'PET' && !strict && matches(answer, answers[qid] || ''))) return true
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
