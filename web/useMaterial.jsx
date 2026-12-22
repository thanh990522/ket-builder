import React, { useEffect, useState } from 'react'
import { practices } from '../data/practice'
import { api, pages } from './common'

// Only request the answer material in review mode. The classroom server enforces submission.
export default function useMaterial(attempt, name, enabled) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)
  const lesson = attempt.book?.id
  useEffect(() => {
    if (!enabled || data) return
    let active = true
    async function load() {
      if (!pages) return api('material/' + attempt.id + '/' + name)
      if (name === 'practice') {
        const { page, review } = practices[attempt.activity]
        const files = await Promise.all([page, review].map(async n => {
          const response = await fetch('./data/practice/' + n + '.json')
          if (!response.ok) throw new Error('Không tải được bài tập.')
          return response.json()
        }))
        return files.flat()
      }
      const path = name === 'booster' ? 'booster/' + (-attempt.activity) + '/paper'
        : name === 'collins' ? 'collins/' + attempt.test + '/paper' : name + '/' + lesson
      const res = await fetch('./data/' + path + '.json')
      if (!res.ok) throw new Error('Không tải được nội dung bài học.')
      return res.json()
    }
    setError('')
    load().then((value) => {
      if (active) setData(value)
    }).catch((e) => {
      if (active) setError(e.message)
    })
    return () => { active = false }
  }, [enabled, name, lesson, attempt.test, attempt.activity, attempt.id, reload, data])
  return [data, error ? (
    <p role="alert">{error} <button className="link" onClick={() => setReload(reload + 1)}>Thử lại</button></p>
  ) : <p role="status">Đang tải…</p>]
}
