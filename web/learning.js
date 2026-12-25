import { practiceId } from '../data/practice.js'
import { levels } from '../data/levels.js'

export const examSkills = ['Reading', 'Writing', 'Listening', 'Speaking']
export function doneSkills(attempts) {
  return new Set(attempts.filter(a => a.finished).flatMap(a => a.skill === 'all' ? examSkills : [a.skill]))
}

function fraction(count, total) {
  return { count, total, percent: total ? Math.round(1000 * count / total) / 10 : 0 }
}

// Both lists hold one level only. Count a lesson once across retakes.
// An unfinished retake cannot undo a submission.
export function learningProgress(attempts, activities, studentId, wordCount = 0, level = 'KET') {
  const assignments = activities.filter(a => a.kind === 'homework' && (!a.student || a.student === studentId))
  const grammar = activities.filter(a => a.kind === 'lesson' && a.lesson)
  const units = activities.filter(a => a.kind === 'booster')
  const tests = activities.filter(a => a.kind === 'test')
  const submitted = attempts.filter(a => a.finished)
  const started = new Set(attempts.map(a => a.activity))
  const done = new Set(submitted.map(a => a.activity))
  const completed = list => list.filter(item => done.has(item.id)).length
  const grammarDone = completed(grammar)
  const practiceDone = units.filter(a => done.has(practiceId(-a.id))).length
  const boosterDone = units.filter(a => done.has(a.id) && done.has(practiceId(-a.id))).length
  const opened = grammar.filter(a => started.has(a.id)).length +
    units.filter(a => started.has(a.id) || started.has(practiceId(-a.id))).length
  const fullTests = tests.filter(t => doneSkills(submitted.filter(a => a.kind === 'test' && a.activity === t.id)).size === examSkills.length)
  const sum = key => submitted.reduce((n, a) => n + (a[key] || 0), 0)
  const overall = fraction(grammarDone + boosterDone, grammar.length + units.length)
  return {
    overall, inProgress: opened - overall.count,
    grammar: fraction(grammarDone, grammar.length),
    booster: fraction(boosterDone, units.length),
    practice: fraction(practiceDone, units.length),
    exam: fraction(completed(units), units.length),
    // Verified against the full deck in vocabulary.test.js, without loading it on the home page.
    words: fraction(wordCount, levels[level].words),
    tests: fraction(fullTests.length, tests.length),
    homework: fraction(completed(assignments), assignments.length),
    accuracy: fraction(sum('correct'), sum('total')),
  }
}
