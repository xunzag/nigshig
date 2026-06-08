import { ROSTER } from '../data'

const CHARGES = [
  'BUFFALO RAGE · ASSAULT WITH EGO',
  'MENTAL RESET IN PUBLIC · IMM3 FRAUD',
  '187ms WITHOUT PERMIT · IGL IMPERSONATION',
  'ZERO ACCOUNTABILITY · SAGE WALL NEVER PLACED',
  'SHERIFF DELUSION · WRONG ANGLE (CHRONIC)',
  'WRONG GAME INSTALLED · COACHING WITHOUT LICENSE',
]

const STAMPS = [
  { cls: 'bss-threat',      text: 'THREAT LEVEL: EGO' },
  { cls: 'bss-idk',         text: null },
  { cls: 'bss-idk',         text: null },
  { cls: 'bss-undetected',  text: 'UNDETECTED' },
  { cls: 'bss-idk',         text: null },
  { cls: 'bss-wrong',       text: 'WRONG GAME' },
]

/* Absolute positions for each suspect card (left/top or right/top) */
const POSITIONS = [
  { top: '8%',  left: '3%',   rot: '-4deg'  },   // xun
  { top: '5%',  right: '4%',  rot:  '3deg'  },   // Feyr
  { top: '46%', left: '1.5%', rot: '-2.5deg'},   // LOLUMAD
  { top: '40%', right: '3%',  rot:  '4deg'  },   // tuff pigeon
  { top: '74%', left: '5%',   rot: '-3deg'  },   // Munshi
  { top: '70%', right: '5%',  rot:  '2.5deg'},   // Kiwi
]

/* SVG string endpoints — viewBox 0 0 100 100, center logo ≈ (50, 38) */
const STRING_ENDS = [
  { x: 11, y: 16 },   // xun        (top-left)
  { x: 89, y: 14 },   // Feyr       (top-right)
  { x:  7, y: 60 },   // LOLUMAD    (left-mid)
  { x: 91, y: 55 },   // tuff pigeon(right-mid)
  { x: 13, y: 84 },   // Munshi     (bottom-left)
  { x: 87, y: 82 },   // Kiwi       (bottom-right)
]

const CX = 50, CY = 38

export default function Hero() {
  return (
    <section className="hero board-hero">

      {/* Cork grain */}
      <div className="board-grain" aria-hidden="true" />
      <div className="board-vignette" aria-hidden="true" />

      {/* Red strings */}
      <svg className="board-strings" viewBox="0 0 100 100"
           preserveAspectRatio="none" aria-hidden="true">
        {STRING_ENDS.map((e, i) => (
          <line key={i}
            x1={CX} y1={CY} x2={e.x} y2={e.y}
            stroke="rgba(180,10,10,0.75)"
            strokeWidth="0.28"
            strokeDasharray={i % 2 ? '1.2,0.6' : undefined}
          />
        ))}
        {STRING_ENDS.map((e, i) => (
          <circle key={`n${i}`} cx={e.x} cy={e.y} r="0.6" fill="rgba(180,10,10,0.9)" />
        ))}
        <circle cx={CX} cy={CY} r="1" fill="rgba(180,10,10,0.95)" />
      </svg>

      {/* ── CENTRAL CASE FILE ── */}
      <div className="board-center-file">
        <div className="bcf-agency">
          VALENCIA TOWN ESPORTS AUTHORITY &nbsp;·&nbsp; CASE NO. 187-NS
        </div>

        {/* Logo — DO NOT TOUCH blend/animation */}
        <div className="hero-logo-wrap board-logo-wrap">
          <div className="hero-logo-ring" aria-hidden="true" />
          <div className="hero-logo-ring r2" aria-hidden="true" />
          <img
            src="/assets/upscaled%20logo.png"
            alt="Nig Shig logo"
            className="hero-logo"
          />
        </div>

        <div className="bcf-title">NIG SHIG DYNASTY</div>
        <div className="bcf-sub">ONGOING INVESTIGATION &nbsp;·&nbsp; STATUS: UNRESOLVED</div>
        <div className="bcf-stamp">CLASSIFIED</div>
      </div>

      {/* ── SUSPECT CARDS ── */}
      {ROSTER.map((p, i) => {
        const pos = POSITIONS[i]
        const stamp = STAMPS[i]
        return (
          <div key={p.ign} className="board-suspect" style={{ ...pos, '--rot': pos.rot }}>
            <div className="board-pin" aria-hidden="true" />
            <img src={p.photo} alt={p.ign} className="bs-photo" />
            <div className="bs-tag">
              <div className="bs-label">SUBJECT</div>
              <div className="bs-name">{p.ign.toUpperCase()}</div>
              <div className="bs-charge">{CHARGES[i]}</div>
              <div className="bs-status">{p.statusLabel}</div>
            </div>
            {stamp.text && (
              <div className={`bs-stamp ${stamp.cls}`}>{stamp.text}</div>
            )}
          </div>
        )
      })}

      {/* ── STICKY NOTES ── */}
      <div className="board-sticky sticky-y" style={{ top: '33%', left: '22%', '--rot': '-2.5deg' }}>
        <div className="board-pin" aria-hidden="true" />
        <p>&ldquo;when Accountability was taking birth, tuff pigeon was out roaming the streets.&rdquo;</p>
        <span className="sticky-src">— founding record · undisputed</span>
      </div>

      <div className="board-sticky sticky-p" style={{ top: '18%', left: '31%', '--rot': '3deg' }}>
        <div className="board-pin" aria-hidden="true" />
        <p>LOLUMAD said &ldquo;teri sheriff achi hai&rdquo; ONCE in 2023. Munshi has been buying Sheriff ever since. seek help.</p>
        <span className="sticky-src">— the ledger, vol. III</span>
      </div>

      <div className="board-sticky sticky-y" style={{ bottom: '17%', left: '33%', '--rot': '-1.5deg' }}>
        <div className="board-pin" aria-hidden="true" />
        <p>Kiwi founded the team.<br />Has never founded a kill.<br />Has founded 11 arguments.</p>
        <span className="sticky-src">— team · unanimously</span>
      </div>

      <div className="board-sticky sticky-p" style={{ top: '52%', right: '19%', '--rot': '2deg' }}>
        <div className="board-pin" aria-hidden="true" />
        <p>tuff pigeon 0/0/0.<br />Statistically the most<br />consistent player on the team.</p>
        <span className="sticky-src">— audit · confirmed</span>
      </div>

      {/* ── EVIDENCE A: SCOREBOARD ── */}
      <div className="board-evidence" style={{ top: '17%', left: '28%', '--rot': '1.5deg' }}>
        <div className="board-pin" aria-hidden="true" />
        <div className="bev-top">
          <span className="bev-ex">EXHIBIT A</span>
          <span className="bev-title">MATCH RESULT · ASCENT · COMPETITIVE</span>
        </div>
        <div className="bev-score">
          <span className="bev-team">NIG SHIG</span>
          <span className="bev-n loss">5</span>
          <span className="bev-dash">—</span>
          <span className="bev-n">13</span>
          <span className="bev-team">ENEMIES</span>
        </div>
        <div className="bev-note">sealed by Munshi · contested by all · tuff pigeon absent · tuff pigeon has never been present</div>
        <div className="bev-stamp">DEFEAT</div>
      </div>

      {/* ── EVIDENCE B: MS PAINT STRAT ── */}
      <div className="board-evidence board-ev-strat" style={{ bottom: '14%', right: '17%', '--rot': '-2deg' }}>
        <div className="board-pin" aria-hidden="true" />
        <div className="bev-top">
          <span className="bev-ex">EXHIBIT B</span>
          <span className="bev-title">OFFICIAL STRAT · FILED BY CHOACH · DO NOT LAMINATE</span>
        </div>
        <div className="mspaint-window">
          <div className="mspaint-bar">
            <span>dont die.png — MS Paint</span>
            <div className="mspaint-btns"><span>_</span><span>□</span><span>✕</span></div>
          </div>
          <div className="mspaint-canvas">
            <svg viewBox="0 0 200 90" className="mspaint-svg">
              <rect width="200" height="90" fill="white" />
              <path d="M20 70 Q56 36 94 46 Q132 56 168 14"
                stroke="#ff0000" strokeWidth="3" fill="none" strokeLinecap="round" />
              <polygon points="164,9 174,18 168,12" fill="#ff0000" />
              <text x="8" y="84" fontSize="8" fill="#888" fontFamily="Arial,sans-serif">dont die</text>
            </svg>
          </div>
        </div>
        <div className="bev-note" style={{ marginTop: 6 }}>strategy review: 1 game · 1 taxi · 0 wins</div>
      </div>

      {/* ── EVIDENCE C: STATS REDACTED ── */}
      <div className="board-evidence board-ev-stats" style={{ top: '56%', left: '23%', '--rot': '-1deg' }}>
        <div className="board-pin" aria-hidden="true" />
        <div className="bev-top">
          <span className="bev-ex">EXHIBIT C</span>
          <span className="bev-title">TEAM AUDIT · PERFORMANCE METRICS</span>
        </div>
        <div className="bev-stats-list">
          <div className="bev-stat-row"><span>BUFFALO RAGES (ACT)</span><span className="bev-stat-val">47</span></div>
          <div className="bev-stat-row"><span>ACCOUNTABILITY % (T.PIGEON EXCL.)</span><span className="bev-stat-val">84%</span></div>
          <div className="bev-stat-row"><span>ACCOUNTABILITY % (T.PIGEON INCL.)</span><span className="bev-stat-val redact">████</span></div>
          <div className="bev-stat-row"><span>TIMES &lsquo;CHOACH&rsquo; USED</span><span className="bev-stat-val">891</span></div>
          <div className="bev-stat-row"><span>MUNSHI SHERIFF HEADSHOTS</span><span className="bev-stat-val">4/612</span></div>
          <div className="bev-stat-row"><span>SAGE WALLS PLACED (SPLIT)</span><span className="bev-stat-val redact">████</span></div>
        </div>
      </div>

      {/* ── TICKER ── */}
      <div className="hero-ticker board-ticker">
        <div className="ticker-track">
          {[0, 1].map(i => (
            <span key={i} style={{ display: 'contents' }}>
              <span>XUN · BUFFALO RAGE: ACTIVE · KEYBOARD: ENDANGERED</span><i>&#9670;</i>
              <span>TUFF PIGEON · ACCOUNTABILITY: 0% · STATUS: ROAMING STREETS</span><i>&#9670;</i>
              <span>LOLUMAD · PING: 187ms · EXCUSE: ON FILE SINCE EP.4</span><i>&#9670;</i>
              <span>MUNSHI · SHERIFF HEADSHOTS: 4/612 · DELUSION: UNSHAKEN</span><i>&#9670;</i>
              <span>KIWI · WRONG GAME INSTALLED · COACHING: UNSOLICITED</span><i>&#9670;</i>
              <span>CASE #187-NS · NIG SHIG DYNASTY · STATUS: PENDING · DYNASTY: IMMINENT</span><i>&#9670;</i>
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}
