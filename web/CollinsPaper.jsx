import React, { useState } from 'react'
import { BookA, BookOpenText, FileText, ListChecks, Lightbulb, Maximize2 } from 'lucide-react'
import { Modal, pages } from './common'
import { Flow, Paged, Turner, WorkFoot, useFlow, useNarrow } from './flow'
import { WorkBrief, WorkNav } from './Bench'
import { Bank, Blank, Choices, Gap, Lines, Pick, Q } from './fields'
import { partState } from './Marking'
import { Warmup } from './Warmup'
import Recorder from './Recorder'
import useMaterial from './useMaterial'
import { composePet, numberOf, petInstructions, petRange, rich, typeOf } from './petTasks'
import { levelOf } from '../data/levels'

const letters = 'ABCDEFGH'
const instructions = {
  R5: 'For each question, write the correct answer. Write one word for each gap.',
  W6: 'Write 25 words or more.',
  W7: 'Look at the three pictures. Write the story shown in the pictures. Write 35 words or more.',
  L2: 'For each question, write the correct answer in the gap. Write one word or a number or a date or a time.',
  S1: 'You are Candidate B. Answer the examiner’s questions.',
  S2: 'You are Candidate B. Look at the pictures and talk about them.',
}
const skillArt = { Reading: '📖', Writing: '✍️', Listening: '🎧', Speaking: '🎤', Practice: '🎧' }
const skills = Object.keys(skillArt).slice(0, 4)
const words = (text) => text.trim().split(/\s+/).filter(Boolean).length
// The text of these parts comes before its questions.
const textFirst = (part) => ['R2', 'R3'].includes(typeOf(part))

function Figures({ sources, label, zoom, story }) {
  return (
    <div className={'figures n' + sources.length + (story ? ' story' : '')}>
      {sources.map((src, i) => (
        <button key={src} onClick={() => zoom(sources, label, sources.map((_, k) => k + 1))} aria-label={'Phóng to ' + label + ' ' + (i + 1)}>
          <img src={src} alt={label + ' ' + (i + 1)} /><span><b>{i + 1}</b><Maximize2 size={14} /></span>
        </button>
      ))}
    </div>
  )
}

function Transcript({ script, part, target }) {
  let start = 0
  const blocks = []
  // The answer to one question may stand in several places.
  script.hints.forEach((list, i) => [list].flat().forEach((hint, k) => {
    const where = script.text.indexOf(hint, start)
    if (where < 0) return
    const id = part.ids[i]
    blocks.push(
      <span key={blocks.length}>{rich(script.text.slice(start, where))}</span>,
      <mark key={blocks.length + 1} id={k ? undefined : 'hint-' + id} className={target === id ? 'target' : ''}>
        <b>{part.skill === 'Practice' ? i + 1 : numberOf(id)}</b> {rich(hint)}
      </mark>,
    )
    start = where + hint.length
  }))
  blocks.push(<span key="end">{rich(script.text.slice(start))}</span>)
  return (
    <article className="transcript" lang="en">
      <h2 lang="vi">{part.skill === 'Speaking' ? 'Hội thoại mẫu' : 'Lời thoại'}</h2>
      {blocks}
    </article>
  )
}

// Everything on the sheet for one part: a text to read beside the questions, or the questions alone.
function compose(props) {
  const { level, paper, part, attempt, unit, answers, results, change, figure, zoom, showHint, fail, setRecording, saved } = props
  const { ids, skill, num } = part
  const finished = !!attempt.finished
  const type = typeOf(part)
  const more = (id) => results[id] && skill === 'Listening' && finished && (
    <button className="link" onClick={() => showHint(id)}><FileText size={14} />Lời thoại</button>
  )
  const field = (id) => ({ value: answers[id] || '', result: results[id], change: (x) => change(id, x), disabled: finished })
  function ask(i, prompt, texts, lead) {
    const id = ids[i]
    return (
      <Q key={id} id={id} number={numberOf(id)} result={results[id]}>
        {lead && <small className="q-lead" lang="en">{lead}</small>}
        {prompt && <span className="q-text" lang="en">{prompt}</span>}
        <Choices options={part.options} texts={texts} label={'Câu ' + numberOf(id)} {...field(id)} />
        {more(id)}
      </Q>
    )
  }
  const gap = (id, choices, label) => {
    const name = 'Câu ' + numberOf(id) + (label ? ' · ' + label : '')
    return (
      <Gap id={id} number={numberOf(id)}>
        {choices ? <Pick options={choices.map((w, i) => [letters[i], letters[i] + ' · ' + w])} {...field(id)} aria-label={name} />
          : <Blank size={skill === 'Listening' ? 14 : 9} {...field(id)} aria-label={name} />}
      </Gap>
    )
  }
  const [id] = ids
  const recorder = skill === 'Speaking' && <Recorder {...{ id, attempt, fail, setRecording, saved }} />
  const answer = (
    <div className="answer-sheet" key="answer">
      {!paper.talks && recorder}
      <Lines rows={skill === 'Writing' ? 8 : paper.talks ? 2 : 4} className={skill === 'Writing' ? 'essay' : ''} value={answers[id] || ''}
        change={(x) => change(id, x)} disabled={finished} maxLength={4000} lang="en"
        aria-label={skill === 'Writing' ? 'Bài viết' : 'Ghi chú'}
        placeholder={skill === 'Writing' ? 'Write your answer here…' : 'Ghi chú (nếu có)'} />
      <small>{skill === 'Writing' && <b>{words(answers[id] || '')}{level === 'PET' && '/' + (paper.limit || 100)} từ</b>}
        {pages ? 'Phần tự luận không chấm tự động.' : 'Giáo viên nhận xét phần này.'}</small>
    </div>
  )
  if (level === 'PET') return composePet({ ...props, ask, gap, more, field, answer, recorder })
  if (part.bonus) return { items: paper.bonus.map(({ prompt, choices }, i) => part.options
    ? ask(i, prompt, choices)
    : <Q key={ids[i]} id={ids[i]} number={i + 1} result={results[ids[i]]}>
        <span className="q-text" lang="en">{prompt}</span>
        <Blank size={24} {...field(ids[i])} aria-label={'Câu ' + (i + 1)} />
        {more(ids[i])}
      </Q>) }
  if (type === 'R1') return { col: 24, items: paper.notices.map(({ notice, prompt, choices }, i) => (
    <section key={ids[i]} className="notice"><p lang="en">{notice}</p>{ask(i, prompt, choices)}</section>
  )) }
  if (type === 'R2') {
    const { title, names, texts, questions } = paper.profiles
    return {
      text: <article className="reading" lang="en"><h2>{title}</h2>{names.map((name, i) => (
        <section key={name}><h3><b>{letters[i]}</b>{name}</h3><p>{texts[i]}</p></section>))}</article>,
      items: questions.map((prompt, i) => ask(i, prompt, names)),
    }
  }
  if (type === 'R3') {
    const { title, author, paragraphs, questions } = paper.article
    return {
      text: <article className="reading" lang="en"><h2>{title}</h2>{author && <p className="author">{author}</p>}
        {paragraphs.map((text, i) => text.length < 90 && text.endsWith('?') ? <h3 key={i}>{text}</h3> : <p key={i}>{text}</p>)}</article>,
      items: questions.map(({ prompt, choices }, i) => ask(i, prompt, choices)),
    }
  }
  if (type === 'R4' || type === 'R5') {
    const { title, sender, to, text, example, choices } = num === 4 ? paper.cloze : paper.email
    // The email's first blank is a worked example, outside the numbered response sequence.
    const first = example ? 2 : 1
    let n = 0
    return { col: 26, items: (
      <article className="reading cloze" lang="en">
        {title ? <h2>{title}</h2> : <p className="mail">From <strong>{sender}</strong> · To <strong>{to}</strong> · Example <strong>0 {example}</strong></p>}
        {text.split('\n').filter((x) => x.trim()).map((line, k) => (
          <p key={k}>{line.split('#').map((piece, j) => {
            const at = j ? ++n : 0
            return (
              <React.Fragment key={j}>
                {j > 0 && (at < first ? <em className="example">0 {example}</em> : gap(ids[at - first], choices?.[at - first]))}
                {piece}
              </React.Fragment>
            )
          })}</p>
        ))}
      </article>
    ) }
  }
  if (type === 'L1') return { col: 22, items: paper.pictures.map(({ prompt, choices }, i) => {
    const sources = [1, 2, 3].map((k) => figure('l' + (3 * i + k)))
    return (
      <section key={ids[i]} className={choices ? '' : 'pictured'}>
        {ask(i, prompt, choices || sources.map((src, j) => <img key={src} src={src} alt={'Hình ' + letters[j]} />))}
        {!choices && <button className="icon" aria-label={'Phóng to hình câu ' + (i + 1)} onClick={() => zoom(sources, prompt)}>
          <Maximize2 size={16} /></button>}
      </section>
    )
  }) }
  if (type === 'L2') {
    const { title, rows, intro } = paper.notes
    return { intro, col: 34, items: (
      <div className="notes" lang="en">
        <h2>{title}</h2>
        {rows.map(([label, line], i) => {
          const [prefix, suffix] = line.split('#')
          return <div key={label}><b>{label}</b><span>{prefix}{i > 0 && gap(ids[i - 1], null, label)}{suffix}{i > 0 && more(ids[i - 1])}</span></div>
        })}
        {finished && attempt.test === 6 && !unit && (
          <p lang="vi">Audio và lời thoại ghi 7.000 người. Đáp án sách ghi 6.700. Cả hai đều được tính đúng.</p>
        )}
      </div>
    ) }
  }
  if (type === 'L3' || type === 'L4') {
    const list = num === 3 ? paper.conversation.questions : paper.shorts
    return { intro: num === 3 && paper.conversation.intro, items: list.map(({ prompt, choices }, i) => ask(i, prompt, choices)) }
  }
  if (type === 'L5') {
    const { intro, example: [example, key], choices, category, label, items } = paper.match
    const used = new Set([key, ...ids.map((id) => answers[id])])
    return { intro, col: 20, items: [
      <div className="notes" lang="en" key="people">
        <h2>{label}</h2>
        <div><b>{example}</b><span><em className="example">Example {key} · {choices[letters.indexOf(key)]}</em></span></div>
        {items.map((name, i) => <div key={name}><b>{name}</b><span>{gap(ids[i], choices, name)}{more(ids[i])}</span></div>)}
      </div>,
      <div className="notes" lang="en" key="bank">
        <h2>{category}</h2>
        <Bank words={choices} letters={letters} used={used} />
      </div>,
    ] }
  }
  const sample = props.sample && <aside className="sample" key="sample"><strong>Bài viết tham khảo</strong><p lang="en">{props.sample}</p></aside>
  if (type === 'W7') return { col: 23, items: [
    <Figures key="pictures" sources={[1, 2, 3].map((i) => figure('w' + i))} label="Tranh" zoom={zoom} story />, sample, answer] }
  if (type === 'W6') return { col: 23, items: [
    <article className="reading task" lang="en" key="task">
      <p>{paper.writing.intro}</p>
      {!!paper.writing.points.length && !unit && <strong>In your {attempt.test === 5 ? 'note' : 'email'}</strong>}
      <ul>{paper.writing.points.map((point) => <li key={point}>{point}</li>)}</ul>
    </article>, sample, answer] }
  const prompts = paper.speaking[num - 1]
  const list = (part, start) => <ol start={start}>{part.map((prompt) => <li key={prompt}>{prompt}</li>)}</ol>
  return { col: 23, items: [
    num === 2 && <Figures key="pictures" sources={[1, 2, 3, 4, 5].map((i) => figure('s' + i))} label="Hình" zoom={zoom} />,
    <article className="reading prompts" lang="en" key="prompts">
      {unit && num === 2 ? <>
        <strong>Phase 1 · Discuss the pictures with a partner for 1–2 minutes.</strong>{list(prompts.slice(0, 5), 1)}
        <strong>Phase 2 · Ask and answer with a partner.</strong>{list(prompts.slice(5), 6)}
      </> : list(prompts, 1)}
    </article>, answer] }
}

// The words of a loaded paper that its book explains.
function Dictionary({ words, close }) {
  return (
    <Modal wide={words.length > 2} title="Mini-dictionary" close={close}>
      <Paged className="dictionary" col={24} watch={String(words.length)}
        style={{ '--words': words.length, '--pairs': Math.ceil(words.length / 2) }}>
        {words.map(({ word, ipa, forms, pos, meaning, example }) => (
          <div className="panel pad" key={word} lang="en">
            <strong>{word}</strong> /{ipa}/<br /><small>{pos}{forms && ' · ' + forms}</small>
            <p>{meaning}</p>
            {example && <p>• {example}</p>}
          </div>
        ))}
      </Paged>
    </Modal>
  )
}

function Sheet({ content, script, part, narrow, brief, finished, first, last, back, next, busy, target, side, setSide }) {
  const main = useFlow(), aside = useFlow()
  const text = content.text || (script && <Transcript {...{ script, part, target }} />)
  const flow = narrow && text && side === 'text' ? aside : main
  const reading = !!content.text
  // On a phone the text comes before the questions, except where the gaps are in the text itself.
  const leads = narrow && reading && !content.wide
  React.useEffect(() => {
    if (target) aside.show(document.getElementById('hint-' + target))
  }, [target, side])
  const tab = (id, label, Icon) => <button aria-pressed={side === id} onClick={() => setSide(id)}><Icon size={16} />{label}</button>
  const pending = narrow && reading && side === 'text'
  const [before, after] = content.labels || [reading ? 'Bài đọc' : 'Lời thoại', 'Câu hỏi']
  return (
    <>
      <main className={'work-sheet' + (text ? ' split' : '') + (content.wide ? ' wide' : '')} data-side={text ? side : undefined}>
        {narrow && text && (
          <div className="switch">
            {tab('text', before, BookOpenText)}{tab('main', after, ListChecks)}
          </div>
        )}
        {text && (
          <div className="pane-text">
            <Flow flow={aside} style={{ '--col': '25em' }}>{leads && brief}{text}</Flow>
            {!narrow && <Turner flow={aside} />}
          </div>
        )}
        <Flow flow={main} refit={String(finished)} style={{ '--col': (content.col || 22) + 'em' }}>
          {narrow && !leads && brief}
          {content.items}
        </Flow>
      </main>
      <WorkFoot flow={flow} first={first && !(leads && side === 'main')} busy={busy}
        back={() => (leads && side === 'main' ? setSide('text') : back())}
        next={() => (pending ? setSide('main') : next())}
        label={pending ? after : last ? (finished ? 'Hoàn tất' : 'Nộp bài') : 'Phần tiếp'} />
    </>
  )
}

export default function CollinsPaper(props) {
  const { unit, attempt, parts, index, move, answered, results, busy, player, script, finish } = props
  const [material, loading] = useMaterial(attempt, unit ? 'booster' : 'collins', true)
  const level = levelOf(attempt)
  const pet = level === 'PET'
  const narrow = useNarrow()
  const [expanded, setExpanded] = useState(null)
  const [target, setTarget] = useState(null)
  const [warm, setWarm] = useState(false)
  const [lookup, setLookup] = useState(false)
  const [aloud, setAloud] = useState(false)
  const part = parts[index]
  const { ids, skill, num } = part
  const finished = !!attempt.finished
  const [side, setSide] = useState(textFirst(part) ? 'text' : 'main')
  if (!material) return <main className="work-sheet">{loading}</main>
  // A PET test has a paper for each part.
  const paper = attempt.test > 8 ? material[index] : material
  const base = pages
    ? (unit ? './data/booster/' + unit.page : './data/collins/' + attempt.test) + '/'
    : '/api/figure/' + attempt.id + '/'
  const content = compose({
    ...props, level, paper, part,
    figure: (name) => base + name + '.webp',
    zoom: (sources, title, marks = [...letters]) => setExpanded({ sources, title, marks }),
    showHint: (id) => {
      setTarget(id)
      setSide('text')
    },
  })
  const type = typeOf(part)
  const range = ids.length > 1 ? 'Questions ' + (part.bonus ? 1 : numberOf(ids[0])) + '–' + numberOf(ids.at(-1))
    : pet ? paper.range || petRange[type] : skill === 'Writing' ? 'Question ' + ids[0].slice(1) : unit ? (num === 1 ? 'Interview' : 'Discussion') : 'Candidate B'
  const partOf = (p) => (pet && p.skill === 'Speaking' && p.num === 3 ? '3–4' : p.num)
  const nameOf = (p) => (p.bonus ? 'Listening · Track ' + p.track
    : p.skill + (partOf(p) === p.num ? ' · Part ' : ' · Parts ') + partOf(p))
  const name = nameOf(part)
  const groups = skills.map((label) => ({ label: parts.length > 2 ? label : '', items: parts.flatMap((p, at) => p.skill !== label ? [] : [{
    at, title: nameOf(p), text: parts.length > 2 ? partOf(p) : p.bonus ? 'Bài nghe' : label, state: partState(p, results, answered, finished),
  }]) })).filter((g) => g.items.length)
  const brief = (
    <div className="brief">
      <small className="eyebrow">{!narrow && name + ' · '}{range}</small>
      <h2 lang="en">{part.bonus ? (part.options ? 'Listen to the conversations. Are the sentences true or false?'
        : 'Listen to the conversations and answer the questions.')
        : pet ? rich(paper.instructions || petInstructions[type] || 'For each question, choose the correct answer.')
        : unit && skill === 'Speaking' ? (num === 1 ? 'Ask and answer the questions with a partner.' : 'Say what you think and give reasons for your answers.')
        : instructions[type] || 'For each question, choose the correct answer.'}</h2>
      {content.intro && <p lang="en">{pet && typeof content.intro === 'string' ? rich(content.intro) : content.intro}</p>}
      {unit && <div className="actions">
        {!finished && <button className="soft" onClick={() => setWarm(true)}><Lightbulb size={17} />Khởi động</button>}
        <small>Trang {unit.page}–{unit.page + 1}</small>
      </div>}
      {paper.words && <button className="soft" onClick={() => setLookup(true)}><BookA size={17} />Mini-dictionary · {paper.words.length} từ</button>}
    </div>
  )
  function turn(at) {
    setTarget(null)
    setSide(textFirst(parts[at]) ? 'text' : 'main')
    move(at)
  }
  return (
    <>
      <WorkNav {...{ groups, index, brief }} move={turn} disabled={busy} />
      <div className="work-tools">
        {paper.aloud ? <div className="silent"><span>Gói đề chưa có audio cho phần này.</span>
          <button className="soft" onClick={() => setAloud(true)}><FileText size={17} />Lời thoại để đọc</button></div>
          : player?.(() => turn(index + 1))}
        {content.tools}
      </div>
      {!narrow && <WorkBrief watch={[index, finished]} art={skillArt[skill]}>{brief}</WorkBrief>}
      <Sheet key={index} {...{ content, script, part, narrow, brief, finished, busy, target, side, setSide }}
        first={!index} last={index === parts.length - 1} back={() => turn(index - 1)}
        next={() => (index === parts.length - 1 ? finish() : turn(index + 1))} />
      {expanded && (
        <Modal wide title={expanded.title} close={() => setExpanded(null)}>
          <div className={'enlarged n' + expanded.sources.length}>
            {expanded.sources.map((src, i) => (
              <figure key={src}><img src={src} alt={'Hình ' + (i + 1)} />
                {expanded.sources.length > 1 && <figcaption>{expanded.marks[i]}</figcaption>}</figure>
            ))}
          </div>
        </Modal>
      )}
      {warm && <Warmup unit={unit} close={() => setWarm(false)} />}
      {lookup && <Dictionary words={paper.words} close={() => setLookup(false)} />}
      {aloud && (
        <Modal wide title="Lời thoại" close={() => setAloud(false)}>
          <Paged className="aloud" col={26}><article className="transcript" lang="en">{rich(paper.aloud)}</article></Paged>
        </Modal>
      )}
    </>
  )
}
