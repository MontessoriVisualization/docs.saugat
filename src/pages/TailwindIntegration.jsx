import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'quick-start', label: 'Quick Start (CDN)' },
  { id: 'proper-setup', label: 'A Proper Build Setup' },
  { id: 'config', label: 'Configuring Content Paths' },
  { id: 'build-watch', label: 'Building & Watching' },
  { id: 'using-classes', label: 'Using It in Templates' },
]

const cdnHead = `<head>
  <script src="https://cdn.tailwindcss.com"></script>
</head>`

const configJs = `module.exports = {
  content: ["./templates/**/*.html", "./**/templates/**/*.html"],
  theme: { extend: {} },
  plugins: [],
};`

const inputCss = `@tailwind base;
@tailwind components;
@tailwind utilities;`

const linkOutput = `{% load static %}
<link rel="stylesheet" href="{% static 'css/output.css' %}">`

const usage = `<article class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
  <h1 class="text-3xl font-bold text-gray-900">{{ post.title }}</h1>
  <p class="text-gray-600 mt-2">{{ post.body }}</p>
</article>`

export default function TailwindIntegration() {
  return (
    <DocPage
      page={pageByPath['/tailwind-integration']}
      headings={headings}
      lead="Two paths to get Tailwind CSS working with Django templates: a CDN script for prototyping, or a real build pipeline for anything you'll ship."
    >
      <h2 id="quick-start">Quick Start (CDN)</h2>
      <p>
        For prototyping, drop the Tailwind Play CDN script into your base template's{' '}
        <code>&lt;head&gt;</code>. It compiles classes on the fly in the browser — no build step, but
        not meant for production.
      </p>
      <CodeBlock filename="templates/base.html" lang="html" code={cdnHead} />

      <h2 id="proper-setup">A Proper Build Setup</h2>
      <p>For anything you'll ship, install Tailwind through npm and generate a config file:</p>
      <CodeBlock filename="Terminal" lang="bash" code={`npm install -D tailwindcss\nnpx tailwindcss init`} />

      <h2 id="config">Configuring Content Paths</h2>
      <p>Tailwind scans your files for class names, so it needs to know where your templates live:</p>
      <CodeBlock filename="tailwind.config.js" lang="js" code={configJs} />
      <p>Then create a small input stylesheet that pulls in Tailwind's layers:</p>
      <CodeBlock filename="static/src/input.css" lang="css" code={inputCss} />

      <h2 id="build-watch">Building &amp; Watching</h2>
      <p>Compile that input file down to a real stylesheet, and keep it rebuilding while you work:</p>
      <CodeBlock
        filename="Terminal"
        lang="bash"
        code="npx tailwindcss -i ./static/src/input.css -o ./static/css/output.css --watch"
      />
      <p>Link the compiled output the same way you'd link any static file:</p>
      <CodeBlock filename="templates/base.html" lang="html" code={linkOutput} />

      <h2 id="using-classes">Using It in Templates</h2>
      <p>From here it's just utility classes, same as anywhere else:</p>
      <CodeBlock filename="templates/post_detail.html" lang="html" code={usage} />
    </DocPage>
  )
}
