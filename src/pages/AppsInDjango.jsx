import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'overview', label: 'Overview' },
  { id: 'creating-app', label: 'Creating an App' },
  { id: 'installed-apps', label: 'Registering the App' },
  { id: 'app-templates', label: 'Templates in Apps' },
  { id: 'base-layout', label: 'Common Layout' },
]

const installedApps = `INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'chai',
]`

const viewsPy = `from django.shortcuts import render

def all_chai(request):
    return render(request, 'all_chai.html')`

const appUrls = `from django.urls import path
from . import views

urlpatterns = [
    path('', views.all_chai, name='all_chai'),
]`

const projectUrls = `from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('chai/', include('chai.urls')),
]`

const baseHtml = `{% load static %}

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="{% static 'style.css' %}">

  <title>
    {% block title %}
      Chai aur Django
    {% endblock title %}
  </title>
</head>
<body>
  <nav>I will add it later</nav>
  {% block content %}
  {% endblock %}
</body>
</html>`

const childTemplate = `{% extends "base.html" %}

{% block title %}
  All Chai
{% endblock %}

{% block content %}
  <h1>All Chai</h1>
  <p>This is the all chai page.</p>
{% endblock %}`

export default function AppsInDjango() {
  return (
    <DocPage
      page={pageByPath['/apps']}
      headings={headings}
      lead="The most common way to organize a Django project is with apps — self-contained modules that bundle models, views, templates, and other components into logical, reusable units."
    >
      <p>
        An app is a self-contained module that contains models, views, templates, and other
        components of your project. Apps let you organize your code into logical units, making the
        project easier to manage and maintain.
      </p>

      <h2 id="creating-app">Creating an App</h2>
      <p>
        You can create an app manually, or let the <code>startapp</code> command scaffold it for you.
        Navigate to the directory where you want the app and run:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code="python manage.py startapp chai" />
      <p>
        This creates a new directory called <code>chai</code> with the necessary files and
        directories for an app.
      </p>

      <h2 id="installed-apps">Registering the App</h2>
      <p>
        To add the app to your project, add its name to the <code>INSTALLED_APPS</code> setting in
        your project's <code>settings.py</code> file:
      </p>
      <CodeBlock filename="settings.py" lang="python" code={installedApps} />
      <p>
        This registers the <code>chai</code> app with your project's installed apps.
      </p>

      <h2 id="app-templates">Templates in Apps and Layout Extension</h2>
      <p>
        Templates are organized into apps — each app can have its own <code>templates</code>{' '}
        directory. Inside the <code>chai</code> directory, create a <code>templates</code> directory
        and add an <code>all_chai.html</code> file to it, then put your basic HTML in that file.
      </p>
      <p>
        To serve this file, we need a view and a URL. Create a <code>views.py</code> file in your
        app's directory:
      </p>
      <CodeBlock filename="views.py" lang="python" code={viewsPy} />
      <p>
        This view renders the <code>all_chai.html</code> template when it is called. Next, create a{' '}
        <code>urls.py</code> file in your app's directory:
      </p>
      <CodeBlock filename="urls.py" lang="python" code={appUrls} />
      <p>
        This urlpattern maps the root URL of the app to the <code>all_chai</code> view. Now make the
        project aware of it by including the app's URLs in the project's <code>urls.py</code>:
      </p>
      <CodeBlock filename="urls.py" lang="python" code={projectUrls} />
      <p>
        This includes the <code>chai.urls</code> file in the project's urlpatterns. You can now
        access the <code>all_chai</code> view at <code>http://localhost:8000/chai/</code>.
      </p>

      <h2 id="base-layout">Common Layout for All Pages</h2>
      <p>
        You can create a common layout for every page using a <code>base.html</code> template. Create{' '}
        <code>base.html</code> in your project's <code>templates</code> directory:
      </p>
      <CodeBlock filename="base.html" lang="html" code={baseHtml} />
      <p>
        This layout can now be used for all pages in your project. To use it, extend it from your
        templates. For the <code>all_chai</code> view, add this to <code>all_chai.html</code>:
      </p>
      <CodeBlock filename="all_chai.html" lang="html" code={childTemplate} />
      <p>
        This uses the <code>base.html</code> layout and overrides the <code>title</code> and{' '}
        <code>content</code> blocks with the appropriate values for the <code>all_chai</code> view.
      </p>
    </DocPage>
  )
}
