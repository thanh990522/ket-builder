import React, { useEffect, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, CircleCheck, RotateCw, Search, Shuffle, Sparkles, Volume2,
} from 'lucide-react'
import { vocabulary, partsOfSpeech, exampleIndex } from '../data/vocabulary'
import { levels } from '../data/levels'
import { api, Modal } from './common'
import { Head } from './Shell'
import { Art } from './art'
import { useNarrow } from './flow'

const topicArt = {
  KET: ['🔌', '👕', '🎨', '💬', '📄', '🎓', '🎬', '👨‍👩‍👧', '🍎', '💪', '🎮', '🏠', '📏', '😊',
    '🏢', '⛰️', '🗺️', '🏦', '🛍️', '⚽', '🌳', '⏰', '✈️', '⛅', '💼'],
  PET: ['👕', '🎨', '📱', '🎓', '🎬', '♻️', '🍎', '💪', '🎮', '🏠', '💬', '😊', '🏢', '⛰️', '🏙️', '🏦', '🛍️', '⚽',
    '🌳', '⏰', '✈️', '⛅', '💼'],
}
const sources = {
  KET: 'KET Vocabulary List · UCLES 2009 · Appendix 3',
  PET: 'B1 Preliminary Vocabulary List · CUPA 2025 · Appendix 2',
}
const simplify = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')
const matches = (q, ...fields) => fields.some(text => simplify(text).includes(q))
const countKnown = (topic, known) => topic.cards.filter(c => known.has(c.id)).length

function Topics({ topics, pictures, index, known, choose }) {
  const [query, setQuery] = useState('')
  const q = simplify(query.trim())
  const pick = (i, card) => {
    setQuery('')
    choose(i, card)
  }
  const seen = new Set()
  const rank = c => simplify(c.term).startsWith(q) ? 0 : simplify(c.term).includes(q) ? 1 : 2
  const found = q ? topics.flatMap((topic, i) =>
    topic.cards.filter(c => matches(q, c.term, c.vi, c.source)).map(c => ({ ...c, i, topic })))
    .filter(c => !seen.has(c.term + c.vi) && seen.add(c.term + c.vi)).sort((a, b) => rank(a) - rank(b)) : []
  const named = topics.map((topic, i) => ({ topic, i })).filter(({ topic }) => !q || matches(q, topic.title, topic.vi))
  const shown = found.slice(0, 26 - named.length)
  return (
    <div className="word-topics">
      <label className="search"><Search size={17} /><input aria-label="Tìm chủ đề hoặc từ" type="search"
        placeholder="Tìm chủ đề hoặc từ…" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <div className="word-list">
        {named.map(({ topic, i }) => {
          const count = countKnown(topic, known)
          return (
            <button key={topic.title} aria-pressed={index === i} title={topic.title + ' · ' + topic.vi}
              className={topic.title.length > 32 ? 'long' : undefined} onClick={() => pick(i)}>
              <Art of={pictures[i]} /><span>{topic.title}</span>
              <small>{count === topic.cards.length ? <Check size={15} /> : count + '/' + topic.cards.length}</small>
            </button>
          )
        })}
        {shown.map(c => (
          <button key={c.id} title={c.topic.title} onClick={() => pick(c.i, c)}>
            <Art of={c.art || pictures[c.i]} /><span>{c.term}<em>{c.vi}</em></span>{known.has(c.id) && <Check size={15} />}
          </button>
        ))}
      </div>
      {!named.length && !found.length && <p>Không tìm thấy. Thử một từ khác nhé.</p>}
      {found.length > shown.length && <p className="more">Còn {found.length - shown.length} từ khác. Gõ thêm để thu hẹp.</p>}
    </div>
  )
}

function Pronounce({ term }) {
  const [voice, setVoice] = useState()
  const synth = window.speechSynthesis
  useEffect(() => {
    if (!synth) return
    const load = () => setVoice(synth.getVoices().find(v => /^en[-_]GB/i.test(v.lang)))
    load()
    synth.addEventListener('voiceschanged', load)
    return () => synth.removeEventListener('voiceschanged', load)
  }, [synth])
  if (!voice) return null
  function speak() {
    const message = new SpeechSynthesisUtterance(term)
    message.voice = voice
    message.lang = voice.lang
    message.rate = 0.85
    synth.cancel()
    synth.speak(message)
  }
  return <button className="word-sound" aria-label="Nghe phát âm" title="Nghe phát âm" onClick={speak}><Volume2 size={21} /></button>
}

function Flashcard({ card, flipped, flip, picture }) {
  const { term, ipa, example, source, pos, vi } = card
  const at = exampleIndex(card)
  const end = at + term.length
  const variant = source.replace(/ \((?:n|v|adj)(?: & (?:n|v|adj))?\)$/, '') !== term
  return (
    <div className="word-stage">
      <button className={'word-card' + (flipped ? ' back' : '')} aria-pressed={flipped}
        onClick={flip} aria-keyshortcuts="Space" title="Lật thẻ">
        <span key={card.id + flipped} className="word-face">
          <Art of={card.art || picture} className={card.art ? '' : 'general'} />
          <span className="word-main">
            <strong lang="en" className={term.length > 14 ? 'long' : ''}>{term}</strong>
            {flipped && <>
              <span className="word-ipa" lang="en-GB">/{ipa}/</span>
              <span className="word-gloss"><span>{partsOfSpeech[pos]}</span>{vi}</span>
              <span className="word-example" lang="en">{example.slice(0, at)}<mark>{example.slice(at, end)}</mark>{example.slice(end)}</span>
              {variant && <small>Trong sách · {source}</small>}
            </>}
          </span>
        </span>
        <span className="word-hint"><RotateCw size={15} />{flipped ? 'Về mặt trước' : 'Lật thẻ'}</span>
      </button>
      <Pronounce term={term} />
    </div>
  )
}

function shuffle(list) {
  const order = [...list]
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export default function Vocabulary({ state, level, refresh }) {
  const topics = vocabulary[level]
  const pictures = topicArt[level]
  const storage = level.toLowerCase() + '-words:' + location.pathname + ':' + state.user.id
  const [selected, select] = useState(() => localStorage.getItem(storage))
  const [review, setReview] = useState(false)
  // Half of the B1 words are in the A2 list too.
  const [fresh, setFresh] = useState(false)
  const [mixed, setMixed] = useState(null)
  const [flipped, setFlipped] = useState(false)
  const [showTopics, setShowTopics] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const narrow = useNarrow()
  const known = new Set(state.known)
  const index = Math.max(0, topics.findIndex(t => t.cards.some(c => c.id === selected)))
  const topic = topics[index]
  const learned = countKnown(topic, known)
  const order = mixed || topic.cards
  const cards = order.filter(c => (!review || !known.has(c.id)) && (!fresh || !c.ket))
  const position = Math.max(0, cards.findIndex(c => c.id === selected))
  const card = cards[position]
  const remembered = known.has(card?.id)
  function show(next) {
    if (next) {
      select(next.id)
      localStorage.setItem(storage, next.id)
    }
    setFlipped(false)
    setError('')
  }
  function choose(i, item) {
    show(item || topics[i].cards[0])
    if (item?.ket) setFresh(false)
    setMixed(null)
    setReview(false)
    setShowTopics(false)
  }
  function move(step) {
    if (cards.length > 1 && !busy) show(cards[(position + cards.length + step) % cards.length])
  }
  function mix() {
    const next = mixed ? null : shuffle(topic.cards)
    setMixed(next)
    show((next || topic.cards).find(c => !review || !known.has(c.id)))
  }
  function filter() {
    setReview(!review)
    show(review ? order[0] : order.find(c => !known.has(c.id)))
  }
  function skip() {
    setFresh(!fresh)
    setFlipped(false)
  }
  async function mark() {
    setBusy(true)
    try {
      await api('word', { card: card.id, known: !remembered })
      await refresh()
      if (review) show(cards.length > 1 ? cards[(position + 1) % cards.length] : undefined)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }
  useEffect(() => {
    function navigate(e) {
      if (showTopics || !card || busy || e.ctrlKey || e.metaKey || e.altKey ||
        e.target.closest('input,select,textarea,[role="dialog"]') || document.querySelector('[role="dialog"]')) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        move(e.key === 'ArrowLeft' ? -1 : 1)
      } else if (e.code === 'Space' && !e.target.closest('button')) {
        e.preventDefault()
        setFlipped(v => !v)
      }
    }
    window.addEventListener('keydown', navigate)
    return () => window.removeEventListener('keydown', navigate)
  })
  const picker = <Topics {...{ topics, pictures, index, known, choose }} />
  return (
    <>
      <Head title="Vocabulary" meta={[topics.length + ' chủ đề',
        'Đã nhớ ' + known.size + '/' + levels[level].words + ' thẻ']}>
        {level === 'PET' && <button className={'soft' + (fresh ? ' on' : '')} aria-pressed={fresh} disabled={busy} onClick={skip}
          title="Chỉ học từ chưa có trong danh sách KET"><Sparkles size={17} /><span>Từ mới so với KET</span></button>}
        <button className={'soft' + (review ? ' on' : '')} aria-pressed={review} disabled={busy} onClick={filter}
          title="Chỉ ôn từ chưa nhớ"><CircleCheck size={17} /><span>Từ chưa nhớ</span></button>
        <button className={'soft' + (mixed ? ' on' : '')} aria-pressed={!!mixed} disabled={busy || !card} onClick={mix}>
          <Shuffle size={17} /><span>Trộn thẻ</span></button>
      </Head>
      <div className="vocabulary">
        {!narrow && <aside className="panel">{picker}</aside>}
        <section className="panel word-deck">
          <div className="word-title">
            <Art of={pictures[index]} />
            <div><h2 lang="en">{topic.title}</h2><small>{topic.vi}</small></div>
            {narrow && <button className="soft" onClick={() => setShowTopics(true)}>Chủ đề<ChevronDown size={15} /></button>}
          </div>
          <div className="word-status">
            <progress aria-label="Đã nhớ trong chủ đề" max={topic.cards.length} value={learned} />
            <small>Đã nhớ {learned}/{topic.cards.length}</small>
            <b aria-live="polite">{card ? 'Thẻ ' + (position + 1) + '/' + cards.length : 'Hoàn thành'}</b>
          </div>
          {card ? <>
            <Flashcard card={card} flipped={flipped} flip={() => setFlipped(!flipped)} picture={pictures[index]} />
            <div className="word-actions">
              <button className="soft" aria-label="Thẻ trước" disabled={cards.length < 2 || busy} onClick={() => move(-1)}>
                <ArrowLeft size={19} /><span>Trước</span></button>
              <button className={remembered ? 'soft' : 'primary'} disabled={busy}
                aria-pressed={remembered} onClick={mark}><CircleCheck size={18} />
                {remembered ? 'Đã nhớ · Bỏ dấu' : 'Đánh dấu đã nhớ'}</button>
              <button className="soft" aria-label="Thẻ tiếp" disabled={cards.length < 2 || busy} onClick={() => move(1)}>
                <span>Tiếp</span><ArrowRight size={19} /></button>
            </div>
          </> : <div className="word-finished">
            <Art of="🎉" /><h3>Bạn đã nhớ hết {fresh ? 'từ mới' : 'thẻ'} trong chủ đề này!</h3>
            <button className="soft" onClick={filter}>Xem lại tất cả</button>
          </div>}
          {error && <small className="error" role="alert">{error}</small>}
          <small className="word-source">{sources[level]} · trang {topic.page}. IPA Anh–Anh, nghĩa và ví dụ được bổ sung cho bài học.</small>
        </section>
      </div>
      {showTopics && <Modal title="Chọn chủ đề" close={() => setShowTopics(false)}>{picker}</Modal>}
    </>
  )
}
