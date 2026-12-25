import React, { useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronDown, Eye, EyeOff, FileText, Lightbulb, Maximize2, Minimize2, NotebookPen, Presentation } from 'lucide-react'
import { Modal } from './common'
import { Supplement } from './Grammar'
import { Art } from './art'
import { Bars, Formula, TimeLine } from './Sketch'
import { Flow, WorkFoot, useFit, useFlow, useNarrow } from './flow'
import { WorkBrief, WorkNav } from './Bench'
import Exercise, { Brief, columnWidth } from './Exercise'
import { CheckButton, partState } from './Marking'
import { deckOf } from './decks'
import useMaterial from './useMaterial'

const bold = (text) => text.split('*').map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s))

export function LessonTabs({ theory, slides, tasks, open }) {
  return (
    <div className="switch" role="group" aria-label="Nội dung bài học">
      <button aria-pressed={theory} onClick={() => open(true)}><BookOpen size={17} /><span>Lý thuyết</span><small>{slides}</small></button>
      <button aria-pressed={!theory} onClick={() => open(false)}><NotebookPen size={17} /><span>Practice</span><small>{tasks}</small></button>
    </div>
  )
}

function QuickCheck({ slide }) {
  const [reveal, setReveal] = useState(false)
  return (
    <div className="quick-check">
      <Art of="🤔" />
      <div>
        <b>Thử sức</b>
        <span lang="en">{slide.question}</span>
        {/* The answer always takes its space, so showing it never moves the slide. */}
        <p aria-live="polite" className={reveal ? '' : 'veiled'}>{reveal ? <><strong lang="en">{slide.answer}</strong> · {slide.reason}</>
          : <span aria-hidden="true">{slide.answer} · {slide.reason}</span>}</p>
      </div>
      <button className="soft" aria-expanded={reveal} onClick={() => setReveal(!reveal)}>
        {reveal ? <EyeOff size={17} /> : <Eye size={17} />}<span>{reveal ? 'Ẩn đáp án' : 'Xem đáp án'}</span>
      </button>
    </div>
  )
}

function slideBlocks(slide) {
  return [
    ...slide.cards.map(([title, formula, description, example], i) => (
      <article className="rule" key={title}>
        <h3>
          <Art of={slide.art[i]} /><span>{title}</span>
          {slide.time?.[i] && <TimeLine of={slide.time[i]} />}
          {slide.bars?.[i] && <Bars of={slide.bars[i]} />}
        </h3>
        <div className="formula"><Formula text={formula} draw={slide.places?.[i]} /></div>
        <p>{description}</p>
        <blockquote lang="en">{bold(example)}</blockquote>
      </article>
    )),
    <p className="tip" key="tip"><Lightbulb size={20} /><span>{slide.tip}</span></p>,
    <QuickCheck key="check" slide={slide} />,
  ]
}

function WideSlide({ slide, presenting, index }) {
  const node = useFit([index, presenting], 11, 34)
  return <div className="slide" ref={node}>{slideBlocks(slide)}</div>
}

function Slides({ attempt, item, parts, index, move, tabs, confirm }) {
  const deck = deckOf(attempt.book)
  const total = deck.slides.length
  const { slide } = parts[index]
  const narrow = useNarrow()
  const flow = useFlow()
  const panel = useRef(null)
  const [presenting, setPresenting] = useState(false)
  const [extra, setExtra] = useState(false)
  function closePresentation() {
    if (document.fullscreenElement === panel.current) document.exitFullscreen().catch(() => {})
    setPresenting(false)
  }
  function togglePresentation() {
    if (presenting) return closePresentation()
    setPresenting(true)
    // Keep the in-window presentation on browsers without the fullscreen API.
    panel.current.requestFullscreen?.().catch(() => {})
  }
  function turn(i) {
    if (i < 0) return
    if (i >= total && presenting) closePresentation()
    flow.go(0, true)
    move(i)
  }
  useEffect(() => {
    if (!presenting) return
    const listener = () => {
      if (!document.fullscreenElement) setPresenting(false)
    }
    document.addEventListener('fullscreenchange', listener)
    return () => document.removeEventListener('fullscreenchange', listener)
  }, [presenting])
  useEffect(() => {
    if (confirm || extra) return
    function key(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable], [role="dialog"]')) return
      if (e.key === 'Escape' && presenting) closePresentation()
      if (e.key === 'ArrowLeft') turn(index - 1)
      if (e.key === 'ArrowRight' && index + 1 < total) turn(index + 1)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })
  return (
    <section ref={panel} className={'deck' + (presenting ? ' presenting' : '')}>
      {narrow && !presenting && <div className="work-nav">{tabs}</div>}
      <div className="deck-title">
        {presenting && <Presentation size={22} />}
        <div>
          <small>{presenting ? attempt.title + ' · ' + deck.title : deck.title}</small>
          <h1 aria-live="polite">{slide.title}</h1>
        </div>
        <label className="part-select">
          <span>Slide {index + 1}/{total}</span><ChevronDown size={16} />
          <select aria-label="Chọn slide" value={index} onChange={(e) => turn(Number(e.target.value))}>
            {deck.slides.map((s, i) => <option key={i} value={i}>{i + 1}. {s.title}</option>)}
          </select>
        </label>
        {(item?.content || item?.pdf) && !presenting && (
          <button className="soft" onClick={() => setExtra(true)}><FileText size={17} /><span>Tài liệu</span></button>
        )}
        <button className="soft" onClick={togglePresentation}>
          {presenting ? <Minimize2 size={17} /> : <Maximize2 size={17} />}<span>{presenting ? 'Thoát' : 'Trình chiếu'}</span>
        </button>
      </div>
      {narrow
        ? <Flow flow={flow} refit={index} className="slide-pages" sizes={[17, 16, 15, 14]}>{slideBlocks(slide)}</Flow>
        : <WideSlide key={index} {...{ slide, presenting, index }} />}
      <WorkFoot flow={narrow ? flow : null} first={!index} back={() => turn(index - 1)} next={() => turn(index + 1)}
        label={index + 1 === total ? 'Làm Practice' : 'Slide tiếp'}>
        {!narrow && <div className="pages" role="group" aria-label="Các slide">
          {deck.slides.map((s, i) => (
            <button key={s.title} title={s.title} aria-label={'Slide ' + (i + 1)}
              aria-current={i === index ? 'page' : undefined} onClick={() => turn(i)} />
          ))}
          <small>Slide {index + 1}/{total}</small>
        </div>}
      </WorkFoot>
      {extra && <Modal wide title={item.title} close={() => setExtra(false)}><Supplement item={item} /></Modal>}
    </section>
  )
}

function PracticeSheet({ part, task, attempt, answers, results, change, solutions, narrow, move, index, first, last, finish, check, busy, brief }) {
  const flow = useFlow()
  const finished = !!attempt.finished
  const marked = part.ids.filter((id) => results[id]).length
  return (
    <>
      <main className="work-sheet">
        <Flow flow={flow} refit={[finished, marked > 0, !!solutions].join()} style={{ '--col': columnWidth(part, task) + 'em' }}
          className={part.manual ? 'written' : ''}>
          {narrow && brief}
          <Exercise {...{ part, task, answers, results, change, finished, solutions }} />
        </Flow>
      </main>
      <WorkFoot flow={flow} first={first} back={() => move(index - 1)} next={() => (last ? finish() : move(index + 1))}
        label={last ? (finished ? 'Hoàn tất' : 'Nộp bài') : 'Bài tiếp'} busy={busy}>
        <CheckButton hints {...{ part, results, finished, busy, check, flow }} />
      </WorkFoot>
    </>
  )
}

function Practice(props) {
  const { attempt, parts, index, move, answers, answered, results, tabs, busy } = props
  const part = parts[index]
  const finished = !!attempt.finished
  const narrow = useNarrow()
  const [material, loading] = useMaterial(attempt, 'lessons', true)
  // Every PET exercise marks itself, so there are no model answers to load.
  const [solutions] = useMaterial(attempt, 'solutions', finished && attempt.book.level !== 'PET')
  const task = material?.[part.num - 1]
  if (!task) return <main className="work-sheet">{loading}</main>
  const used = new Set(part.ids.map((id) => answers[id]))
  const brief = <Brief {...{ part, task, used }} />
  const tasks = parts.flatMap((p, at) => p.slide ? [] : [{
    at, text: p.num, title: 'Exercise ' + p.num, state: partState(p, results, answered, finished),
  }])
  return (
    <>
      <WorkNav groups={[{ items: tasks }]} lead={tabs} {...{ index, move, brief }} disabled={busy} />
      {!narrow && (
        <WorkBrief watch={[index, material, finished]} art={deckOf(attempt.book).art}>
          <small className="eyebrow">Exercise {part.num} · {part.ids.filter(answered).length}/{part.ids.length} câu</small>
          {brief}
        </WorkBrief>
      )}
      <PracticeSheet key={index} {...props} {...{ part, task, narrow, brief }} solutions={solutions?.[part.num]}
        first={false} last={index === parts.length - 1} />
    </>
  )
}

export default function Lesson(props) {
  return props.parts[props.index].slide ? <Slides {...props} /> : <Practice {...props} />
}
