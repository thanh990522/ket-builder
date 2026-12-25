import React, { useEffect, useState } from 'react'
import { practices } from '../data/practice'
import { boosters, testParts } from '../data/booster'
import { packPapers } from '../data/pack'
import { packs, openPack } from './packs'
import { api, pages } from './common'

// Only request the answer material in review mode. The classroom server enforces submission.
export default function useMaterial(attempt, name, enabled) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)
  useEffect(() => {
    if (!enabled || data) return
    let active = true
    async function load() {
      if (!pages) return api('material/' + attempt.id + '/' + name)
      const read = async (file) => {
        const res = await fetch('./data/' + file)
        if (!res.ok) throw new Error('Không tải được nội dung bài học.')
        return res.json()
      }
      const { activity, test, book } = attempt
      if (name === 'practice') return (await Promise.all(practices[activity].files.map(read))).flat()
      if (name === 'booster') return read(boosters[activity].paper)
      // A PET test is a list of papers, one for each part.
      if (test > 11) {
        await openPack(test)
        return packPapers(packs.get(test), attempt.skill)
      }
      if (test > 8) return Promise.all(testParts(test, attempt.skill).map(({ unit }) => read(unit.paper)))
      if (name === 'collins') return read('collins/' + test + '/paper.json')
      return read((book.level === 'PET' ? 'pet/' : '') + name + '/' + book.id + '.json')
    }
    setError('')
    load().then((value) => {
      if (active) setData(value)
    }).catch((e) => {
      if (active) setError(e.message)
    })
    return () => { active = false }
  }, [enabled, name, attempt.id, reload, data])
  return [data, error ? (
    <p role="alert">{error} <button className="link" onClick={() => setReload(reload + 1)}>Thử lại</button></p>
  ) : <p role="status">Đang tải…</p>]
}
