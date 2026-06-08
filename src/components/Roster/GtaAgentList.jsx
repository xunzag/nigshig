export default function GtaAgentList({ agents }) {
  const doubled = [...agents, ...agents]
  return (
    <div className="pcard-gta-agents">
      <span className="gta-label">&#9888; MAINS &mdash; WRONG GAME</span>
      <div className="gta-scroll-track">
        <div className="gta-scroll-inner">
          {doubled.map((a, i) => (
            <span key={i} style={{ display: 'contents' }}>
              <span>{a}</span><i>&#9670;</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
