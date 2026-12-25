import React, { useState } from 'react'
import { BookOpenText, FileText, ListChecks, Maximize2 } from 'lucide-react'
import { Modal, pages } from './common'
import { Flow, Turner, WorkFoot, useFlow, useNarrow } from './flow'
import { WorkBrief, WorkNav } from './Bench'
import { Bank, Blank, Choices, Gap, Lines, Pick, Q } from './fields'
import { CheckButton, partState } from './Marking'
import { topicArt } from './Booster'
import { topics } from '../data/booster'
import useMaterial from './useMaterial'

const letter = i => String.fromCharCode(97 + i)
const name = no => /^\d/.test(no) ? 'Bài ' + no : no
// Long or numerous options are listed once and chosen by letter.
const listed = options => options?.length > 4 && !options.every(item => /^\d+$/.test(item))
const underline = text => text.split('*').map((s, i) => i % 2 ? <u key={i}>{s}</u> : s)

// Where the first letter of a missing word is given, it moves into the gap: [text before it, letter].
const splitGaps = (line, initial) => line.split('#').map((piece, i, all) => {
  const at = initial && i + 1 < all.length ? piece.search(/\b[a-z] ?$/i) : -1
  return at < 0 ? [piece, ''] : [piece.slice(0, at), piece.slice(at).trim()]
})

function Pictures({ images, attempt }) {
  const [current, setCurrent] = useState(null)
  const base = pages ? './data/practice/' : '/api/practice/' + attempt.id + '/'
  return (
    <div className={'figures n' + images.length}>
      {images.map((file, i) => (
        <button key={file} onClick={() => setCurrent(i)} aria-label={'Phóng to tranh ' + (i + 1)}>
          <img src={base + file} alt={'Tranh ' + (i + 1)} />
          <span>{images.length > 1 && <b>{letter(i).toUpperCase()}</b>}<Maximize2 size={14} /></span>
        </button>
      ))}
      {current !== null && (
        <Modal title={'Tranh ' + (current + 1)} wide close={() => setCurrent(null)}>
          <div className="enlarged n1"><figure><img src={base + images[current]} alt={'Tranh ' + (current + 1)} /></figure></div>
        </Modal>
      )}
    </div>
  )
}

function Field({ question, number, id, section, value, result, change, finished, inline, lead, showHint }) {
  const { prompt = '', manual } = question
  const options = question.options || section.options
  const { multi, join = ', ' } = section
  const shared = !question.options && listed(section.options)
  const label = 'Câu ' + number
  const field = { value, result, disabled: finished, 'aria-label': label }
  const set = x => change(id, x)
  const keys = result?.alternatives
  const long = section.long || section.no === 'Get it right!'
  const gaps = prompt.split('#').length - 1
  const short = options && !multi && options.length < 5 && options.join('').length <= 36
  const essay = section.questions.length === 1
  const control = manual ? <Lines rows={essay ? 10 : 2} className={essay ? 'essay' : ''} value={value} change={set} disabled={finished} maxLength={4000}
      aria-label={label} lang="en" spellCheck="false" placeholder="Viết câu trả lời của em…" />
    : !options ? <Blank {...field} size={long ? 34 : 12} limit={34} change={set} />
    : !multi && (shared || inline || (section.category && !short)) ? <Pick {...field} change={set}
        options={options.map((x, i) => [x, (shared ? letter(i) + ' · ' : '') + x])} />
    : <Choices {...{ options, value, result, label }} change={set} limit={multi} disabled={finished} />
  if (inline) return <Gap {...{ id, number }}>{lead}{control}</Gap>
  // A small control stands in the gap itself, so the sentence can be read through.
  const inside = gaps === 1 && !manual && !long && (!options || shared || short)
  const boxes = gaps > 1 && !options && !manual
  const list = value.includes(join) ? value.split(join) : [value, '']
  const shares = keys?.map(k => k.split(join)).filter(k => k.length === gaps)
  return (
    <Q {...{ id, number, result }}>
      {prompt && <span className={'q-text' + (section.italic ? ' italic' : '')} lang="en">
        {prompt.split('#').map((piece, i) => (
          <React.Fragment key={i}>
            {i > 0 && (inside ? control : !boxes ? '……' : (
              <Blank value={list[i - 1] || ''} keys={[...new Set(shares?.map(k => k[i - 1]))]} result={result} size={6}
                disabled={finished} aria-label={label + ', ô ' + i} change={x => {
                  const next = [...list]
                  next[i - 1] = x.replaceAll(',', '')
                  set(next.some(v => v.trim()) ? next.join(join) : '')
                }} />
            ))}
            {underline(piece)}
          </React.Fragment>
        ))}
      </span>}
      {!inside && !boxes && control}
      {section.track && finished && result && (
        <button className="link" onClick={() => showHint(id)}><FileText size={14} />Lời thoại</button>
      )}
    </Q>
  )
}

function Transcript({ script, part, target }) {
  let start = 0
  const blocks = []
  script.hints.forEach((hint, i) => {
    const where = script.text.indexOf(hint, start)
    if (where < 0) return
    const id = part.ids[i]
    blocks.push(script.text.slice(start, where),
      <mark key={i} id={'hint-' + id} className={target === id ? 'target' : ''}><b>{i + 1}</b> {hint}</mark>)
    start = where + hint.length
  })
  return <article className="transcript" lang="en"><h2 lang="vi">Lời thoại · Track {part.track}</h2>{blocks}{script.text.slice(start)}</article>
}

function Sheet({ section, part, parts, index, attempt, material, answers, results, change, narrow, brief, list, busy,
  check, first, last, back, next }) {
  const main = useFlow(), aside = useFlow()
  const [side, setSide] = useState('main')
  const [target, setTarget] = useState(null)
  const finished = !!attempt.finished
  const { text, context, images, table } = section
  const script = part.track && attempt.script
  const reading = context?.length > 400
  const left = script ? <Transcript {...{ script, part, target }} /> : reading &&
    <article className="reading" lang="en">{context.split('\n').map((line, i) => <p key={i}>{line}</p>)}</article>
  const flow = narrow && left && side === 'text' ? aside : main
  React.useEffect(() => {
    if (target) aside.show(document.getElementById('hint-' + target))
  }, [target, side])
  function showHint(id) {
    setTarget(id)
    setSide('text')
  }
  function field(question, i, inline, lead) {
    const id = part.ids[i]
    const previous = section.useQuestionsFromPrevious && answers[parts[index - 1].ids[i]]?.trim()
    return <Field key={id} {...{ id, section, change, finished, inline, lead, showHint }} number={i + 1}
      question={previous ? { ...question, prompt: previous } : question} value={answers[id] || ''} result={results[id]} />
  }
  const sample = attempt.samples?.[index]
  const marked = part.ids.filter(id => results[id]).length
  const longest = Math.max(0, ...section.questions.map(q => (q.prompt || '').length))
  const compact = !text && !section.long && longest < 24 && !part.manual?.length && !listed(section.options)
  const essay = section.questions.length === 1 && section.questions[0].manual
  const col = text ? 29 : essay ? 40 : compact ? 14 : longest > 110 ? 25 : 22
  const tab = (id, label, Icon) => <button aria-pressed={side === id} onClick={() => setSide(id)}><Icon size={16} />{label}</button>
  return (
    <>
      <main className={'work-sheet' + (left ? ' split' : '')} data-side={left ? side : undefined}>
        {narrow && left && <div className="switch">
          {tab('text', script ? 'Lời thoại' : 'Bài đọc', BookOpenText)}{tab('main', 'Câu hỏi', ListChecks)}
        </div>}
        {left && <div className="pane-text"><Flow flow={aside} style={{ '--col': '25em' }}>{left}</Flow>
          {!narrow && <Turner flow={aside} />}</div>}
        <Flow flow={main} refit={[finished, marked > 0].join()} style={{ '--col': col + 'em' }}>
          {narrow && brief}
          {context && !reading && <p className="context" lang="en">{context}</p>}
          {images && <Pictures {...{ images, attempt }} />}
          {table && <table className="price-table" lang="en"><tbody>{table.map((row, i) => (
            <tr key={i}>{row.map((cell, j) => i && j ? <td key={j}>{cell}</td> : <th key={j}>{cell}</th>)}</tr>
          ))}</tbody></table>}
          {section.showGroupsFromPrevious && <div className="context" lang="en">
            {material[index - 1].options.map(verb => (
              <div key={verb}><b>{verb}</b> · {material[index - 1].questions
                .filter((_, i) => answers[parts[index - 1].ids[i]] === verb)
                .map(q => q.prompt).join(', ') || '…'}</div>
            ))}
          </div>}
          {text ? <article className="reading cloze" lang="en">{(() => {
            let n = 0
            return text.split('\n').filter(x => x.trim()).map((line, k) => (
              <p key={k}>{splitGaps(line, section.initial).map(([piece], i, all) => (
                <React.Fragment key={i}>{i > 0 && field(section.questions[n], n++, true, all[i - 1][1])}{piece}</React.Fragment>
              ))}</p>
            ))
          })()}</article> : section.questions.map((q, i) => field(q, i))}
          {list}
          {sample && <aside className="sample"><strong>Gợi ý từ sách</strong><p lang="en">{sample}</p></aside>}
        </Flow>
      </main>
      <WorkFoot flow={flow} {...{ first, back, next, busy }} label={last ? (finished ? 'Hoàn tất' : 'Nộp bài') : 'Phần tiếp'}>
        <CheckButton part={{ ...part, manual: part.manual?.length === part.count }} check={check}
          {...{ results, finished, busy, flow }} />
      </WorkFoot>
    </>
  )
}

export default function TopicPractice(props) {
  const { attempt, unit, parts, index, move, answered, answers, results, busy, finish, player } = props
  const [material, loading] = useMaterial(attempt, 'practice', true)
  const narrow = useNarrow()
  if (!material) return <main className="work-sheet">{loading}</main>
  const section = material[index]
  const part = parts[index]
  const finished = !!attempt.finished
  const { options, bank, legend } = section
  const used = new Set(part.ids.map(id => answers[id]))
  const list = listed(options) &&
    <Bank words={options} letters={options.map((_, i) => letter(i))} ids={options} used={used} />
  // Whole sentences to choose from need the width of the sheet.
  const beside = list && !narrow && options.join('').length > 250
  const last = index === parts.length - 1
  const groups = [{ items: parts.map((p, at) => ({
    at, text: name(p.no), title: name(p.no), state: partState({ ...p, manual: false }, results, answered, finished),
  })) }]
  const brief = (
    <div className="brief">
      <small className="eyebrow">{name(part.no)} · {part.ids.filter(answered).length}/{part.count} câu · Trang {part.page}</small>
      <h2 lang="en">{section.instruction}</h2>
      {part.shared && <p>Ôn chung cho {unit.skill} {unit.num}.</p>}
      {!!part.manual?.length && <p>{pages ? 'Câu tự luận không tự chấm.' : 'Giáo viên nhận xét câu tự luận.'}</p>}
      {section.initial && <p>Nhập cả từ hoặc phần còn thiếu sau chữ cái gợi ý.</p>}
      {section.multi && <p>Chọn {section.multi} đáp án cho mỗi câu. Bấm lại để bỏ chọn.</p>}
      {section.strict && <p>Chú ý chữ hoa, dấu câu và dấu nháy đơn.</p>}
      {legend && <p className="legend" lang="en">{legend}</p>}
      {!!bank && <Bank words={bank} />}
      {!beside && list}
    </div>
  )
  return (
    <>
      <WorkNav {...{ groups, index, move, brief }} disabled={busy} />
      <div className="work-tools">{player}</div>
      {!narrow && <WorkBrief watch={[index, finished]} art={topicArt[topics.indexOf(unit.topic)]}>{brief}</WorkBrief>}
      <Sheet key={index} {...props} {...{ section, part, material, narrow, brief }} list={beside && list} first={!index} last={last}
        back={() => move(index - 1)} next={() => (last ? finish() : move(index + 1))} />
    </>
  )
}
