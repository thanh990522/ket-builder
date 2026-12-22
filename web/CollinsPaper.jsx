import React, { useState } from 'react'
import { Check, FileText, Maximize2, X } from 'lucide-react'
import { Modal, pages } from './common'
import useMaterial from './useMaterial'
import './collins.css'

const letters = 'ABCDEFGH'
const instruction = {
  R5: 'For each question, write the correct answer. Write one word for each gap.',
  W6: 'Write 25 words or more.',
  W7: 'Look at the three pictures. Write the story shown in the pictures. Write 35 words or more.',
  L2: 'For each question, write the correct answer in the gap. Write one word or a number or a date or a time.',
  S1: 'You are Candidate B. Answer the examiner’s questions.',
  S2: 'You are Candidate B. Look at the pictures and talk about them.',
}

function Gap({ id, choices, attempt, answers, change, showHint, label }) {
  const result = attempt.result?.[id]
  const num = id.slice(1)
  const field = {
    value: answers[id] || '',
    disabled: !!attempt.finished,
    'aria-label': 'Câu ' + num + (label ? ' · ' + label : ''),
    onChange: (e) => change(id, e.target.value),
  }
  const correct = choices && result
    ? result.key + ' · ' + choices[letters.indexOf(result.key)]
    : result?.alternatives?.join(' / ') || result?.key
  return (
    <span id={'item-' + id} className={'cx-gap ' + (result ? (result.ok ? 'correct' : 'wrong') : '')}>
      <span className="cx-field">
        <b>{num}</b>
        {choices ? (
          <select {...field}>
            <option value="">—</option>
            {choices.map((word, i) => (
              <option key={i} value={letters[i]}>{letters[i]} · {word}</option>
            ))}
          </select>
        ) : (
          <input {...field} spellCheck="false" autoComplete="off" autoCapitalize="off" maxLength={100} />
        )}
        {result && (result.ok ? <Check aria-label="Đúng" size={16} /> : <X aria-label="Sai" size={16} />)}
      </span>
      {result && !result.ok && (
        <small className="cx-key">{answers[id] ? 'Sai' : 'Bỏ trống'} · Đáp án {correct}</small>
      )}
      {result && id.startsWith('L') && (
        <button className="link" onClick={() => showHint(id)}>
          <FileText size={14} /> Xem trong lời thoại
        </button>
      )}
    </span>
  )
}

function Passage({ data, part, question }) {
  const profiles = !!data.names
  return (
    <div className="cx-split">
      <article lang="en" className="cx-article" tabIndex={0}>
        <h2>{data.title}</h2>
        {profiles ? data.names.map((name, i) => (
          <section key={name}>
            <h3><span className="cx-letter">{letters[i]}</span> {name}</h3>
            <p>{data.texts[i]}</p>
          </section>
        )) : (
          <>
            <p className="cx-author">{data.author}</p>
            {data.paragraphs.map((text, i) => <p key={i}>{text}</p>)}
          </>
        )}
      </article>
      <div className={profiles ? 'cx-names' : ''}>
        {data.questions.map((item, i) => profiles
          ? question(part.ids[i], item, data.names)
          : question(part.ids[i], item.prompt, item.choices))}
      </div>
    </div>
  )
}

function Reading({ paper, part, question, gap }) {
  const { ids, num } = part
  if (num === 1) return paper.notices.map(({ notice, prompt, choices }, i) => (
    <section key={ids[i]} className="cx-pair">
      <div className="cx-notice" lang="en">{notice}</div>
      {question(ids[i], prompt, choices)}
    </section>
  ))
  if (num < 4) return <Passage data={num === 2 ? paper.profiles : paper.article} {...{ part, question }} />
  const { title, sender, to, text, example, choices } = num === 4 ? paper.cloze : paper.email
  // The email's first blank is a worked example, outside the numbered response sequence.
  return (
    <article className="cx-fill" lang="en">
      {title ? <h2>{title}</h2> : (
        <div className="cx-mail">
          <div>From <strong>{sender}</strong></div>
          <div>To <strong>{to}</strong></div>
          <div>Example <strong>0 · {example}</strong></div>
        </div>
      )}
      {text.split('#').map((piece, i) => {
        const index = i - (example ? 2 : 1)
        return (
          <React.Fragment key={i}>
            {index >= 0 ? gap(ids[index], choices?.[index]) : i === 1 && <em>0 · {example}</em>}
            {piece}
          </React.Fragment>
        )
      })}
    </article>
  )
}

function Figures({ sources, label, zoom }) {
  return (
    <div className="cx-figures">
      {sources.map((src, i) => (
        <button key={src} onClick={() => zoom(sources, label, i)} aria-label={'Phóng to ' + label + ' ' + (i + 1)}>
          <img src={src} alt={label + ' ' + (i + 1)} />
          <Maximize2 size={15} />
        </button>
      ))}
    </div>
  )
}

function Listening({ paper, part, attempt, question, gap, figure, zoom }) {
  const { ids, num } = part
  const { notes, pictures, conversation, shorts, match } = paper
  if (part.bonus) return paper.bonus.map(({ prompt, choices }, i) => question(ids[i], prompt, choices))
  if (num === 1) return pictures.map(({ prompt, choices }, i) => {
    const sources = [1, 2, 3].map((k) => figure('l' + (3 * i + k)))
    return (
      <section key={ids[i]} className="cx-picture">
        {question(ids[i], prompt, choices || sources.map((src, j) => (
          <img key={src} src={src} alt={'Hình ' + letters[j]} />
        )))}
        {!choices && (
          <button className="link" onClick={() => zoom(sources, prompt)}>
            <Maximize2 size={15} /> Phóng to hình
          </button>
        )}
      </section>
    )
  })
  if (num === 2) return (
    <>
      <p className="cx-intro" lang="en">{notes.intro}</p>
      <div className="cx-notes" lang="en">
        <h3>{notes.title}</h3>
        {notes.rows.map(([label, line], i) => {
          const [prefix, suffix] = line.split('#')
          return (
            <div className="cx-row" key={label}>
              <strong>{label}</strong>
              <div>{prefix}{i > 0 && gap(ids[i - 1], null, label)}{suffix}</div>
            </div>
          )
        })}
      </div>
      {attempt.finished && attempt.test === 6 && (
        <p>Audio và lời thoại ghi 7.000 người. Đáp án sách ghi 6.700. Cả hai đều được tính đúng.</p>
      )}
    </>
  )
  if (num < 5) return (
    <>
      {num === 3 && <p className="cx-intro" lang="en">{conversation.intro}</p>}
      {(num === 3 ? conversation.questions : shorts).map(({ prompt, choices }, i) =>
        question(ids[i], prompt, choices))}
    </>
  )
  const [example, key] = match.example
  return (
    <>
      <p className="cx-intro" lang="en">{match.intro}</p>
      <div className="cx-bank" lang="en">
        <strong>{match.category}</strong>
        <div>{match.choices.map((word, i) => <span key={word}><b>{letters[i]}</b> {word}</span>)}</div>
      </div>
      <div className="cx-notes" lang="en">
        <h3>{match.label}</h3>
        <p>Example · {example} → {key} · {match.choices[letters.indexOf(key)]}</p>
        {match.items.map((label, i) => (
          <div className="cx-row" key={label}>
            <strong>{label}</strong>
            {gap(ids[i], match.choices, label)}
          </div>
        ))}
      </div>
    </>
  )
}

function Composition({ paper, part, attempt, question, figure, zoom }) {
  const writing = part.skill === 'Writing'
  const story = writing && part.num === 7
  const prompts = paper.speaking?.[part.num - 1]
  return (
    <div className={story ? 'cx-story' : 'cx-split cx-manual'}>
      {story ? (
        <Figures sources={[1, 2, 3].map((i) => figure('w' + i))} label="Tranh" zoom={zoom} />
      ) : writing ? (
        <article className="cx-article" lang="en">
          <p>{paper.writing.intro}</p>
          {!!paper.writing.points.length && attempt.kind !== 'booster' && <strong>In your {attempt.test === 5 ? 'note' : 'email'}</strong>}
          <ul>{paper.writing.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>
      ) : (
        <div className="cx-speak">
          {part.num === 2 && <Figures sources={[1,2,3,4,5].map((i) => figure('s' + i))} label="Hình" zoom={zoom} />}
          {attempt.kind === 'booster' && part.num === 2 ? (
            <div lang="en" className="boost-phases">
              <strong>Phase 1 · Discuss the pictures with a partner for 1–2 minutes.</strong>
              <ol>{prompts.slice(0, 5).map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
              <strong>Phase 2 · Ask and answer with a partner.</strong>
              <ol>{prompts.slice(5).map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
            </div>
          ) : <ol lang="en">{prompts.map((prompt, i) => <li key={i}>{prompt}</li>)}</ol>}
        </div>
      )}
      <div>
        {question(part.ids[0])}
        {attempt.sample && <div className="boost-sample"><strong>Bài viết tham khảo</strong><p lang="en">{attempt.sample}</p></div>}
        <small>{pages ? 'Phần tự luận không chấm tự động.' : 'Giáo viên nhận xét phần này.'}</small>
      </div>
    </div>
  )
}

export default function CollinsPaper({ unit, attempt, part, question, answers, change, showHint, answered, transcript, toggle, player }) {
  const [paper, loading] = useMaterial(attempt, unit ? 'booster' : 'collins', true)
  const [expanded, setExpanded] = useState(null)
  if (!paper) return loading
  const { ids, skill, num } = part
  const type = skill[0] + num
  const range = ids.length > 1
    ? 'Questions ' + ids[0].slice(1) + '–' + ids.at(-1).slice(1)
    : skill === 'Writing' ? 'Question ' + ids[0].slice(1) : unit ? (num === 1 ? 'Interview' : 'Discussion') : 'Candidate B'
  const base = pages
    ? (unit ? './data/booster/' + unit.page : './data/collins/' + attempt.test) + '/'
    : '/api/figure/' + attempt.id + '/'
  const props = {
    paper, part, question, attempt,
    figure: (name) => base + name + '.webp',
    zoom: (sources, title, selected) => setExpanded({ sources, title, selected }),
    gap: (id, choices, label) => <Gap {...{ id, choices, label, attempt, answers, change, showHint }} />,
  }
  return (
    <div className={'cx-layout' + (player || transcript ? ' cx-aside' : '')}>
      {(player || transcript) && (
        <aside className="panel cx-tools">
          {player}
          {transcript && <div className="cx-script" key={type} tabIndex={0}>{transcript}</div>}
        </aside>
      )}
      <section className={'panel cx-paper cx-' + type} key={type}>
        <div className="cx-heading">
          <div>
            <span>{part.bonus ? 'Listening · Bổ trợ' : skill + ' · Part ' + num}
              {unit && ' · Exam Booster · tr. ' + unit.page + '–' + (unit.page + 1)}
            </span>
            <h2 lang="en">{range}</h2>
          </div>
          {toggle}
          {ids.length > 1 && (
            <div className="cx-jump">
              {ids.map((id) => {
                const result = attempt.result?.[id]
                const label = result ? (result.ok ? 'Đúng' : 'Sai') : answered(id) ? 'Đã trả lời' : 'Chưa trả lời'
                return (
                  <button key={id} title={label} aria-label={'Đến câu ' + id.slice(1) + ' · ' + label}
                    className={result?.ok === false ? 'miss' : answered(id) ? 'done' : ''}
                    onClick={() => {
                      const node = document.getElementById('item-' + id)
                      node?.scrollIntoView({ block: 'center', behavior: 'smooth' })
                      node?.querySelector('input,select,button:enabled')?.focus({ preventScroll: true })
                    }}>{id.slice(1)}</button>
                )
              })}
            </div>
          )}
        </div>
        <p className="cx-instructions" lang="en">
          {part.bonus ? (part.options ? 'Listen to the conversations. Are the sentences true or false?'
            : 'Listen to the conversations and answer the questions.') :
            unit && skill === 'Speaking' ? (num === 1 ? 'Ask and answer the questions with a partner.' : 'Say what you think and give reasons for your answers.') :
            instruction[type] || 'For each question, choose the correct answer.'}
        </p>
        <div className="cx-body">
          {skill === 'Reading' ? <Reading {...props} /> :
            skill === 'Listening' ? <Listening {...props} /> : <Composition {...props} />}
        </div>
      </section>
      {expanded && (
        <Modal wide title={expanded.title} close={() => setExpanded(null)}>
          <div className="cx-enlarged">
            {expanded.sources.map((src, i) => (
              <div key={src} ref={(node) => {
                if (node && expanded.selected === i) node.scrollIntoView({ block: 'nearest' })
              }}>
                <b>{skill === 'Listening' ? letters[i] : i + 1}</b>
                <img src={src} alt={'Hình ' + (i + 1)} />
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  )
}
