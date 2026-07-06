import { useEffect } from 'react'
import PageNav from './PageNav.jsx'
import TableOfContents from './TableOfContents.jsx'

// Shared frame for every doc page: eyebrow + title + lead, the page's
// section content, the prev/next footer, and the right-hand TOC. Keeps
// the individual page components focused on just their content.
export default function DocPage({ page, headings, lead, children }) {
  useEffect(() => {
    document.title = `${page.title} · saugat/docs`
    window.scrollTo(0, 0)
  }, [page.title])

  return (
    <>
      <main className="prose-doc mx-auto max-w-[780px] min-w-0 flex-1 px-14 pt-[52px] pb-28 max-[840px]:px-[22px] max-[840px]:pt-8 max-[840px]:pb-20">
        <div id="overview">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p className="lead">{lead}</p>
        </div>
        {children}
        <PageNav prev={page.prev} next={page.next} />
      </main>
      <TableOfContents headings={headings} />
    </>
  )
}
