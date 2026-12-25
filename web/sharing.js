// The last practice test that comes from a pack file.
const lastTest = 19

// Only assignment settings go into the fragment. Answers and recordings stay on this device.
export function homeworkURL(task, base) {
  const link = new URL(base)
  link.search = ''
  const { id, title, test, skill, minutes, deadline } = task
  link.hash = new URLSearchParams({ homework: id, title, test, skill, minutes, deadline: deadline || '' })
  return link.href
}

export function parseHomework(hash) {
  if (!hash.startsWith('#homework=')) return null
  const params = new URLSearchParams(hash.slice(1))
  const title = params.get('title')?.trim()
  const id = params.get('homework')
  const test = Number(params.get('test'))
  const skill = params.get('skill')
  const minutes = Number(params.get('minutes'))
  const deadline = params.get('deadline') ? Number(params.get('deadline')) : null
  if (
    !/^[a-f0-9]{32}$/.test(id) || !title || title.length > 120 ||
    !Number.isInteger(test) || test < 1 || test > lastTest ||
    !['Reading', 'Writing', 'Listening', 'Speaking', 'all'].includes(skill) ||
    !Number.isInteger(minutes) || minutes < 1 || minutes > 240 ||
    (deadline !== null && (!Number.isSafeInteger(deadline) || deadline <= 0 || deadline > 8640000000000000))
  ) throw new Error('Liên kết Homework không hợp lệ. Hãy kiểm tra lại liên kết được gửi.')
  return { id, kind: 'homework', open: true, title, test, skill, minutes, deadline }
}

export function reportCSV(attempt, parts) {
  // Escape untrusted fields, including spreadsheet formulas preceded by whitespace.
  function cell(value) {
    let text = String(value ?? '')
    if (/^\s*[=+@-]/.test(text) || /^[\r\n\t]/.test(text)) text = "'" + text
    return '"' + text.replaceAll('"', '""') + '"'
  }
  const rows = [
    ...(attempt.name ? [['Người học', attempt.name]] : []),
    ['Bài', attempt.title],
    ['Nộp lúc (giờ Việt Nam)', new Date(attempt.finished).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })],
    ['Số câu đúng', attempt.correct, 'Tổng câu tự chấm', attempt.total],
    ['Kỹ năng', 'Phần', 'Câu', 'Bài làm', 'Đáp án', 'Kết quả'],
  ]
  for (const part of parts) {
    for (const id of part.ids) {
      const result = attempt.result[id]
      const answer = attempt.answers[id] || ''
      rows.push([part.skill, part.no || part.num, id.split('_')[1] || id.slice(1), answer,
        result?.alternatives?.join(' / ') || result?.key,
        result ? (result.ok ? 'Đúng' : answer ? 'Sai' : 'Bỏ trống') : 'Tự luận'])
    }
  }
  return '\uFEFF' + rows.map(row => row.map(cell).join(',')).join('\r\n')
}
