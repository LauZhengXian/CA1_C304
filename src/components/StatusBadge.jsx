// Coloured pill for an item status. The text is always shown so colour is never the only signal.
export default function StatusBadge({ status }) {
  const slug = status.toLowerCase().replace(/\s+/g, '-')
  return <span className={`badge status-${slug}`}>{status}</span>
}
