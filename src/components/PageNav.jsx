import { Link } from 'react-router-dom'

function Card({ target, dir, align }) {
  const inner = (
    <>
      <span className="mb-1 block text-[11px] uppercase tracking-[0.04em] text-muted">
        {dir}
      </span>
      {target.label}
    </>
  )
  const cls = `flex-1 rounded-[10px] border border-border px-4 py-3.5 text-[13px] text-secondary transition-colors hover:border-accent hover:text-primary ${align}`

  if (target.disabled) {
    return (
      <span className={`flex-1 px-4 py-3.5 text-[13px] opacity-45 ${align}`}>
        {target.label}
      </span>
    )
  }
  if (target.to) {
    return (
      <Link to={target.to} className={cls}>
        {inner}
      </Link>
    )
  }
  return (
    <a href={target.href} className={cls}>
      {inner}
    </a>
  )
}

// Prev/next footer for a doc page.
export default function PageNav({ prev, next }) {
  return (
    <div className="mt-14 flex justify-between gap-4 border-t border-border pt-7">
      {prev ? <Card target={prev} dir="Previous" align="text-left" /> : <span className="flex-1" />}
      {next ? <Card target={next} dir="Next" align="text-right" /> : <span className="flex-1" />}
    </div>
  )
}
