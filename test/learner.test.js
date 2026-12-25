import test from 'node:test'
import assert from 'node:assert/strict'
import { learnerName } from '../data/learner.js'
import { boosters } from '../data/booster.js'
import { lessons } from '../data/grammar.js'
import { practiceId } from '../data/practice.js'
import { levelOf } from '../data/levels.js'
import { learningProgress } from '../web/learning.js'
import { changeLearner, learnerList, learningKey } from '../web/progress.js'

const every = [
  ...Object.entries(lessons).map(([id, { id: lesson }]) => ({ kind: 'lesson', id: Number(id), lesson })),
  ...Object.values(boosters).map(({ id }) => ({ kind: 'booster', id })),
]
const course = every.filter(a => levelOf(a) === 'KET')
const grammar = course.filter(a => a.kind === 'lesson')
const units = course.filter(a => a.kind === 'booster')
const tests = Array.from({ length: 8 }, (_, i) => ({ kind: 'test', id: i + 1 }))
const activities = [...grammar, ...units, ...tests, { kind: 'lesson', id: 119 }]
const submitted = activity => ({ activity, finished: 10 })

test('naming, switching and renaming preserve the original key and isolate progress', () => {
  const initial = learnerList()
  const first = changeLearner(initial, 1, { action: 'rename', name: '  Hà    Anh  ' })
  assert.equal(first.people[0].name, 'Hà Anh')
  assert.equal(learningKey(first.active), 'learning')
  assert.throws(() => changeLearner(first, 1, { action: 'add', name: 'hà anh'.normalize('NFD') }))
  const added = changeLearner(first, 1, { action: 'add', name: 'Bình' }, () => 'abc')
  assert.notEqual(learningKey(added.active), 'learning')
  assert.equal(first.people.length, 1)
  const renamed = changeLearner(added, 'abc', { action: 'rename', name: 'An Bình' })
  assert.equal(learningKey(renamed.active), learningKey(added.active))
  assert.throws(() => changeLearner(renamed, 'abc', { action: 'switch', id: 'unknown' }))
  assert.equal(changeLearner(renamed, 'abc', { action: 'switch', id: 1 }).active, 1)
  assert.deepEqual(renamed.people.map(p => p.name), ['Hà Anh', 'An Bình'])
  for (const invalid of [null, ' ', {}, '!', 'x'.repeat(61)]) assert.throws(() => learnerName(invalid))
})

test('completion counts distinct submissions and pairs matching Booster pages', () => {
  const progress = attempts => learningProgress(attempts, activities, 1)
  assert.deepEqual(progress([]).overall, { count: 0, total: 60, percent: 0 })
  const trials = [
    submitted(101), submitted(101), { activity: 101 }, { activity: 102 },
    submitted(119), submitted(practiceId(12)), submitted(-14),
  ]
  const partial = progress(trials)
  assert.deepEqual(partial.overall, { count: 1, total: 60, percent: 1.7 })
  assert.equal(partial.inProgress, 3)
  assert.equal(partial.grammar.total, 18)
  assert.equal(partial.booster.count, 0)
  assert.equal(partial.practice.count, 1)
  assert.equal(partial.exam.count, 1)
  const pair = progress([...trials, submitted(-12), submitted(-12)])
  assert.deepEqual(pair.overall, { count: 2, total: 60, percent: 3.3 })
  assert.equal(pair.inProgress, 2)
  const complete = progress([...grammar.map(a => submitted(a.id)),
    ...units.flatMap(a => [submitted(a.id), submitted(practiceId(-a.id))])])
  assert.deepEqual(complete.overall, { count: 60, total: 60, percent: 100 })
  assert.equal(complete.inProgress, 0)
})

test('tests, assigned homework and accuracy stay separate from course completion', () => {
  const tasks = [null, 1, 2].map((student, i) => ({ id: 120 + i, kind: 'homework', student }))
  const attempt = (id, skill) => ({ ...submitted(id), kind: 'test', skill })
  const results = [
    attempt(1, 'all'), attempt(1, 'Reading'), attempt(2, 'Reading'),
    ...['Reading', 'Writing', 'Listening', 'Speaking'].map(skill => attempt(3, skill)),
    { ...submitted(121), correct: 4, total: 5 }, { ...submitted(121), correct: 3, total: 5 },
    { activity: 120, correct: 1, total: 10 },
  ]
  const stats = learningProgress(results, [...activities, ...tasks], 1)
  assert.deepEqual(stats.tests, { count: 2, total: 8, percent: 25 })
  assert.deepEqual(stats.homework, { count: 1, total: 2, percent: 50 })
  assert.deepEqual(stats.accuracy, { count: 7, total: 10, percent: 70 })
  assert.equal(stats.overall.count, 0)
  assert.equal(stats.inProgress, 0)
})

test('PET progress counts its own 30 lessons, 45 worksheets, 3 tests and words', () => {
  const pet = every.filter(a => levelOf(a) === 'PET')
  const activities = [...pet, ...[9, 10, 11].map(test => ({ kind: 'test', id: -4992 - test, test }))]
  const empty = learningProgress([], activities, 1, 0, 'PET')
  assert.deepEqual([empty.overall.total, empty.grammar.total, empty.booster.total], [75, 30, 45])
  assert.deepEqual([empty.tests.total, empty.words.total], [3, 1959])
  const trials = pet.flatMap(a => [submitted(a.id), ...(a.kind === 'booster' ? [submitted(practiceId(-a.id))] : [])])
  const full = learningProgress([...trials, { ...submitted(-5002), kind: 'test', skill: 'all' }], activities, 1, 1959, 'PET')
  assert.equal(full.overall.percent, 100)
  assert.deepEqual([full.tests.count, full.words.percent], [1, 100])
})
