import { useState } from 'react'
import { ROSTER } from '../data'

const ROUNDS = ['L','L','W','L','L','L','W','L','L','L','L','L','W','L','L','L','L','W','L','L','L','L','L','L','L']

const TABS = ['SCOREBOARD', 'ECONOMY', 'ROASTS']

const CLUTCH_LABELS = {
  'xun':         'ACE · OF COMMS',
  'Feyr':        'CLUTCH · MID MENTAL RESET',
  'LOLUMAD':     'DISCONNECTED · BEFORE CLUTCH',
  'tuff pigeon': 'UNDETECTED · ALL MATCH',
  'Munshi':      'WRONG ANGLE · STILL GOT IT',
  'Kiwi':        'SPECTATOR MODE · ENABLED',
}

export default function Audit() {
  const [tab,        setTab]        = useState('SCOREBOARD')
  const [hoveredIdx, setHoveredIdx] = useState(-1)

  return (
    <section className="section dark scoreboard-section" id="audit">
      <div className="shell">

        {/* ── Match result header ── */}
        <div className="sb-match-header" data-reveal>
          <div className="sb-result-row">
            <span className="sb-result-tag">DEFEAT</span>
            <div className="sb-score-line">
              <span className="sb-team-name">NIG SHIG</span>
              <span className="sb-score-val">5 <span className="sb-dash">—</span> 13</span>
              <span className="sb-team-name sb-enemy">THE ENEMIES</span>
            </div>
          </div>

          <div className="sb-rounds-row">
            {ROUNDS.map((r, i) => (
              <div key={i} className={`sb-pip ${r === 'W' ? 'win' : 'loss'}`}>
                {i === 12 && <span className="sb-half-marker" />}
              </div>
            ))}
          </div>

          <div className="sb-meta-row">
            <span>03 / THE LEDGER</span>
            <span>MAP: ASCENT</span>
            <span>SEALED BY MUNSHI · CONTESTED BY ALL · RATIFIED BY CHOACH (WHO WAS NOT ASKED)</span>
          </div>
        </div>

        {/* ── Accountability Quote ── */}
        <div className="sb-tuffp-callout" data-reveal>
          <div className="sb-tuffp-label">ORIGIN MYTH · UNCONTESTED · FILED BY MUNSHI</div>
          <blockquote className="sb-tuffp-quote">
            &ldquo;when Accountability was taking birth, tuff pigeon was out roaming the streets.&rdquo;
          </blockquote>
          <div className="sb-tuffp-attr">— team founding record · tuff pigeon unavailable for comment · tuff pigeon has never been available for comment</div>
        </div>

        {/* ── Tabs ── */}
        <div className="sb-tabs" data-reveal>
          {TABS.map(t => (
            <button key={t} className={`sb-tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
          <div className="sb-tabs-aside">
            <span>MATCH MVP: <span className="sb-disputed">DISPUTED</span></span>
            <span>ECON STAR: MUNSHI 🔫</span>
          </div>
        </div>

        {/* ── Table ── */}
        <div className="sb-table" data-tab={tab} data-reveal>

          {/* Header */}
          <div className="sb-table-head">
            <div className="sb-th-agent" />
            <div className="sb-th">PLAYER</div>
            {tab === 'SCOREBOARD' && <>
              <div className="sb-th">ACS</div>
              <div className="sb-th">K / D / A</div>
              <div className="sb-th">FB</div>
              <div className="sb-th">CLUTCH</div>
              <div className="sb-th">ACCOUNTABILITY</div>
            </>}
            {tab === 'ECONOMY' && <>
              <div className="sb-th">WEAPON</div>
              <div className="sb-th">CREDITS</div>
              <div className="sb-th sb-th-wide">STRATEGY</div>
            </>}
            {tab === 'ROASTS' && <>
              <div className="sb-th sb-th-wide">ON FILE</div>
            </>}
          </div>

          {/* Rows */}
          {ROSTER.map((p, i) => (
            <div
              key={p.ign}
              className={`sb-row${hoveredIdx === i ? ' hovered' : ''}${p.status === 'founder' ? ' founder-row' : ''}`}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(-1)}
            >
              {/* Clutch popup */}
              {hoveredIdx === i && (
                <div className="sb-clutch-popup">
                  <span className="sb-clutch-tag">{CLUTCH_LABELS[p.ign]}</span>
                </div>
              )}

              {/* Agent icon */}
              <div className="sb-col-agent">
                {p.agents?.[0]?.img
                  ? <img src={p.agents[0].img} alt={p.agents[0].name} className="sb-agent-ico" />
                  : <div className="sb-agent-ico sb-agent-gta">GTA</div>
                }
              </div>

              {/* Player identity */}
              <div className="sb-col-player">
                <div className="sb-player-photo">
                  <img src={p.photo} alt={p.ign} />
                </div>
                <div className="sb-player-info">
                  <span className="sb-ign">{p.ign}</span>
                  <span className="sb-role-tag">{p.role}</span>
                </div>
                {p.status === 'founder' && <span className="sb-founder-crown">✦</span>}
              </div>

              {/* Scoreboard columns */}
              {tab === 'SCOREBOARD' && <>
                <div className="sb-col sb-col-acs">{p.scoreRow.acs}</div>
                <div className="sb-col">{p.scoreRow.kda}</div>
                <div className="sb-col">{p.scoreRow.fb}</div>
                <div className="sb-col">{p.scoreRow.clutch}</div>
                <div className={`sb-col sb-col-acc${p.ign === 'tuff pigeon' ? ' sb-insufficient' : ''}`}>
                  {p.scoreRow.accountability}
                </div>
              </>}

              {/* Economy columns */}
              {tab === 'ECONOMY' && <>
                <div className="sb-col">
                  <span className="sb-weapon-name">{p.economy.weapon}</span>
                </div>
                <div className="sb-col sb-col-credits">{p.economy.credits}</div>
                <div className="sb-col sb-col-strategy">{p.economy.tag}</div>
              </>}

              {/* Roasts column */}
              {tab === 'ROASTS' && (
                <div className="sb-col sb-col-roast">
                  &ldquo;{p.sideRoasts[0]}&rdquo;
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="sb-footer" data-reveal>
          * all numbers self-reported &middot; all numbers disputed &middot; ledger sealed by Munshi &middot; contested by everyone &middot; ratified by Choach (who was not asked)
        </div>

      </div>
    </section>
  )
}
