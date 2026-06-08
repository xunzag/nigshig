import { useState, useEffect } from 'react'
import { ROSTER } from '../../data'
import PlayerCard from './PlayerCard'

const MAPS = ['ASCENT', 'BIND', 'SPLIT', 'HAVEN', 'BREEZE', 'LOTUS', 'PEARL']
const MAP = MAPS[Math.floor(Math.random() * MAPS.length)]

export default function Roster() {
  const [openIdx, setOpenIdx]   = useState(-1)
  const [timer, setTimer]       = useState(87)

  useEffect(() => {
    const id = setInterval(() => setTimer(t => (t <= 1 ? 87 : t - 1)), 1000)
    return () => clearInterval(id)
  }, [])

  const timerStr = `0:${String(timer).padStart(2, '0')}`

  return (
    <section className="section dark agent-select-section" id="roster">
      <div className="shell">

        {/* ── Agent Select Header ── */}
        <div className="as-header">
          <div className="as-map-info">
            <span className="as-map-eyebrow">MAP</span>
            <span className="as-map-name">{MAP}</span>
            <span className="as-mode">COMPETITIVE</span>
          </div>

          <div className="as-center">
            <div className="as-timer-wrap">
              <div className="as-timer">{timerStr}</div>
              <div className="as-timer-label">AGENT SELECT</div>
            </div>
            <div className="as-vs-strip">
              <span className="as-team-side">
                {[...Array(6)].map((_, i) => (
                  <span key={i} className={`as-dot${i < 3 ? ' filled' : ''}`} />
                ))}
                <span className="as-team-name">NIG</span>
              </span>
              <span className="as-vs">VS</span>
              <span className="as-team-side">
                <span className="as-team-name">SHIG</span>
                {[...Array(6)].map((_, i) => (
                  <span key={i} className="as-dot" />
                ))}
              </span>
            </div>
          </div>

          <div className="as-header-right">
            <span className="as-section-id">02 / ROSTER</span>
            <span className="as-section-hint">tap card to lock in · tap again to unlock</span>
          </div>
        </div>

        {/* ── Grid ── */}
        <div className="as-grid">
          {ROSTER.map((p, i) => (
            <PlayerCard
              key={p.ign}
              p={p}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              index={i}
            />
          ))}
        </div>

        <div className="as-footer">
          <span className="as-footer-text">
            * all agents self-selected &middot; kiwi&rsquo;s agents have not been verified as valorant agents &middot; audit pending
          </span>
        </div>

      </div>
    </section>
  )
}
