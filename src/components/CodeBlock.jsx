import { useState } from 'react'
import { highlight } from '../lib/highlight.js'
import { CopyIcon, CheckIcon } from './icons.jsx'

function Dots() {
  return (
    <div className="flex gap-[5px]">
      <span className="h-2 w-2 rounded-full bg-border" />
      <span className="h-2 w-2 rounded-full bg-border" />
      <span className="h-2 w-2 rounded-full bg-border" />
    </div>
  )
}

function CopyButton({ code }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy code"
      className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] text-muted transition-colors hover:bg-border/40 hover:text-secondary"
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

// A single code sample with a header (dots + filename) and highlighted body.
export default function CodeBlock({ filename, lang, code }) {
  return (
    <div className="mb-[1.3rem] overflow-hidden rounded-[10px] border border-border bg-code shadow-[0_8px_24px_-12px_rgba(0,0,0,.35)]">
      <div className="flex items-center justify-between gap-2 border-b border-border px-3.5 py-2.5">
        {filename ? (
          <div className="flex items-center gap-2">
            <Dots />
            <span className="font-mono text-[12.5px] text-muted">{filename}</span>
          </div>
        ) : (
          <div />
        )}
        <CopyButton code={code} />
      </div>
      <pre className="overflow-x-auto px-[18px] py-4">
        <code
          className="whitespace-pre font-mono text-[13px] leading-[1.65] text-primary"
          dangerouslySetInnerHTML={{ __html: highlight(code, lang) }}
        />
      </pre>
    </div>
  )
}
