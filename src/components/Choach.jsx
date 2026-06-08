import { useState, useEffect } from 'react'
import { CHOACH } from '../data'

const REVIEW_ROWS = [
  { label: 'TACTICAL IQ',      stars: 1 },
  { label: 'COMMUNICATION',    stars: 1 },
  { label: 'STRAT COMPLEXITY', stars: 1 },
  { label: 'ADAPTABILITY',     stars: 1 },
  { label: 'MS PAINT SKILLS',  stars: 5 },
  { label: 'TAXI EFFICIENCY',  stars: 5 },
]

const KILL_FEED = [
  { killer: 'C1umsy',  weapon: 'ms paint',       victim: 'coaching career'    },
  { killer: 'Choach',  weapon: 'taxi',            victim: 'pro contract'       },
  { killer: 'team',    weapon: 'kick vote (5/5)', victim: 'passed unanimously' },
  { killer: 'C1umsy',  weapon: 'red arrow',       victim: 'tactical depth'     },
]

function Stars({ count }) {
  return (
    <span className="pr-stars">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`pr-star${i < count ? ' filled' : ''}`}>
          {i < count ? '★' : '☆'}
        </span>
      ))}
    </span>
  )
}

function CCTVClock() {
  const [ts, setTs] = useState('')
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const d = now.toISOString().slice(0, 10)
      const t = now.toTimeString().slice(0, 8)
      setTs(`${d} · ${t}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="cctv-timestamp">{ts}</span>
}

export default function Choach() {
  const [revealed,   setRevealed]   = useState(false)
  const [rankGlitch, setRankGlitch] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setRevealed(true), 1400)
    return () => clearTimeout(t1)
  }, [])

  useEffect(() => {
    if (!revealed) return
    const t1 = setTimeout(() => setRankGlitch(true),  300)
    const t2 = setTimeout(() => setRankGlitch(false), 750)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [revealed])

  return (
    <section className="section dark choach-section" id="choach">
      <div className="shell">

        <div className="section-head" data-reveal>
          <div className="num">04 / STAFF</div>
          <h2>Head Choach.</h2>
          <div className="tag">do not &mdash; actually &mdash; call him Coach. or do.</div>
        </div>

        <div className="choach-layout">

          {/* ── LEFT: CCTV + Rank Card ── */}
          <div className="choach-left" data-reveal>

            {/* CCTV frame */}
            <div className="cctv-frame">
              <div className="cctv-scanlines" aria-hidden="true" />
              <div className="cctv-noise"     aria-hidden="true" />
              <img src={CHOACH.photo} alt="C1umsy" className="cctv-img" />

              {/* HUD top */}
              <div className="cctv-hud-top">
                <span className="cctv-cam-id">CAM-04 · COACHING OFFICE</span>
                <CCTVClock />
              </div>

              {/* REC */}
              <div className="cctv-rec">
                <span className="cctv-rec-dot" />
                <span>REC</span>
              </div>

              {/* Kill feed */}
              <div className="cctv-killfeed" aria-hidden="true">
                {KILL_FEED.map((k, i) => (
                  <div key={i} className="cctv-kill" style={{ animationDelay: `${i * 1.8}s` }}>
                    <span className="kf-name">{k.killer}</span>
                    <span className="kf-weapon">[{k.weapon}]</span>
                    <span className="kf-victim">{k.victim}</span>
                  </div>
                ))}
              </div>

              {/* HP / Dignity bars */}
              <div className="cctv-hud-bottom">
                <div className="cctv-bar-row">
                  <span className="cctv-bar-lbl">HP</span>
                  <div className="cctv-bar-track">
                    <div className="cctv-bar-fill" style={{ width: '0%', background: 'var(--blood)' }} />
                  </div>
                  <span className="cctv-bar-val">0</span>
                </div>
                <div className="cctv-bar-row">
                  <span className="cctv-bar-lbl">DIGNITY</span>
                  <div className="cctv-bar-track">
                    <div className="cctv-bar-fill" style={{ width: '2%', background: 'var(--gold)' }} />
                  </div>
                  <span className="cctv-bar-val">2</span>
                </div>
              </div>

              {/* Classified watermark (hover) */}
              <div className="cctv-classified" aria-hidden="true">CLASSIFIED</div>
            </div>

            {/* Rank reveal card */}
            <div className={`rank-card${revealed ? ' revealed' : ''}${rankGlitch ? ' glitching' : ''}`}>
              <div className="rank-badge-wrap">
                <div className="rank-spinner" />
                <div className="rank-badge">
                  <span className="rank-icon">◈</span>
                  <span className="rank-name">UNRANKED</span>
                </div>
              </div>
              <div className="rank-stats">
                <div className="rank-stat-row">
                  <span className="rank-stat-lbl">PEAK RANK</span>
                  <span className="rank-stat-val fired">FIRED</span>
                </div>
                <div className="rank-stat-row">
                  <span className="rank-stat-lbl">RATING</span>
                  <span className="rank-stat-val">−∞ RR</span>
                </div>
                <div className="rank-stat-row">
                  <span className="rank-stat-lbl">PRO CAREER</span>
                  <span className="rank-stat-val">1 game · 1 taxi · 0 regrets</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Title + Performance Review + Roasts ── */}
          <div className="choach-right" data-reveal data-delay="1">

            {/* Title block */}
            <div className="choach-title-block">
              <div className="choach-role-label">HEAD CHOACH · STRAT CALLER · MS PAINT ARTIST</div>
              <div className="choach-name-display">
                <s className="coach-struck">COACH</s>
                <span className="choach-name-reveal">CHOACH</span>
              </div>
              <p className="choach-subtitle">&ldquo;{CHOACH.quote}&rdquo;</p>
            </div>

            {/* Performance Review document */}
            <div className="perf-review">
              <div className="pr-doc-header">
                <div className="pr-doc-title">EMPLOYEE PERFORMANCE REVIEW</div>
                <div className="pr-doc-sub">CONFIDENTIAL · VALENCIA TOWN ESPORTS AUTHORITY</div>
              </div>

              <div className="pr-fields">
                <div className="pr-field-row">
                  <span className="pr-lbl">EMPLOYEE</span><span className="pr-val">C1umsy</span>
                  <span className="pr-lbl">DEPT</span><span className="pr-val">Coaching</span>
                </div>
                <div className="pr-field-row">
                  <span className="pr-lbl">REVIEW PERIOD</span><span className="pr-val">1 game</span>
                  <span className="pr-lbl">STATUS</span>
                  <span className="pr-val pr-terminated">██ TERMINATED</span>
                </div>
              </div>

              <div className="pr-divider" />

              <div className="pr-ratings">
                {REVIEW_ROWS.map(row => (
                  <div key={row.label} className="pr-rating-row">
                    <span className="pr-rating-lbl">{row.label}</span>
                    <Stars count={row.stars} />
                  </div>
                ))}
              </div>

              <div className="pr-divider" />

              <div className="pr-stat-row">
                <div className="pr-stat">
                  <div className="pr-stat-val">1</div>
                  <div className="pr-stat-lbl">GAMES COACHED (PRO)</div>
                </div>
                <div className="pr-stat">
                  <div className="pr-stat-val">0</div>
                  <div className="pr-stat-lbl">GAMES AFTER</div>
                </div>
                <div className="pr-stat">
                  <div className="pr-stat-val">100<small>%</small></div>
                  <div className="pr-stat-lbl">CHOACH TRIGGER RATE</div>
                </div>
              </div>

              <div className="pr-divider" />

              {/* MS Paint strat */}
              <div className="pr-strat-wrap">
                <div className="pr-strat-label">EXHIBIT C · OFFICIAL STRAT · FILED BY CHOACH · DO NOT LAMINATE</div>
                <div className="mspaint-window">
                  <div className="mspaint-bar">
                    <span>dont die.png — MS Paint</span>
                    <div className="mspaint-btns"><span>_</span><span>□</span><span>✕</span></div>
                  </div>
                  <div className="mspaint-canvas">
                    <svg viewBox="0 0 240 110" className="mspaint-svg">
                      <rect width="240" height="110" fill="white" />
                      <path d="M24 88 Q68 44 112 54 Q156 64 200 18" stroke="#ff0000" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <polygon points="196,12 208,22 200,16" fill="#ff0000" />
                      <text x="8" y="106" fontSize="9" fill="#888" fontFamily="Arial, sans-serif">dont die</text>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="pr-footer-note">
                taxi called by: the team · signature: [illegible] · filed: after round 1
              </div>
            </div>

            {/* Roast list */}
            <div className="choach-roasts">
              <div className="choach-roasts-head">+ ON FILE</div>
              {CHOACH.sideRoasts.map((r, i) => (
                <div key={i} className="choach-roast-item">
                  <span className="choach-roast-bullet">→</span>
                  <span>{r}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
