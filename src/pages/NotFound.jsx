import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="prose-doc mx-auto max-w-[780px] min-w-0 flex-1 px-14 pt-[52px] pb-28 max-[840px]:px-[22px] max-[840px]:pt-8">
      <span className="eyebrow">404</span>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <Link
        to="/"
        className="inline-block rounded-lg border border-border px-4 py-2.5 text-[13px] text-secondary transition-colors hover:border-accent hover:text-primary"
      >
        ← Back to Getting Started
      </Link>
    </main>
  )
}
