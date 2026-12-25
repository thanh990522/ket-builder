import React from 'react'
import { Maximize2 } from 'lucide-react'
import { pages } from './common'
import { Art } from './art'
import { Pick, Q } from './fields'

// The parts of B1 Preliminary. Each one gives the pieces of its sheet, as the parts of A2 Key do in CollinsPaper.jsx.
const letters = 'ABCDEFGH'
const photo = (file) => (pages ? './data/pet/photos/' : '/photos/') + file + '.webp'

export const petInstructions = {
  R4: 'Five sentences have been removed from the text. For each question, choose the correct answer. There are three extra sentences which you do not need to use.',
  R6: 'For each question, write the correct answer. Write one word for each gap.',
  W1: 'Read this email from an English-speaking friend and the notes you have made. Write your email, using all the notes. Write about 100 words.',
  W2: 'Choose one of these questions. Write your answer in about 100 words.',
  L3: 'For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.',
  S1: 'Answer the examiner’s questions about you and your life.',
  S2: 'Choose one photo. Say what you can see in it. Talk for about one minute.',
  S3: 'Talk together about the pictures, then answer the questions with your partner.',
}
export const petRange = { W1: 'Email', W2: 'Article or story', S1: 'Interview', S2: 'Photo', S3: 'Discussion' }

const kinds = {
  message: ['💬', 'Message'], email: ['✉️', 'Email'], note: ['🗒️', 'Note'], notice: ['📌', 'Notice'],
  sign: ['🪧', 'Sign'], post: ['🌐', 'Online post'], advert: ['📣', 'Advertisement'],
}

// “8:45” is a clock, “£12” a price, “[Sat 14]” a page of a calendar and “<Gate 5>” a sign. The rest are pictures.
export const tokens = (text) => text.match(/\[[^\]]+\]|<[^>]+>|\S+/g)
function Clock({ time }) {
  const [hour, minute] = time.split(':').map(Number)
  const hand = (turn, length) => <line x1="50" y1="50"
    x2={50 + length * Math.sin(turn * 2 * Math.PI)} y2={50 - length * Math.cos(turn * 2 * Math.PI)} />
  return (
    <span className="clock">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="45" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 10v7" transform={`rotate(${i * 30} 50 50)`} />)}
        {hand((hour + minute / 60) / 12, 21)}{hand(minute / 60, 33)}
      </svg>
      {time}
    </span>
  )
}
function Picture({ of }) {
  return (
    <span className="pieces">{tokens(of).map((x, i) => {
      if (/^\d+:\d\d$/.test(x)) return <Clock key={i} time={x} />
      if (x[0] === '£') return <span key={i} className="price">{x}</span>
      if (x[0] === '<') return <span key={i} className="sign">{x.slice(1, -1)}</span>
      if (x[0] === '[') {
        const [day, number] = x.slice(1, -1).split(' ')
        return <span key={i} className="day"><small>{day}</small>{number}</span>
      }
      return <Art key={i} of={x} alt={x} />
    })}</span>
  )
}

const underline = (text) => text.split('*').map((s, i) => (i % 2 ? <u key={i}>{s}</u> : s))
const Phrases = ({ list }) => (
  <div className="phrases" lang="en"><strong lang="vi">Mẫu câu hữu ích</strong>{list.map((x) => <span key={x}>{x}</span>)}</div>
)
const Questions = ({ title, list }) => (
  <article className="prompts" lang="en"><h3>{title}</h3><ul>{list.map((x) => <li key={x}>{x}</li>)}</ul></article>
)

// Speaking samples are conversations: the question, then the answer, or “A: …” and “B: …”.
function Sample({ title, text, asked }) {
  return (
    <aside className="sample"><strong>{title}</strong>
      <p lang="en">{text.split('\n').map((line, i) => {
        const [, who, said] = /^([AB]): (.*)$/.exec(line) || []
        return <span key={i}>{i > 0 && '\n'}{who ? <><b>{who}</b> {said}</> : asked && i % 2 === 0 ? <b>{line}</b> : line}</span>
      })}</p>
    </aside>
  )
}

export function composePet({ paper, part, sample, answers, results, zoom, ask, gap, more, field, answer }) {
  const { ids, skill, num } = part
  const type = skill[0] + num
  let gaps = 0
  // A text whose “#” are the numbered gaps.
  const paragraphs = (list, control) => list.map((line, k) => (
    <p key={k}>{line.split('#').map((piece, j) => (
      <React.Fragment key={j}>{j > 0 && control(gaps++)}{piece}</React.Fragment>
    ))}</p>
  ))
  const heading = ({ title, author }) => <><h2>{title}</h2>{author && <p className="author">{author}</p>}</>

  if (type === 'R1') return { col: 25, items: paper.texts.map(({ kind, head, body, prompt, choices }, i) => (
    <section key={ids[i]} className="notice">
      <div className="paper" data-kind={kind} lang="en">
        <small><Art of={kinds[kind][0]} />{kinds[kind][1]}</small>
        {head && <strong>{head}</strong>}<p>{body}</p>
      </div>
      {ask(i, prompt, choices)}
    </section>
  )) }
  if (type === 'R2') return {
    intro: paper.intro,
    text: <article className="reading" lang="en"><h2>{paper.title}</h2>{paper.places.map(({ title, text }, i) => (
      <section key={title}><h3><b>{letters[i]}</b>{title}</h3><p>{text}</p></section>))}</article>,
    items: paper.people.map(({ name, text }, i) => (
      <Q key={ids[i]} id={ids[i]} number={i + 1} result={results[ids[i]]} className="person">
        <strong lang="en">{name}</strong>
        <span className="q-text" lang="en">{text}</span>
        <Pick options={paper.places.map((p, k) => [letters[k], letters[k] + ' · ' + p.title])} {...field(ids[i])}
          aria-label={'Câu ' + (i + 1) + ' · ' + name} />
      </Q>
    )),
  }
  if (type === 'R3') return {
    text: <article className="reading" lang="en">{heading(paper)}{paper.paragraphs.map((x, i) => <p key={i}>{x}</p>)}</article>,
    items: paper.questions.map(({ prompt, choices }, i) => ask(i, prompt, choices)),
  }
  if (type === 'R4') {
    const used = new Set(ids.map((id) => answers[id]))
    return {
      labels: ['Các câu A–H', 'Bài đọc'], wide: true,
      text: <article className="reading sentences" lang="en">{paper.sentences.map((x, i) => (
        <p key={i} className={used.has(letters[i]) ? 'used' : ''}><b>{letters[i]}</b>{x}</p>))}</article>,
      items: <article className="reading cloze missing" lang="en">{heading(paper)}
        {paragraphs(paper.paragraphs, (n) => gap(ids[n], paper.sentences))}</article>,
    }
  }
  if (type === 'R5' || type === 'R6') return { col: 26, items: (
    <article className="reading cloze" lang="en">{heading(paper)}
      {paragraphs(paper.paragraphs, (n) => gap(ids[n], paper.choices?.[n]))}</article>
  ) }
  if (type === 'W1') return { col: 25, items: [
    <article className="mailbox" lang="en" key="mail">
      <header><Art of="✉️" /><p>From <strong>{paper.from}</strong><br />Subject <strong>{paper.subject}</strong></p></header>
      {paper.lines.map(({ text, note }, i) => (
        <div key={i} className={note ? 'noted' : ''}><p>{underline(text)}</p>{note && <em>{note}</em>}</div>
      ))}
    </article>,
    sample && <Sample key="sample" title="Bài viết tham khảo" text={sample} />, answer] }
  if (type === 'W2') return { col: 25, items: [
    <article className="reading task choice" lang="en" key="article">
      <h3><b>2</b>Article</h3><p>You see this on an English-language website.</p>
      <blockquote><strong>{paper.article.title}</strong><p>{paper.article.text}</p></blockquote>
    </article>,
    <article className="reading task choice" lang="en" key="story">
      <h3><b>3</b>Story</h3><p>Your English teacher has asked you to write a story. Your story must begin with this sentence.</p>
      <blockquote><p>{paper.story}</p></blockquote>
    </article>,
    ...(sample || []).map((text, i) => <Sample key={i} title={['Bài báo tham khảo', 'Truyện tham khảo'][i]} text={text} />), answer] }
  if (type === 'L1') return { col: 22, items: paper.items.map(({ prompt, pictures }, i) => (
    <section key={ids[i]} className="pictured drawn">{ask(i, prompt, pictures.map((x, k) => <Picture key={k} of={x} />))}</section>
  )) }
  if (type === 'L2' || type === 'L4') return {
    intro: paper.intro, items: paper.items.map(({ intro, prompt, choices }, i) => ask(i, prompt, choices, intro)),
  }
  if (type === 'L3') return { intro: paper.intro, col: 34, items: (
    <div className="notes" lang="en">
      <h2>{paper.title}</h2>
      {paper.rows.map(([label, line], i) => {
        const [before, after] = line.split('#')
        return <div key={label}><b>{label}</b><span>{before}{gap(ids[i], null, label)}{after}{more(ids[i])}</span></div>
      })}
    </div>
  ) }
  if (type === 'S1') return { col: 23, items: [
    ...paper.phases.map(({ title, questions }) => <Questions key={title} title={title} list={questions} />),
    <Phrases key="phrases" list={paper.phrases} />,
    sample && <Sample key="sample" asked title="Câu trả lời tham khảo" text={sample} />, answer] }
  if (type === 'S2') return { col: 23, items: [
    <div className="photos" key="photos">{paper.photos.map(({ file, alt, by, link, licence }, i) => (
      <figure key={file}>
        <button aria-label={'Phóng to ảnh ' + letters[i]} onClick={() => zoom(paper.photos.map((p) => photo(p.file)), 'Ảnh', i)}>
          <img src={photo(file)} alt={alt} /><b>{letters[i]}</b><Maximize2 size={14} />
        </button>
        <figcaption>Ảnh: <a href={link} target="_blank" rel="noreferrer">{by}</a> · <a target="_blank" rel="noreferrer"
          href="https://creativecommons.org/licenses/by/2.0/">{licence}</a> · đã thu nhỏ</figcaption>
      </figure>
    ))}</div>,
    <Questions key="points" title="Talk about" list={paper.points} />,
    <Phrases key="phrases" list={paper.phrases} />,
    ...(sample || []).map((text, i) => <Sample key={i} title={'Bài nói tham khảo · Ảnh ' + letters[i]} text={text} />), answer] }
  return { col: 23, items: [
    <article className="prompts" lang="en" key="situation"><h3>Part 3 · Discussion</h3><p>{paper.situation}</p></article>,
    <div className="discuss" lang="en" key="pictures">
      {paper.pictures.map(([art, label]) => <span key={label}><Art of={art} />{label}</span>)}</div>,
    <Questions key="questions" title="Part 4 · General conversation" list={paper.questions} />,
    <Phrases key="phrases" list={paper.phrases} />,
    sample && <Sample key="sample" title="Hội thoại tham khảo · Part 3" text={sample} />, answer] }
}
