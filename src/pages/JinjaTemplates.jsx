import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'syntax', label: 'Template Syntax' },
  { id: 'filters', label: 'Filters' },
  { id: 'control-flow', label: 'Control Flow' },
  { id: 'inheritance', label: 'Template Inheritance' },
  { id: 'includes', label: 'Includes' },
]

const variables = `<h1>{{ post.title }}</h1>
<p>By {{ post.author.username }}</p>`

const filters = `<h1>{{ post.title|upper }}</h1>
<p>{{ post.body|truncatewords:20 }}</p>
<small>{{ post.created_at|date:"F j, Y" }}</small>`

const controlFlow = `<ul>
{% for post in posts %}
  <li><a href="{% url 'post_detail' post.id %}">{{ post.title }}</a></li>
{% empty %}
  <li>No posts yet.</li>
{% endfor %}
</ul>`

const baseHtml = `<!DOCTYPE html>
<html>
  <head>
    <title>{% block title %}Saugat's Django Project{% endblock %}</title>
  </head>
  <body>
    {% block content %}{% endblock %}
  </body>
</html>`

const extendsHtml = `{% extends "base.html" %}
{% block title %}All Posts{% endblock %}
{% block content %}
  <h1>All Posts</h1>
{% endblock %}`

export default function JinjaTemplates() {
  return (
    <DocPage
      page={pageByPath['/jinja-templates']}
      headings={headings}
      lead="Django's template language looks and feels like Jinja2 — the same double-curly variables and percent-tags — which makes it approachable if you've templated anywhere else in Python."
    >
      <h2 id="syntax">Template Syntax</h2>
      <p>
        Django ships with its own template language (DTL) that looks almost identical to Jinja2 —
        the same double-curly output and percent-tag logic — which is why it's often just called
        "Jinja templates." Django can swap in real Jinja2 as a backend if you want, but the built-in
        engine covers everything here.
      </p>
      <p>
        Variables are dropped in with double curly braces. Dots handle attribute access, dict
        lookups, and method calls — Django tries each in order:
      </p>
      <CodeBlock filename="templates/post_detail.html" lang="html" code={variables} />

      <h2 id="filters">Filters</h2>
      <p>
        Filters transform a variable before it renders, chained with a pipe. A few you'll reach for
        constantly: <code>upper</code>, <code>length</code>, <code>date</code>, <code>default</code>,
        and <code>truncatewords</code>:
      </p>
      <CodeBlock filename="templates/post_detail.html" lang="html" code={filters} />

      <h2 id="control-flow">Control Flow</h2>
      <p>
        <code>{'{% if %}'}</code> and <code>{'{% for %}'}</code> work like their Python equivalents,
        just with explicit closing tags:
      </p>
      <CodeBlock filename="templates/post_list.html" lang="html" code={controlFlow} />

      <h2 id="inheritance">Template Inheritance</h2>
      <p>
        Define a shared layout once with named <code>block</code>s, then extend it from every page —
        this is how you avoid copy-pasting the header into every file.
      </p>
      <CodeBlock filename="templates/base.html" lang="html" code={baseHtml} />
      <CodeBlock filename="templates/post_list.html" lang="html" code={extendsHtml} />

      <h2 id="includes">Includes</h2>
      <p>
        For reusable pieces that aren't a full page shell — a navbar, a card — pull them in with{' '}
        <code>{'{% include %}'}</code>:
      </p>
      <CodeBlock filename="templates/base.html" lang="html" code={`{% include "partials/navbar.html" %}`} />
    </DocPage>
  )
}
