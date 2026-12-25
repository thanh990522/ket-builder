import React, { useLayoutEffect, useRef, useState } from 'react'
import { ListMusic, Pause, Play, RotateCcw, RotateCw } from 'lucide-react'
import timings from '../data/listening.json'

function duration(seconds) {
  const value = Math.max(0, Math.floor(seconds))
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0')
}

// Plays a whole file, or one part of a longer recording. The recording itself stays unchanged.
export default function Player({ title, src, start = 0, length: fixed, next, review = false, lazy = false }) {
  const player = useRef(null)
  const advancing = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [continuous, setContinuous] = useState(!review)
  const [elapsed, setElapsed] = useState(0)
  const [total, setTotal] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [error, setError] = useState('')
  const length = fixed ?? total
  function seek(seconds) {
    const value = Math.max(0, Math.min(length, seconds))
    setElapsed(value)
    const audio = player.current
    if (audio.readyState > 0) audio.currentTime = start + value
  }
  useLayoutEffect(() => {
    // Automatic transitions do not reload or seek the recording between two parts.
    if (advancing.current) {
      advancing.current = false
      setElapsed(Math.max(0, player.current.currentTime - start))
    } else {
      player.current.pause()
      seek(0)
    }
  }, [start, src])
  function update() {
    const audio = player.current
    if (!audio.readyState || audio.seeking || advancing.current) return
    const offset = audio.currentTime - start
    setElapsed(Math.min(length, Math.max(0, offset)))
    if (fixed && offset >= length && !audio.paused) {
      if (next && continuous) {
        advancing.current = true
        next()
      } else {
        audio.pause()
        setElapsed(length)
      }
    }
  }
  async function play() {
    const audio = player.current
    setError('')
    if ((length && elapsed >= length - 0.1) || audio.ended) seek(0)
    audio.playbackRate = speed
    try {
      await audio.play()
    } catch (e) {
      if (e.name !== 'AbortError') setError('Không phát được bản nghe. Hãy thử lại.')
    }
  }
  return (
    <div className="player">
      <audio
        src={src}
        ref={player}
        preload={lazy ? 'none' : 'metadata'}
        onLoadedMetadata={() => {
          setTotal(player.current.duration)
          if (elapsed) seek(elapsed)
          else player.current.currentTime = start
        }}
        onTimeUpdate={update}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setError('Không tải được bản nghe. Hãy tải lại trang.')}
      />
      <button className="player-main" aria-label={playing ? 'Tạm dừng' : 'Phát ' + title}
        onClick={() => (playing ? player.current.pause() : play())}>
        {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
      </button>
      <div className="player-line">
        <span><b>{title}</b><small>{duration(elapsed)} / {length ? duration(length) : '–:––'}</small></span>
        <input type="range" aria-label="Vị trí nghe" min={0} max={length || 1} step="0.1" value={elapsed}
          onChange={(e) => seek(+e.target.value)} />
      </div>
      <div className="player-tools">
        <button aria-label="Lùi 10 giây" title="Lùi 10 giây" onClick={() => seek(elapsed - 10)}><RotateCcw size={17} /></button>
        <button aria-label="Tiến 10 giây" title="Tiến 10 giây" onClick={() => seek(elapsed + 10)}><RotateCw size={17} /></button>
        <select aria-label="Tốc độ phát" value={speed} onChange={(e) => {
          setSpeed(+e.target.value)
          player.current.playbackRate = +e.target.value
        }}>
          {[0.5, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2].map((s) => <option key={s} value={s}>{s}×</option>)}
        </select>
        {next && (
          <button aria-pressed={continuous} aria-label="Tự chuyển sang phần tiếp theo"
            title="Tự chuyển sang phần tiếp theo" onClick={() => setContinuous(!continuous)}><ListMusic size={17} /></button>
        )}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  )
}

export function CollinsPlayer({ test, part, next, ...props }) {
  const { marks } = timings[test - 1]
  return <Player title={'Listening · Part ' + part} start={marks[part - 1]} length={marks[part] - marks[part - 1]}
    next={part < 5 ? next : null} {...props} />
}
