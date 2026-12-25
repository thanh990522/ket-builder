import ket from './vocabulary.json' with { type: 'json' }
import pet from './pet/vocabulary.json' with { type: 'json' }

export const partsOfSpeech = {
  n: 'Danh từ', v: 'Động từ', a: 'Tính từ', adv: 'Trạng từ', int: 'Thán từ',
  prep: 'Giới từ', pv: 'Cụm động từ', vp: 'Cụm động từ', phr: 'Cụm từ',
  nv: 'Danh từ / Động từ', na: 'Danh từ / Tính từ', va: 'Động từ / Tính từ', av: 'Tính từ / Động từ',
}

// The same spelling can mean something different in another topic (e.g. coach).
const number = (topics, prefix) => topics.map(topic => ({
  ...topic,
  cards: topic.cards.map(card => ({ ...card, id: prefix + topic.title + '/' + card.term })),
}))
export const vocabulary = { KET: number(ket, ''), PET: number(pet, 'PET/') }
export const cardIds = new Set(Object.values(vocabulary).flat().flatMap(topic => topic.cards.map(card => card.id)))

export function validWordChange(change) {
  return cardIds.has(change?.card) && typeof change.known === 'boolean'
}

// Avoid highlighting the letters in "hear" instead of the noun "ear".
export function exampleIndex({ example, term }) {
  const text = example.toLowerCase()
  const word = term.toLowerCase()
  let at = text.indexOf(word)
  while (at >= 0 && (/[a-z]/.test(text.charAt(at - 1)) || /[a-z]/.test(text.charAt(at + word.length)))) {
    at = text.indexOf(word, at + 1)
  }
  return at
}
