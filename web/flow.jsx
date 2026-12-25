import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

export function useMedia(query) {
  const [match, set] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const update = () => set(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return match
}
// Phones, upright or on their side. work.css uses the same condition.
export const useNarrow = () => useMedia('(max-width: 760px), (max-height: 480px)')
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// A block as tall as the screen whose content runs on into columns, like the pages of a book.
export function useFlow() {
  const node = useRef(null)
  const [view, setView] = useState({ page: 0, pages: 1, step: 1, width: 0 })
  const latest = useRef(view)
  latest.current = view
  const go = useCallback((page, jump) => {
    const { step, pages } = latest.current
    node.current?.scrollTo({
      left: Math.max(0, Math.min(pages - 1, page)) * step,
      behavior: jump || calm() ? 'auto' : 'smooth',
    })
  }, [])
  const show = useCallback((target, jump) => {
    const el = node.current
    if (!el || !target || !el.contains(target)) return
    const left = target.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft
    go(Math.floor((left + 4) / latest.current.step), jump)
  }, [go])
  return { node, view, setView, latest, go, show, pages: view.pages, page: Math.min(view.page, view.pages - 1) }
}

const WIDE = [24, 22, 20, 19, 18, 17, 16, 15, 14]
const PHONE = [17, 16, 15, 14]
const READABLE = 15

// Use the largest text that fits on one page. Longer content keeps a readable size and gets more pages.
export function Flow({ flow, refit = '', sizes, className = '', children, ...props }) {
  const { node, latest, setView } = flow
  const narrow = useNarrow()
  const list = sizes || (narrow ? PHONE : WIDE)
  const measure = useRef()
  const turned = useRef(0)
  measure.current = (fit) => {
    const el = node.current
    if (!el?.clientWidth || !el.clientHeight) return
    el.classList.remove('tall')
    const style = getComputedStyle(el)
    const padding = parseFloat(style.paddingLeft)
    const step = el.clientWidth - padding - parseFloat(style.paddingRight) + (parseFloat(style.columnGap) || 0)
    // Only the content counts. The empty part of the last page must not change how far one can scroll.
    const count = () => {
      const start = el.getBoundingClientRect().left - el.scrollLeft + padding
      const ends = [...el.children].filter((x) => x.className !== 'flow-page')
        .flatMap((x) => Array.from(x.getClientRects(), (r) => r.right - start))
      return Math.max(1, Math.ceil((Math.max(0, ...ends) - 2) / step))
    }
    const tall = () => el.scrollHeight > el.clientHeight + 2
    // A card or a question that runs on into the next column, although it should stay whole.
    const torn = () => [...el.children].filter((x) => x.getClientRects().length > 1 &&
      !x.matches('.reading, .transcript, .q-passage, .notes, .mailbox')).length
    if (fit) {
      let best
      // A low window gets no very large text, even for a short exercise.
      const top = Math.max(18, el.clientHeight / 26)
      for (const size of list) {
        if (size > top) continue
        el.style.fontSize = size + 'px'
        const cost = count() + (tall() ? 50 : 0) + torn()
        if (cost === 1) {
          best = { size }
          break
        }
        if (!best || (size >= READABLE && cost < best.cost)) best = { size, cost }
      }
      el.style.fontSize = best.size + 'px'
    }
    const pages = count()
    // One block higher than the page, on a very small window. Let that page move vertically.
    el.classList.toggle('tall', tall())
    const width = el.clientWidth
    const old = latest.current
    if (old.pages !== pages || old.width !== width || Math.abs(old.step - step) > 0.5) {
      setView({ page: Math.min(pages - 1, Math.round(el.scrollLeft / step)), pages, step, width })
    }
  }
  useLayoutEffect(() => measure.current(true), [refit, list.join()])
  useLayoutEffect(() => measure.current(false))
  useEffect(() => {
    let active = true
    const refresh = () => active && measure.current(true)
    const observer = new ResizeObserver(refresh)
    observer.observe(node.current)
    document.fonts?.ready.then(refresh)
    return () => {
      active = false
      observer.disconnect()
    }
  }, [])
  // Keep the same page, or the box being typed in, after the window changes size.
  useLayoutEffect(() => {
    const el = node.current
    if (el.contains(document.activeElement)) flow.show(document.activeElement, true)
    else el.scrollLeft = latest.current.page * flow.view.step
  }, [flow.view.step, flow.view.pages])
  function scrolled() {
    const page = Math.round(node.current.scrollLeft / latest.current.step)
    if (page !== latest.current.page) setView((v) => ({ ...v, page }))
  }
  function wheel(e) {
    const now = Date.now()
    if (flow.pages < 2 || e.ctrlKey || Math.abs(e.deltaY) < 12 || now - turned.current < 420 ||
      e.target.closest('textarea:focus, select, .tall')) return
    turned.current = now
    flow.go(flow.page + Math.sign(e.deltaY))
  }
  return (
    <div ref={node} className={'flow ' + className} onScroll={scrolled} onWheel={wheel}
      onLoadCapture={() => measure.current(true)} {...props}>
      {children}
      {flow.pages > 1 && Array.from({ length: flow.pages }, (_, i) => (
        <i key={i} className="flow-page" aria-hidden="true"
          style={{ left: i * flow.view.step, width: flow.view.width }} />
      ))}
    </div>
  )
}

export function Pages({ flow }) {
  if (flow.pages < 2) return null
  return (
    <div className="pages" role="group" aria-label="Các trang của phần này">
      {flow.pages < 8 && Array.from({ length: flow.pages }, (_, i) => (
        <button key={i} aria-label={'Trang ' + (i + 1)} aria-current={i === flow.page ? 'page' : undefined}
          onClick={() => flow.go(i)} />
      ))}
      <small>Trang {flow.page + 1}/{flow.pages}</small>
    </div>
  )
}

// For a list or a reading text that turns its pages on its own.
export function Turner({ flow, children }) {
  if (flow.pages < 2 && !children) return null
  return (
    <div className="turner">
      {children}
      {flow.pages > 1 && <>
        <button className="icon" aria-label="Trang trước" disabled={!flow.page} onClick={() => flow.go(flow.page - 1)}>
          <ChevronLeft size={18} /></button>
        <small>Trang {flow.page + 1}/{flow.pages}</small>
        <button className="icon" aria-label="Trang sau" disabled={flow.page + 1 >= flow.pages} onClick={() => flow.go(flow.page + 1)}>
          <ChevronRight size={18} /></button>
      </>}
    </div>
  )
}

// A list that fills the space it is given and turns its own pages.
export function Paged({ children, col = 29, watch = '', className = '', style }) {
  const flow = useFlow()
  return (
    <div className={'paged ' + className} style={style}>
      <Flow flow={flow} refit={watch} sizes={[16, 15, 14]} style={{ '--col': col + 'em' }}>{children}</Flow>
      <Turner flow={flow} />
    </div>
  )
}

// One pair of buttons leads through the pages of an exercise and then to the next exercise.
export function WorkFoot({ flow, first, back, next, label, icon, busy, children, paging = 'Trang' }) {
  const before = flow && flow.page > 0
  const after = flow && flow.page + 1 < flow.pages
  useEffect(() => {
    function key(e) {
      if (!flow || !['PageDown', 'PageUp'].includes(e.key) || e.ctrlKey || e.metaKey || e.altKey ||
        document.querySelector('[role="dialog"]')) return
      e.preventDefault()
      flow.go(flow.page + (e.key === 'PageDown' ? 1 : -1))
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <footer className="work-foot">
      <button className="soft" disabled={busy || (first && !before)}
        onClick={() => (before ? flow.go(flow.page - 1) : back())}>
        <ArrowLeft size={17} /><span>{before ? paging + ' trước' : 'Trước'}</span>
      </button>
      <div className="work-mid">
        {flow && <Pages flow={flow} />}
        {children}
      </div>
      <button className="primary" disabled={busy} onClick={() => (after ? flow.go(flow.page + 1) : next())}>
        <span>{after ? paging + ' sau' : label}</span>{!after && icon || <ArrowRight size={17} />}
      </button>
    </footer>
  )
}

// Choose the largest text size at which a whole block fits inside its frame.
export function useFit(deps, min, max) {
  const node = useRef(null)
  const fit = useRef()
  fit.current = () => {
    const el = node.current
    if (!el?.clientHeight) return
    const fits = (size) => {
      el.style.fontSize = size + 'px'
      return el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1
    }
    if (fits(max)) return
    let low = min, high = max
    while (high - low > 0.2) {
      const middle = (low + high) / 2
      if (fits(middle)) low = middle
      else high = middle
    }
    fits(low)
  }
  useLayoutEffect(() => fit.current(), [...deps, min, max])
  useEffect(() => {
    if (!node.current) return
    let active = true
    const refresh = () => active && fit.current()
    const observer = new ResizeObserver(refresh)
    observer.observe(node.current)
    document.fonts?.ready.then(refresh)
    return () => {
      active = false
      observer.disconnect()
    }
  }, deps)
  return node
}
