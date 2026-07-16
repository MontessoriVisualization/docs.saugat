import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import CodeTabs from '../components/CodeTabs.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'overview', label: 'Overview' },
  { id: 'what-is-django', label: 'What is Django?' },
  { id: 'environment-setup', label: 'Environment Setup' },
  { id: 'django-project', label: 'Django Project' },
  { id: 'start-server', label: 'Start a Django Server' },
  { id: 'first-views', label: 'Creating our first views' },
  { id: 'templates', label: 'Adding Templates' },
  { id: 'css-js', label: 'Adding CSS and JavaScript' },
  { id: 'summary', label: 'Summary' },
]

const venvUnix = `python -m venv .venv

# activate the environment
source .venv/bin/activate`

const venvWindows = `python -m venv .venv

# activate the environment
.venv\\Scripts\\activate`

const viewsPy = `from django.http import HttpResponse

def home(request):
    return HttpResponse("<h1>Welcome to Saugat's Django Project: Home page</h1>")

def about(request):
    return HttpResponse("<h1>Welcome to Saugat's Django Project: About page</h1>")

def contact(request):
    return HttpResponse("<h1>Welcome to Saugat's Django Project: Contact page</h1>")`

const urlsPy = `from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),
]`

const indexHtml = `<!DOCTYPE html>
<html>
  <head>
    <title>Welcome to Saugat's Django Project</title>
  </head>
  <body>
    <h1>Welcome to Saugat's Django Project</h1>
  </body>
</html>`

const styleCss = `body {
  background-color: #161616;
  font-family: Arial, sans-serif;
  color: #fff;
}`

const settingsPy = `import os

# inside TEMPLATES
'DIRS': ['templates'],

STATIC_URL = '/static/'
STATICFILES_DIRS = [os.path.join(BASE_DIR, 'static')]`

const loadStatic = `{% load static %}
<link rel="stylesheet" href="{% static 'css/style.css' %}">`

const renderView = `from django.shortcuts import render

def home(request):
    return render(request, 'index.html')`

export default function DjangoIntro() {
  return (
    <DocPage
      page={pageByPath['/']}
      headings={headings}
      lead="Django is a popular, high-level Python framework trusted by companies like Instagram, Mozilla, and Pinterest for building fast, reliable web applications."
    >
      <p>
        This guide walks through the basics: setting up a Django project, wiring up views and
        templates, and adding static files like CSS and JavaScript. By the end, you'll have a
        working local server rendering a styled page.
      </p>

      <h2 id="what-is-django">What is Django?</h2>
      <p>
        Django is a high-level Python web framework built around rapid development and clean,
        pragmatic design. It handles most of the repetitive parts of web development so you can
        focus on what's unique to your app, instead of reinventing the wheel.
      </p>
      <p>
        It follows the Model-View-Template pattern — often described as Django's take on MVC — and
        ships with an ORM, a templating engine, and a built-in admin panel out of the box.
      </p>

      <h2 id="environment-setup">Environment Setup</h2>
      <p>
        Before installing Django, set up an isolated virtual environment so project dependencies
        don't clash with anything else on your system.
      </p>
      <CodeTabs
        defaultTab="windows"
        tabs={[
          { key: 'macos', label: 'MacOS', lang: 'bash', code: venvUnix },
          { key: 'windows', label: 'Windows', lang: 'bash', code: venvWindows },
          { key: 'linux', label: 'Linux', lang: 'bash', code: venvUnix },
        ]}
      />
      <p>With the environment active, install Django using pip:</p>
      <CodeBlock filename="Terminal" lang="bash" code={`python -m pip install django\npip install -r requirements.txt`} />

      <h2 id="django-project">Django Project</h2>
      <p>
        A Django project is the collection of settings and configuration that defines your
        application — apps, templates, static files, and everything else that makes it run.
      </p>
      <p>
        Scaffold a new one with <code>django-admin</code>:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`django-admin startproject saugat-django\ncd saugat-django`} />
      <p>
        This creates a <code>saugat-django</code> directory with the standard Django project layout
        already in place.
      </p>

      <h2 id="start-server">Start a Django Server</h2>
      <p>With the project scaffolded, start the development server:</p>
      <CodeBlock filename="Terminal" lang="bash" code="python manage.py runserver" />
      <p>
        The server boots up and is reachable at <code>localhost:8000</code>. You'll likely see a
        warning about unapplied migrations — that's expected on a brand-new project, so ignore it
        for now; it's addressed later.
      </p>

      <h2 id="first-views">Creating our first views</h2>
      <p>
        Views are just functions that take a request and return a response. Create a{' '}
        <code>views.py</code> file inside <code>saugat-django</code> with three simple views — home,
        about, and contact — each returning a bit of HTML:
      </p>
      <CodeBlock filename="views.py" lang="python" code={viewsPy} />
      <p>
        Next, wire these up in <code>urls.py</code>. If the file already exists, just append the new
        patterns:
      </p>
      <CodeBlock filename="urls.py" lang="python" code={urlsPy} />
      <p>
        Restart the server and visit each route — <code>localhost:8000</code>,{' '}
        <code>localhost:8000/about</code>, <code>localhost:8000/contact</code> — and you should see:
      </p>
      <ul>
        <li>Welcome to Saugat's Django Project: Home page</li>
        <li>Welcome to Saugat's Django Project: About page</li>
        <li>Welcome to Saugat's Django Project: Contact page</li>
      </ul>

      <h2 id="templates">Adding Templates</h2>
      <p>
        Returning raw HTML strings from a view doesn't scale — that's what templates are for. Create{' '}
        <code>templates/index.html</code> at the same level as <code>manage.py</code> (not inside an
        app folder):
      </p>
      <CodeBlock filename="templates/index.html" lang="html" code={indexHtml} />
      <p>
        Point Django at this template (see the settings change below), restart the server, and visit{' '}
        <code>localhost:8000</code> — you'll see the same heading, now rendered from an actual
        template file.
      </p>

      <h2 id="css-js">Adding CSS and JavaScript</h2>
      <p>
        Static files — CSS, JavaScript, images — live in their own folder. Create{' '}
        <code>static/css/style.css</code>:
      </p>
      <CodeBlock filename="static/css/style.css" lang="css" code={styleCss} />
      <p>
        And <code>static/js/script.js</code>:
      </p>
      <CodeBlock filename="static/js/script.js" lang="js" code={`console.log("Hello, world!");`} />
      <p>
        Tell Django where to find both templates and static files in <code>settings.py</code>:
      </p>
      <CodeBlock filename="settings.py" lang="python" code={settingsPy} />
      <p>
        Load the stylesheet at the top of <code>templates/index.html</code>:
      </p>
      <CodeBlock filename="templates/index.html" lang="html" code={loadStatic} />
      <p>Finally, point the home view at the template instead of a raw string:</p>
      <CodeBlock filename="views.py" lang="python" code={renderView} />
      <p>
        Restart the server and reload <code>localhost:8000</code> — same content as before, but now
        it's styled by <code>style.css</code> and ready for <code>script.js</code> to add
        interactivity.
      </p>

      <h2 id="summary">Summary</h2>
      <p>
        In this guide, you set up a virtual environment, installed Django, scaffolded a project, and
        connected views, templates, and static files together. From here, the natural next steps are
        Django's ORM and models, template tags for dynamic content, and Django's built-in admin —
        covered in the next sections.
      </p>
    </DocPage>
  )
}
