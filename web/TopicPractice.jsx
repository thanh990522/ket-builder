import React, { useState } from 'react'
import { BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Maximize2, X } from 'lucide-react'
import { Modal, pages } from './common'
import useMaterial from './useMaterial'
import './practice.css'

const showList = options => options?.length > 4 && !options.every(item => /^\d+$/.test(item))
const letter = i => String.fromCharCode(97 + i)
const label = no => /^\d/.test(no) ? 'Bài ' + no : no

function PictureSet({ images, attempt }) {
  const [current, setCurrent] = useState(null)
  const base = pages ? './data/practice/' : '/api/practice/' + attempt.id + '/'
  return (
    <div className="tp-pictures">
      {images.map((file, i) => (
        <button key={file} onClick={() => setCurrent(i)} aria-label={'Phóng to tranh ' + (i + 1)}>
          <img src={base + file} alt={'Tranh ' + (i + 1)} />
          <span>{images.length > 1 ? letter(i).toUpperCase() : 'Phóng to'} <Maximize2 size={14} /></span>
        </button>
      ))}
      {current !== null && (
        <Modal title={'Tranh ' + (current + 1)} wide close={() => setCurrent(null)}>
          <img src={base + images[current]} alt={'Tranh ' + (current + 1)} />
        </Modal>
      )}
    </div>
  )
}

function Field({ question, number, id, value, section, result, finished, change }) {
  const options = question.options || section.options
  const inline = !!section.text
  const selected = value.split(' + ')
  const sharedList = showList(section.options)
  const picker = options && !section.multi && (inline || sharedList || section.category)
  const compact = !inline && !question.manual && !section.long && section.no !== 'Get it right!' &&
    (section.category || (question.prompt.length <= 31 && (picker || !options || options.join('').length <= 11)))
  const input = {
    value, disabled: finished, 'aria-label': 'Câu ' + number,
    onChange: e => change(id, e.target.value),
  }
  function choose(option) {
    if (!section.multi) return change(id, value === option ? '' : option)
    const next = options.filter(x => x === option ? !selected.includes(x) : selected.includes(x))
    if (next.length <= section.multi) change(id, next.join(' + '))
  }
  const Tag = inline ? 'span' : 'div'
  return (
    <Tag id={'item-' + id} className={'tp-item ' + (inline ? 'tp-inline ' : compact ? 'tp-compact ' : '') +
      (result ? result.ok ? 'tp-ok' : 'tp-error' : '')}>
      <span className="tp-number">{number}</span>
      {!inline && question.prompt && (
        <span className={'tp-prompt' + (section.italic ? ' tp-italic' : '')} lang="en">
          {question.prompt.replaceAll('#', '______').split('*').map((s, i) => i % 2 ? <u key={i}>{s}</u> : s)}
        </span>
      )}
      {question.manual ? (
        <div className="tp-written">
          <textarea {...input} maxLength={4000} rows={3} placeholder="Viết câu trả lời của em…" />
        </div>
      ) : picker ? (
        <span className="tp-picker">
          <span lang={value ? 'en' : 'vi'} aria-hidden="true">
            {value && sharedList && letter(options.indexOf(value)) + ' · '}{value || 'Chọn…'}
          </span>
          {!finished && <ChevronDown size={15} />}
          <select {...input}>
            <option value="">Chọn…</option>
            {options.map((option, i) => (
              <option key={option} value={option}>{sharedList ? letter(i) + ' · ' : ''}{option}</option>
            ))}
          </select>
        </span>
      ) : options ? (
        <div className="tp-options">
          {options.map(option => (
            <button key={option} lang="en" disabled={finished ||
              (!!section.multi && !selected.includes(option) && selected.length === section.multi)}
              aria-pressed={selected.includes(option)}
              className={result?.key.split(' + ').includes(option) ? 'tp-answer' : ''}
              onClick={() => choose(option)}>
              {section.multi && selected.includes(option) && <Check size={16} />}{option}
            </button>
          ))}
        </div>
      ) : (
        <input {...input} spellCheck="false" autoComplete="off" autoCapitalize="off"
          className={section.long || section.no === 'Get it right!' ? 'tp-long' : ''}
          placeholder={inline ? '' : 'Nhập đáp án'} maxLength={450} />
      )}
      {result && <small className="tp-result">
        {result.ok ? <><Check size={16} />Đúng</> : (
          <><X size={16} />{value ? 'Sai' : 'Bỏ trống'} · {result.alternatives.join(' / ')}</>
        )}
        {section.track && finished && <button className="link"
          onClick={() => document.getElementById('hint-' + id)?.scrollIntoView({ block: 'center' })}>
          Xem trong lời thoại
        </button>}
      </small>}
    </Tag>
  )
}

export default function TopicPractice({ attempt, unit, parts, index, move, answers, change, answered,
  checks, checkExercise, busy, finish, player, transcript }) {
  const [material, loading] = useMaterial(attempt, 'practice', true)
  if (!material) return loading
  const section = material[index]
  const part = parts[index]
  const done = !!attempt.finished
  const results = done ? attempt.result : checks
  const { text, options, bank, context, images, legend, table } = section
  const manual = part.manual?.length === part.count
  const paired = section.questions.length >= 4 && !section.long && !section.track &&
    !section.multi && section.questions.every(q => q.prompt.length < 95 &&
      (q.options || options || []).every(option => option.length < 45))
  const checked = part.ids.filter(id => results[id])
  const sample = attempt.samples?.[index]
  function field(q, i) {
    const id = part.ids[i]
    const previous = section.useQuestionsFromPrevious && answers[parts[index - 1].ids[i]]?.trim()
    return <Field key={id} question={previous ? { ...q, prompt: previous } : q} number={i + 1} value={answers[id] || ''}
      {...{ id, section, change }} result={results[id]} finished={done} />
  }
  return (
    <section className="tp">
      <div className="between tp-title">
        <div>
          <span className="tp-eyebrow"><BookOpen size={16} /> Practice · {unit.skill} {unit.num}</span>
          <h2>{unit.name}</h2>
        </div>
        <small>{index + 1}/{parts.length} phần · Trang {part.page}</small>
      </div>
      <div className="tp-tabs">
        {parts.map((p, i) => {
          const miss = p.ids.some(id => results[id]?.ok === false)
          return (
            <button key={p.num} aria-pressed={i === index} onClick={() => move(i)} disabled={busy}>
              {label(p.no)}
              {miss ? <X size={15} /> : p.ids.every(answered) ? <CircleCheck size={15} /> :
                <span>{p.ids.filter(answered).length}/{p.count}</span>}
            </button>
          )
        })}
      </div>
      <article key={index} className="panel tp-sheet">
        <div className="tp-heading">
          <div className="between">
            <strong>{label(part.no)}{part.shared && ' · Ôn chung ' + unit.skill + ' ' + unit.num}</strong>
            <small>{part.ids.filter(answered).length}/{part.count} câu</small>
          </div>
          <p lang="en">{section.instruction}</p>
          {!!part.manual?.length && <small>{pages ? 'Tự luận · Không tự chấm' : 'Tự luận · Giáo viên nhận xét'}</small>}
          {section.initial && <small>Nhập cả từ hoặc phần còn thiếu sau chữ cái gợi ý.</small>}
          {section.multi && <small>Chọn {section.multi} đáp án cho mỗi câu. Bấm lại để bỏ chọn.</small>}
          {section.strict && <small>Chú ý chữ hoa, dấu câu và dấu nháy đơn.</small>}
          {legend && <p className="tp-legend" lang="en">{legend}</p>}
        </div>
        {player && <div className="tp-listen">{player}{transcript}</div>}
        {context && <p className="tp-context" lang="en">{context}</p>}
        {images && <PictureSet {...{ images, attempt }} />}
        {table && <div className="tp-table" tabIndex={0}>
          <table lang="en"><tbody>{table.map((row, i) => (
            <tr key={i}>{row.map((cell, j) => i && j ? <td key={j}>{cell}</td> : <th key={j}>{cell}</th>)}</tr>
          ))}</tbody></table>
        </div>}
        {!!bank && <div className="tp-bank" lang="en">{bank.map(w => <b key={w}>{w}</b>)}</div>}
        {section.showGroupsFromPrevious && <div className="tp-context" lang="en">
          {material[index - 1].options.map(verb => (
            <div key={verb}><b>{verb}</b> · {material[index - 1].questions
              .filter((_, i) => answers[parts[index - 1].ids[i]] === verb)
              .map(q => q.prompt).join(', ') || '…'}</div>
          ))}
        </div>}
        {showList(options) && (
          <details className="tp-wordlist" open>
            <summary>{options.length} lựa chọn</summary>
            <div className="tp-list" lang="en">
              {options.map((word, i) => <span key={word}><b>{letter(i)}</b> {word}</span>)}
            </div>
          </details>
        )}
        {text ? (
          <div className="tp-passage" lang="en">{text.split('#').map((piece, i) => (
            <React.Fragment key={i}>{i > 0 && field(section.questions[i - 1], i - 1)}{piece}</React.Fragment>
          ))}</div>
        ) : <div className={'tp-rows' + (paired ? ' tp-paired' : '')}>{section.questions.map(field)}</div>}
        {sample && <aside className="tp-context"><strong>Gợi ý từ sách</strong><p lang="en">{sample}</p></aside>}
        <div className="between tp-check">
          <span role="status">
            {!!checked.length && <b>{checked.filter(id => results[id].ok).length}/{checked.length} câu đúng</b>}
            {manual && 'Phần tự luận'}
          </span>
          {!done && !manual && <button className="soft" disabled={busy} onClick={checkExercise}>
            <CircleCheck size={16} /> Kiểm tra phần này
          </button>}
        </div>
      </article>
      <div className="between pager">
        <button className="soft" disabled={!index || busy} onClick={() => move(index - 1)}>
          <ChevronLeft size={16} /> Trước
        </button>
        {index + 1 < parts.length ? (
          <button className="primary" disabled={busy} onClick={() => move(index + 1)}>
            Tiếp theo <ChevronRight size={16} />
          </button>
        ) : <button className="primary" disabled={busy} onClick={finish}>{done ? 'Hoàn tất' : 'Nộp bài'}</button>}
      </div>
    </section>
  )
}
