import { highlight } from '../lib/highlight.js'

function Dots() {
  return (
    <div className="flex gap-[5px]">
      <span className="h-2 w-2 rounded-full bg-border" />
      <span className="h-2 w-2 rounded-full bg-border" />
      <span className="h-2 w-2 rounded-full bg-border" />
    </div>
  )
}

// A single code sample with a header (dots + filename) and highlighted body.
export default function CodeBlock({ filename, lang, code }) {
  return (
    <div className="mb-[1.3rem] overflow-hidden rounded-[10px] border border-border bg-code shadow-[0_8px_24px_-12px_rgba(0,0,0,.35)]">
      {filename && (
        <div className="flex items-center gap-2 border-b border-border px-3.5 py-2.5">
          <Dots />
          <span className="font-mono text-[12.5px] text-muted">{filename}</span>
        </div>
      )}
      <pre className="overflow-x-auto px-[18px] py-4">
        <code
          className="whitespace-pre font-mono text-[13px] leading-[1.65] text-primary"
          dangerouslySetInnerHTML={{ __html: highlight(code, lang) }}
        />
      </pre>
    </div>
  )
}
