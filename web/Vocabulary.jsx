import React, { useEffect, useRef, useState } from 'react'
import {
  AlarmClock, Apple, ArrowLeft, ArrowRight, Bike, BookA, BriefcaseBusiness, Building2,
  Check, ChevronDown, CircleCheck, CloudSun, Clapperboard, Gamepad2, GraduationCap,
  HeartPulse, House, Landmark, MapPin, MessageSquare, Mountain, Palette, Plane,
  Plug, RotateCw, Ruler, ScrollText, Search, Shirt, ShoppingBag, Shuffle, Smile,
  Trees, UsersRound, Volume2,
} from 'lucide-react'
import { vocabulary, cardIds, partsOfSpeech, exampleIndex } from '../data/vocabulary'
import { api, Modal } from './common'
import './vocabulary.css'

const symbols = [Plug, Shirt, Palette, MessageSquare, ScrollText, GraduationCap, Clapperboard,
  UsersRound, Apple, HeartPulse, Gamepad2, House, Ruler, Smile, Building2, Mountain, MapPin,
  Landmark, ShoppingBag, Bike, Trees, AlarmClock, Plane, CloudSun, BriefcaseBusiness]
const simplify = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')
const matches = (q, ...fields) => fields.some(text => simplify(text).includes(q))
const countKnown = (topic, known) => topic.cards.filter(c => known.has(c.id)).length

function Topics({ index, known, choose }) {
  const [query, setQuery] = useState('')
  const current = useRef()
  const q = simplify(query.trim())
  useEffect(() => {
    if (q || !current.current) return
    const button = current.current
    const panel = button.parentNode
    if (button.offsetTop < panel.scrollTop ||
        button.offsetTop + button.offsetHeight > panel.scrollTop + panel.clientHeight) {
      panel.scrollTop = button.offsetTop - panel.clientHeight / 3
    }
  }, [index, q])
  const topics = vocabulary.flatMap((topic, i) => {
    if (q && !matches(q, topic.title, topic.vi)) return []
    const Icon = symbols[i]
    return (
      <button key={topic.title} aria-pressed={index === i} ref={index === i ? current : null}
        onClick={() => { setQuery(''); choose(i) }}>
        <Icon size={19} />
        <span><b>{topic.title}</b><small>{topic.vi}</small></span>
        <small>{countKnown(topic, known)}/{topic.cards.length}</small>
      </button>
    )
  })
  const results = q && vocabulary.flatMap((topic, i) =>
    topic.cards.filter(c => matches(q, c.term, c.vi, c.source)).map(c => (
      <button key={c.id} onClick={() => { setQuery(''); choose(i, c) }}>
        <BookA size={17} /><span><b>{c.term}</b><small>{topic.title}</small></span>
        {known.has(c.id) && <Check size={17} />}
      </button>
    )))
  return (
    <div className="word-picker">
      <label><Search size={18} /><input aria-label="Tìm chủ đề hoặc từ" type="search"
        placeholder="Tìm chủ đề hoặc từ…" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <div className="word-list" key={q}>
        {topics}
        {results}
        {!topics.length && !results.length && <p>Không tìm thấy. Thử một từ khác nhé.</p>}
      </div>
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

function Flashcard({ card, flipped, flip, Icon }) {
  const { term, ipa, example, source, pos, vi } = card
  const at = exampleIndex(card)
  const end = at + term.length
  const variant = source.replace(/ \((?:n|v|adj)(?: & (?:n|v|adj))?\)$/, '') !== term
  return (
    <div className="word-stage">
      <button className={'word-card' + (flipped ? ' back' : '')} aria-pressed={flipped}
        onClick={flip} aria-keyshortcuts="Space" title="Lật thẻ">
        <span key={card.id + flipped} className="word-face">
          {!flipped && <span className="word-symbol"><Icon size={34} /></span>}
          <strong lang="en" className={term.length > 14 ? 'long' : ''}>{term}</strong>
          {flipped && <>
            <span className="word-ipa" lang="en-GB">/{ipa}/</span>
            <span className="word-gloss"><span>{partsOfSpeech[pos]}</span>{vi}</span>
            <span className="word-example" lang="en">{example.slice(0, at)}<mark>{example.slice(at, end)}</mark>{example.slice(end)}</span>
            {variant && <small>Trong sách · {source}</small>}
          </>}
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

export default function Vocabulary({ state, refresh }) {
  const storage = 'ket-words:' + location.pathname + ':' + state.user.id
  const [selected, select] = useState(() => localStorage.getItem(storage))
  const [review, setReview] = useState(false)
  const [mixed, setMixed] = useState(null)
  const [flipped, setFlipped] = useState(false)
  const [showTopics, setShowTopics] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const known = new Set(state.known)
  const index = Math.max(0, vocabulary.findIndex(t => t.cards.some(c => c.id === selected)))
  const topic = vocabulary[index]
  const learned = countKnown(topic, known)
  const order = mixed || topic.cards
  const cards = review ? order.filter(c => !known.has(c.id)) : order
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
    show(item || vocabulary[i].cards[0])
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
  const picker = <Topics {...{ index, known, choose }} />
  return (
    <section className="vocabulary">
      <div className="word-heading">
        <h2>Vocabulary</h2>
        <span>{vocabulary.length} chủ đề · Đã nhớ {known.size}/{cardIds.size} thẻ</span>
      </div>
      <div className="word-grid">
        <aside className="panel word-sidebar">{picker}</aside>
        <section className="panel word-deck">
          <div className="word-title">
            <div><h3>{topic.title}</h3><small>{topic.vi}</small></div>
            <button className="soft" onClick={() => setShowTopics(true)}>Chủ đề <ChevronDown size={15} /></button>
          </div>
          <div className="word-status">
            <small>Đã nhớ {learned}/{topic.cards.length}</small>
            <progress className="learner-meter" aria-label="Đã nhớ trong chủ đề" max={topic.cards.length} value={learned} />
            <b aria-live="polite">{card ? (position + 1) + ' / ' + cards.length : 'Hoàn thành'}</b>
          </div>
          {card ? <>
            <Flashcard card={card} flipped={flipped} flip={() => setFlipped(!flipped)} Icon={symbols[index]} />
            <div className="word-actions">
              <button aria-label="Thẻ trước" disabled={cards.length < 2 || busy} onClick={() => move(-1)}>
                <ArrowLeft size={19} /><span>Trước</span></button>
              <button className={remembered ? 'soft' : 'primary'} disabled={busy}
                aria-pressed={remembered} onClick={mark}><CircleCheck size={18} />
                {remembered ? 'Đã nhớ · Bỏ dấu' : 'Đánh dấu đã nhớ'}</button>
              <button aria-label="Thẻ tiếp" disabled={cards.length < 2 || busy} onClick={() => move(1)}>
                <span>Tiếp</span><ArrowRight size={19} /></button>
            </div>
          </> : <div className="word-finished">
            <CircleCheck size={46} /><h3>Bạn đã nhớ hết thẻ trong chủ đề này!</h3>
            <button className="soft" onClick={filter}>Xem lại tất cả</button>
          </div>}
          {error && <small className="error" role="alert">{error}</small>}
          <div className="word-options">
            <label><input type="checkbox" checked={review} onChange={filter} disabled={busy} />Chỉ ôn từ chưa nhớ</label>
            <button aria-pressed={!!mixed} disabled={busy || !card} onClick={mix}>
              <Shuffle size={16} />{mixed ? 'Thứ tự gốc' : 'Trộn thẻ'}</button>
          </div>
        </section>
      </div>
      <small className="word-source">KET Vocabulary List · UCLES 2009 · Appendix 3 · Trang {topic.page}. IPA Anh–Anh, nghĩa và ví dụ được bổ sung cho bài học.</small>
      {showTopics && <Modal title="Chọn chủ đề" close={() => setShowTopics(false)}>{picker}</Modal>}
    </section>
  )
}
