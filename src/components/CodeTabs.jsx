import { useState } from 'react'
import { highlight } from '../lib/highlight.js'

// Tabbed code sample (e.g. MacOS / Windows / Linux).
// `tabs` is [{ key, label, lang, code }]; `defaultTab` selects the initial one.
export default function CodeTabs({ tabs, defaultTab }) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.key)
  const current = tabs.find((t) => t.key === active) || tabs[0]

  return (
    <div className="mb-[1.3rem] overflow-hidden rounded-[10px] border border-border bg-code shadow-[0_8px_24px_-12px_rgba(0,0,0,.35)]">
      <div className="flex gap-0.5 px-2.5 pt-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`border-b-2 px-3.5 py-2 text-[13px] transition-colors ${
              tab.key === active
                ? 'border-accent text-primary'
                : 'border-transparent text-muted hover:text-secondary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <pre className="overflow-x-auto px-[18px] py-4">
        <code
          className="whitespace-pre font-mono text-[13px] leading-[1.65] text-primary"
          dangerouslySetInnerHTML={{ __html: highlight(current.code, current.lang) }}
        />
      </pre>
    </div>
  )
}
