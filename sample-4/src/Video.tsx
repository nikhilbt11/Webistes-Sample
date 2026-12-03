import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, Check, Clapperboard, Pause, Play, TrendingUp } from 'lucide-react'
import { chapters, VSL_DURATION } from './content'

const waveform = [12, 19, 11, 24, 33, 22, 39, 54, 31, 19, 35, 49, 60, 46, 65, 37, 23, 48, 68, 47, 36, 62, 72, 45, 30, 43, 65, 51, 27, 42, 58, 38, 49, 32, 48, 60, 31, 17, 37, 28, 21, 33, 19, 12]
const timestamp = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export function GrowthChart({ variant = 0 }: { variant?: number }) {
  const gradient = useId()
  const lines = [
    'M0 95 C 27 95 24 75 48 78 S79 91 102 66 136 84 158 53 197 69 220 34 251 58 280 11',
    'M0 98 C 30 98 34 83 58 79 S83 81 117 70 152 75 178 45 205 64 232 29 249 45 280 14',
    'M0 102 C 29 96 35 84 56 83 S71 96 110 77 143 61 163 63 192 40 217 46 241 21 280 9',
  ]
  return (
    <svg className="growth-chart" viewBox="0 0 280 112" fill="none" aria-hidden="true" preserveAspectRatio="none">
      <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="112" gradientUnits="userSpaceOnUse"><stop stopColor="currentColor" stopOpacity=".32" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
      <path d="M0 28H280M0 55H280M0 82H280M0 110H280" stroke="currentColor" strokeOpacity=".18" strokeDasharray="4 5" />
      <path d={`${lines[variant]} L280 112 H0 Z`} fill={`url(#${gradient})`} />
      <path d={lines[variant]} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export default function Video() {
  const [elapsed, setElapsed] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [opened, setOpened] = useState(false)
  const playback = useRef<HTMLButtonElement>(null)
  const chapterIndex = elapsed >= chapters[2].start ? 2 : elapsed >= chapters[1].start ? 1 : 0
  const chapter = chapters[chapterIndex]
  const ChapterIcon = chapter.icon
  const isPlaying = playing && elapsed < VSL_DURATION

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => setElapsed((current) => Math.min(VSL_DURATION, current + 1)), 1000)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  function toggle() {
    setOpened(true)
    if (elapsed === VSL_DURATION) setElapsed(0)
    setPlaying(!isPlaying)
  }

  const style = { '--progress': `${elapsed / VSL_DURATION * 100}%` } as CSSProperties

  return (
    <div className="video" aria-label="Simulated four-minute outbound strategy breakdown">
      <div className={isPlaying ? 'film is-playing' : 'film'}>
        <div className="film-top">
          <span><Clapperboard size={15} /> The outbound engine</span>
          <span className="film-duration"><span /> INTERACTIVE PREVIEW</span>
        </div>
        <div className="film-content">
          <div className="film-intro">
            <p className="film-kicker"><ChapterIcon size={16} /> CHAPTER {String(chapterIndex + 1).padStart(2, '0')}</p>
            <h2>{chapter.heading}</h2>
            {!opened && <p className="film-summary">{chapter.line}</p>}
            {opened && <ul className="takeaways" aria-label="Key takeaways">{chapter.takeaways.map((text) => <li key={text}><Check size={14} /> {text}</li>)}</ul>}
            {!opened && <button className="play-primary" type="button" onClick={() => {
              toggle()
              playback.current?.focus({ preventScroll: true })
            }}><span><Play size={20} fill="currentColor" /></span> Play breakdown</button>}
          </div>
          <div className="film-visual" aria-hidden="true">
            <div className="film-panel">
              <div className="film-panel-top"><span><TrendingUp size={16} /> PIPELINE MODEL</span><ArrowUpRight size={16} /></div>
              <div className="film-metric">{chapter.metric}</div>
              <div className="film-metric-label">{chapter.metricLabel}</div>
              <GrowthChart variant={chapterIndex} />
            </div>
            <div className="waveform">{waveform.map((height, index) => <i key={index} style={{ '--height': `${height}%`, '--delay': `${(index % 11) * -.087}s` } as CSSProperties} />)}</div>
          </div>
        </div>
        <div className="film-controls">
          <button ref={playback} className="film-toggle" type="button" aria-label={isPlaying ? 'Pause breakdown' : 'Play or resume breakdown'} onClick={toggle}>
            {isPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
          </button>
          <span className="timeline-text">{timestamp(elapsed)}</span>
          <input className="film-range" type="range" min="0" max={VSL_DURATION} value={elapsed} style={style} aria-label="Breakdown playback position" aria-valuetext={`${timestamp(elapsed)} of 4:00`} onChange={(event) => { setOpened(true); setElapsed(Number(event.target.value)) }} />
          <span className="timeline-text">4:00</span>
        </div>
      </div>
      <div className="chapter-list" role="group" aria-label="Video chapters">
        {chapters.map((item, index) => (
          <button type="button" key={item.title} aria-pressed={index === chapterIndex}
            onClick={() => { setElapsed(item.start); setPlaying(false); setOpened(true) }}>
            <span>{String(index + 1).padStart(2, '0')}.</span> {item.title}
          </button>
        ))}
      </div>
    </div>
  )
}
