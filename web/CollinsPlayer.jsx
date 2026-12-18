import React, { useLayoutEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react'
import timings from '../data/listening.json'

function duration(seconds) {
  const value = Math.max(0, Math.floor(seconds))
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0')
}

// The MP3 stays unchanged. The slider and replay button use the current part's time base.
export default function CollinsPlayer({ test, part, src, next, review = false, admin = false }) {
  const player = useRef(null)
  const advancing = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [continuous, setContinuous] = useState(!review)
  const [elapsed, setElapsed] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [error, setError] = useState('')
  const { marks } = timings[test - 1]
  const start = marks[part - 1]
  const length = marks[part] - start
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
  }, [test, part, src])
  function update() {
    const audio = player.current
    if (!audio.readyState || audio.seeking || advancing.current) return
    const offset = audio.currentTime - start
    setElapsed(Math.min(length, Math.max(0, offset)))
    if (offset >= length && !audio.paused) {
      if (part < 5 && next && continuous) {
        advancing.current = true
        next()
      } else {
        audio.pause()
        setElapsed(length)
      }
    }
  }
  async function play(replay = false) {
    const audio = player.current
    setError('')
    if (replay || elapsed >= length - 0.1 || audio.ended) seek(0)
    audio.playbackRate = speed
    try {
      await audio.play()
    } catch (e) {
      if (e.name !== 'AbortError') setError('Không phát được bản nghe. Hãy thử lại.')
    }
  }
  return (
    <div className="audio-box collins">
      <div className="between">
        <strong>Listening · Part {part}</strong>
        <small>Bản gốc Collins</small>
      </div>
      <audio
        src={src}
        ref={player}
        preload={admin ? 'none' : 'metadata'}
        onLoadedMetadata={() => seek(elapsed)}
        onTimeUpdate={update}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setError('Không tải được bản nghe Collins.')}
      />
      <div className="playline">
        <button
          className="play-round"
          aria-label={playing ? 'Tạm dừng' : 'Phát bản gốc'}
          onClick={() => (playing ? player.current.pause() : play())}
        >
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </button>
        <input
          type="range"
          aria-label="Vị trí nghe trong phần"
          min={0}
          max={length}
          step="0.1"
          value={elapsed}
          onChange={(e) => seek(+e.target.value)}
        />
        <small>
          {duration(elapsed)} / {duration(length)}
        </small>
      </div>
      <div className="between controls">
        <button aria-label="Lùi 10 giây" onClick={() => seek(elapsed - 10)}>
          <RotateCcw />
          10s
        </button>
        <button onClick={() => play(true)}>Phát lại</button>
        <button aria-label="Tiến 10 giây" onClick={() => seek(elapsed + 10)}>
          10s
          <RotateCw />
        </button>
        <select
          aria-label="Tốc độ phát"
          value={speed}
          onChange={(e) => {
            setSpeed(+e.target.value)
            player.current.playbackRate = +e.target.value
          }}
        >
          {[0.5, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2].map((s) => (
            <option key={s} value={s}>
              {s}×
            </option>
          ))}
        </select>
      </div>
      {next && part < 5 && (
        <label className="inline auto-next">
          <input
            type="checkbox"
            checked={continuous}
            onChange={(e) => setContinuous(e.target.checked)}
          />
          Tự động chuyển sang phần tiếp theo
        </label>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
