import { useState } from 'react'

const NM_CARDS = [
  {
    player:   'xun',
    title:    'CLIP #001',
    desc:     'xun 30-bomb ace',
    status:   'UPLOAD PENDING',
    sub:      'estimated time: when ego allows',
    discount: '0% UPLOADED',
    color:    'var(--blood)',
  },
  {
    player:   'Feyr',
    title:    'CLIP #002',
    desc:     'Feyr radiant flick montage',
    status:   'MENTAL RESET MID-CLIP',
    sub:      'recording stopped round 4. every time.',
    discount: 'VOLATILE FOOTAGE',
    color:    'oklch(0.65 0.2 285)',
  },
  {
    player:   'LOLUMAD',
    title:    'CLIP #003',
    desc:     'LOLUMAD clutch round',
    status:   'LAGGED OUT BEFORE SAVE',
    sub:      '187ms ping ate the footage. no recovery.',
    discount: '∞ms DELAY',
    color:    'var(--teal)',
  },
  {
    player:   'tuff pigeon',
    title:    'CLIP #004',
    desc:     'tuff pigeon sage wall',
    status:   'EVIDENCE REDACTED',
    sub:      'wall was never placed. no footage exists. suspect at large.',
    discount: 'INSUFFICIENT EVIDENCE',
    color:    'oklch(0.65 0.12 145)',
  },
  {
    player:   'Munshi',
    title:    'CLIP #005',
    desc:     'Munshi sheriff ace',
    status:   'SELF-REPORTED · DISPUTED',
    sub:      '4 headshots / 612 attempts. the 4 are still loading.',
    discount: '0.65% ACCURACY',
    color:    'var(--gold)',
  },
  {
    player:   'Kiwi',
    title:    'CLIP #006',
    desc:     'Kiwi highlight reel',
    status:   'GTA V FOOTAGE · WRONG GAME',
    sub:      'Michael and Franklin were not available for comment.',
    discount: 'NOT VALORANT',
    color:    'var(--radiant)',
  },
]

const TAPE_ITEMS = Array.from({ length: 18 }, (_, i) => i)

function NMCard({ card, idx }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      className={`nm-card${flipped ? ' flipped' : ''}`}
      onClick={() => setFlipped(f => !f)}
      style={{ '--nm-card-color': card.color }}
    >
      <div className="nm-card-inner">

        {/* Back face */}
        <div className="nm-card-back">
          <div className="nm-card-back-icon">▶</div>
          <div className="nm-card-back-label">CLASSIFIED</div>
          <div className="nm-card-back-num">{String(idx + 1).padStart(2, '0')}</div>
        </div>

        {/* Front face */}
        <div className="nm-card-front">
          <div className="nm-card-accent-bar" />
          <div className="nm-card-top">
            <span className="nm-card-title">{card.title}</span>
            <span className="nm-card-player">{card.player}</span>
          </div>
          <div className="nm-card-desc">{card.desc}</div>
          <div className="nm-card-sep" />
          <div className="nm-card-status">{card.status}</div>
          <div className="nm-card-sub">{card.sub}</div>
          <div className="nm-card-sep" />
          <div className="nm-card-discount">{card.discount}</div>
          <button className="nm-buy-btn" onClick={e => e.stopPropagation()}>
            AWAITING PAYMENT · CONTACT KIWI
          </button>
        </div>

      </div>
    </div>
  )
}

export default function Clips() {
  return (
    <section className="clips-nm-section" id="clips">

      {/* Stars background */}
      <div className="nm-stars" aria-hidden="true">
        {TAPE_ITEMS.map((_, i) => (
          <span
            key={i}
            className="nm-star"
            style={{
              left:           `${5 + (i * 5.3) % 90}%`,
              top:            `${10 + (i * 7.1) % 75}%`,
              animationDelay: `${(i * 0.37) % 3}s`,
              fontSize:       `${6 + (i % 4) * 3}px`,
            }}
          >✦</span>
        ))}
      </div>

      {/* Header */}
      <div className="nm-header">
        <div className="nm-eyebrow">05 / TAPE</div>
        <div className="nm-title">NIGHT MARKET</div>
        <div className="nm-subtitle">YOUR CLIPS ARE NOT AVAILABLE</div>
        <div className="nm-refresh-line">
          REFRESH IN: <span className="nm-refresh-val">NEVER</span>
        </div>
      </div>

      {/* Cards */}
      <div className="shell">
        <div className="nm-grid">
          {NM_CARDS.map((card, i) => (
            <NMCard key={card.player} card={card} idx={i} />
          ))}
        </div>

        <div className="nm-fine-print">
          * kiwi has not approved the upload budget &middot; content pending since episode 4
          &middot; eta: when LOLUMAD&rsquo;s ping drops below 100ms (never)
        </div>
      </div>

      {/* Film strip tape */}
      <div className="nm-tape" aria-hidden="true">
        {TAPE_ITEMS.concat(TAPE_ITEMS).map((_, i) => (
          <span key={i}>CONTENT PENDING</span>
        ))}
      </div>

    </section>
  )
}
