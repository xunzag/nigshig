export default function StatusBadge({ status, label }) {
  if (status === 'shig')    return <span className="badge shig">{label}</span>
  if (status === 'former')  return <span className="badge former">{label}</span>
  if (status === 'founder') return <span className="badge founder">{label}</span>
  return <span className="badge plain">{label}</span>
}
