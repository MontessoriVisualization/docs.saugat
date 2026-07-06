// Lightweight, dependency-free syntax highlighter, ported verbatim from
// the original static docs so token output stays identical. Returns an
// HTML string of <span class="tok-*"> wrapped code, safe to inject.

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

const PY_KW = [
  'from', 'import', 'def', 'return', 'class', 'if', 'elif', 'else', 'for',
  'while', 'in', 'as', 'with', 'try', 'except', 'pass', 'None', 'True',
  'False', 'and', 'or', 'not',
]

// Control-char sentinels (U+0001 / U+0002) wrap already-highlighted
// fragments so later passes never re-tokenize them. Restored at the end.
const OPEN = String.fromCharCode(1)
const CLOSE = String.fromCharCode(2)

export function highlight(raw, lang) {
  const stash = []
  const put = (html) => {
    stash.push(html)
    return OPEN + (stash.length - 1) + CLOSE
  }
  let code = escapeHtml(raw)

  if (lang === 'python' || lang === 'bash') {
    code = code.replace(/(#.*)$/gm, (m) => put('<span class="tok-com">' + m + '</span>'))
  }
  if (lang === 'js') {
    code = code.replace(/(\/\/.*)$/gm, (m) => put('<span class="tok-com">' + m + '</span>'))
  }
  code = code.replace(
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
    (m) => put('<span class="tok-str">' + m + '</span>'),
  )

  if (lang === 'python') {
    const re = new RegExp('\\b(' + PY_KW.join('|') + ')\\b', 'g')
    code = code.replace(re, '<span class="tok-kw">$1</span>')
    code = code.replace(/\b([A-Za-z_][A-Za-z0-9_.]*)(?=\()/g, '<span class="tok-cmd">$1</span>')
  }
  if (lang === 'js') {
    code = code.replace(/\b(const|let|var|function|return)\b/g, '<span class="tok-kw">$1</span>')
    code = code.replace(/\b(console|log)\b/g, '<span class="tok-cmd">$1</span>')
  }
  if (lang === 'bash') {
    code = code.replace(
      /(^|\n)(\s*)([A-Za-z0-9_.\-/]+)/g,
      (m, pre, sp, word) => pre + sp + '<span class="tok-cmd">' + word + '</span>',
    )
  }
  if (lang === 'css') {
    code = code.replace(/([a-z-]+)(\s*:\s*)/g, '<span class="tok-cmd">$1</span>$2')
    code = code.replace(/(#[0-9a-fA-F]{3,8})\b/g, '<span class="tok-str">$1</span>')
  }
  if (lang === 'html') {
    code = code.replace(
      /(&lt;\/?)([a-zA-Z][a-zA-Z0-9]*)/g,
      (m, p1, p2) => p1 + '<span class="tok-kw">' + p2 + '</span>',
    )
  }
  const restore = new RegExp(OPEN + '(\\d+)' + CLOSE, 'g')
  code = code.replace(restore, (_, i) => stash[Number(i)])
  return code
}
