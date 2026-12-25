import test from 'node:test'
import assert from 'node:assert/strict'
import { vocabulary as levels, cardIds, partsOfSpeech, validWordChange, exampleIndex } from '../data/vocabulary.js'
import { learningProgress } from '../web/learning.js'

const vocabulary = levels.KET

test('Appendix 3 includes every printed topic and entry on pages 20–28', () => {
  const counts = [24,32,12,32,22,44,71,39,91,59,34,52,18,72,37,19,22,17,35,64,37,44,88,18,66]
  assert.deepEqual(vocabulary.map(t => new Set(t.cards.map(c => c.source)).size), counts)
  assert.deepEqual(vocabulary.map(t => t.page), [20,20,20,20,21,21,21,22,22,23,23,23,24,24,24,25,25,25,25,26,26,26,27,27,28])
  const all = vocabulary.flatMap(t => t.cards)
  assert.equal(new Set(all.map(c => c.id)).size, 1100)
  assert.ok(all.every(c => cardIds.has(c.id)))
  assert.equal(all.length, 1100)
  const from = source => all.filter(c => c.source === source)
  assert.equal(from('January - December').length, 12)
  assert.equal(from('Monday - Sunday').length, 7)
  assert.deepEqual(from('explore(er)').map(c => c.term), ['explore', 'explorer'])
  assert.equal(learningProgress([], [], 1, 550).words.total, all.length)
  assert.equal(learningProgress([], [], 1, 550).words.percent, 50)
  assert.equal(learningProgress([], [], 1, 550).overall.count, 0)
})

test('cards have IPA, a word class, a gloss and an example using the term', () => {
  for (const { cards } of Object.values(levels).flat()) {
    for (const c of cards) {
      assert.match(c.ipa, /^[a-zəθæɔɜɒɪʊɑɡʒʃˈˌːð ŋʌ]+$/u, c.id)
      assert.ok(partsOfSpeech[c.pos], c.id)
      assert.ok(c.vi.trim().length > 0, c.id)
      assert.ok(exampleIndex(c) >= 0, c.id)
      assert.match(c.example, /[.?!]$/, c.id)
      assert.ok(validWordChange({ card: c.id, known: true }))
    }
  }
  assert.ok(!validWordChange({ card: 'Appliances/camera', known: 'false' }))
  assert.ok(!validWordChange({ card: 'Appliances/unlisted', known: true }))
  const meanings = vocabulary.flatMap(t => t.cards).filter(c => c.term === 'coach').map(c => c.vi)
  assert.ok(meanings.includes('huấn luyện viên') && meanings.includes('xe khách đường dài'))
})
