import { statuses } from '../data'

// Counts per status plus an overall "verified" progress bar.
export default function SummaryStrip({ items }) {
  const verified = items.filter(item => item.status === 'Verified').length
  const percent = items.length ? Math.round((verified / items.length) * 100) : 0

  return <section className="summary" aria-label="Progress summary">
    <ul className="summary-counts">{statuses.map(status =>
      <li key={status} className={'count-' + status.toLowerCase().replace(/\s+/g, '-')}>
        <strong>{items.filter(item => item.status === status).length}</strong>
        <span>{status}</span>
      </li>
    )}</ul>
    <div className="progress-row">
      <div className="progress" role="progressbar" aria-label="Items verified" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <div className="progress-fill" style={{ width: percent + '%' }} />
      </div>
      <span>{verified} of {items.length} verified ({percent}%)</span>
    </div>
  </section>
}
