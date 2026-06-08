import StatusBadge from './StatusBadge'
import GtaAgentList from './GtaAgentList'

const ROLE_COLOR = {
  'Duelist':    'var(--blood)',
  'Sentinel':   'var(--teal)',
  'Controller': 'var(--gold)',
  'Flex':       'var(--radiant)',
  'Initiator':  'oklch(0.72 0.15 120)',
}

function getRoleColor(role) {
  const key = Object.keys(ROLE_COLOR).find(k => role.startsWith(k))
  return key ? ROLE_COLOR[key] : 'rgba(245,236,215,0.35)'
}

export default function PlayerCard({ p, open, onToggle, index }) {
  const agentMain = p.agents?.[0]
  const agentSub  = p.agents?.[1]
  const roleColor = getRoleColor(p.role)

  return (
    <article
      className={'as-card' + (open ? ' locked' : '')}
      onClick={onToggle}
      style={{ '--role-color': roleColor, '--card-delay': `${index * 0.08}s` }}
    >
      {/* Role stripe */}
      <div className="as-role-stripe" style={{ background: roleColor }} />

      {/* Overlays */}
      <div className="as-card-glow" />
      <div className="as-card-grid" aria-hidden="true" />

      {/* Agent art — full bleed background */}
      {agentSub?.img && (
        <img src={agentSub.img} alt="" className="as-agent-sub" aria-hidden="true" />
      )}
      {agentMain?.img ? (
        <img src={agentMain.img} alt={agentMain.name} className="as-agent-main" />
      ) : (
        <div className="as-no-agent" aria-hidden="true">
          <span className="na-big">GTA V</span>
          <div className="na-stars">★★★★★</div>
          <span className="na-sub">WRONG GAME INSTALLED</span>
        </div>
      )}

      {/* Number watermark */}
      <div className="as-numwm" aria-hidden="true">{p.num}</div>

      {/* Scan line */}
      <div className="as-scan" aria-hidden="true" />

      {/* Top strip */}
      <div className="as-card-top">
        <div className="as-badge">
          <img src={p.photo} alt={p.ign} />
        </div>
        <div className="as-status-slot">
          <StatusBadge status={p.status} label={p.statusLabel} />
        </div>
      </div>

      {/* Lock-in stamp */}
      <div className="as-lockin-stamp" aria-hidden={!open}>
        <span>LOCKED IN</span>
      </div>

      {/* Bottom panel */}
      <div className="as-bottom-panel">

        {/* Spacer — pushes content below gradient transparent zone */}
        <div className="as-panel-spacer" />

        {/* Identity */}
        <div className="as-identity">
          <div className="as-ign">
            {p.ign}
            {p.pronouns && <span className="as-pronouns">{p.pronouns}</span>}
          </div>
          <div className="as-role-label" style={{ color: roleColor }}>{p.role}</div>
          {p.aka && <div className="as-aka">aka {p.aka}</div>}
        </div>

        {/* Ability keys — always visible */}
        {p.abilities && (
          <div className="as-abilities">
            {p.abilities.map((a, i) => (
              <div className={`as-ability${i === 3 ? ' ult' : ''}`} key={a.key}>
                <span className="as-ability-key">{a.key}</span>
                <span className="as-ability-name">{a.name}</span>
                <div className="as-ability-tooltip">{a.desc}</div>
              </div>
            ))}
          </div>
        )}

        {/* Stat chips — always visible */}
        <div className="as-chips">
          {p.chips.map(c => (
            <div className="as-chip" key={c.lbl}>
              <span className="as-chip-lbl">{c.lbl}</span>
              <span className="as-chip-val">{c.val}</span>
            </div>
          ))}
        </div>

        {/* Detail — locked state only */}
        <div className="as-detail">
          <p className="as-quote">&ldquo;{p.quote}&rdquo;</p>
          {p.gtaAgents && (
            <div className="as-gta-wrap">
              <GtaAgentList agents={p.gtaAgents} />
            </div>
          )}
          <div className="as-roasts">
            {p.sideRoasts.slice(0, 2).map((r, i) => (
              <p key={i} className="as-roast">
                <span className="as-bullet">→</span> {r}
              </p>
            ))}
          </div>
          <div className="as-close-hint">TAP TO UNLOCK</div>
        </div>

      </div>
    </article>
  )
}
