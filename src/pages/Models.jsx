import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'defining', label: 'Defining a Model' },
  { id: 'field-types', label: 'Common Field Types' },
  { id: 'migrations', label: 'Migrations' },
  { id: 'querying', label: 'Querying' },
  { id: 'admin-panel', label: 'Admin Panel Setup' },
]

const modelPy = `from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    body = models.TextField()
    published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title`

const querying = `Post.objects.all()
Post.objects.filter(published=True)
Post.objects.get(id=1)
Post.objects.create(title="Hello", body="First post")`

const adminPy = `from django.contrib import admin
from .models import Post

admin.site.register(Post)`

export default function Models() {
  return (
    <DocPage
      page={pageByPath['/models']}
      headings={headings}
      lead="Models are Python classes that map straight onto database tables — this is Django's ORM, and it's how your app talks to the database without writing raw SQL."
    >
      <h2 id="defining">Defining a Model</h2>
      <p>
        Add a model class to your app's <code>models.py</code>. Each attribute becomes a column, and
        Django works out the SQL for you:
      </p>
      <CodeBlock filename="models.py" lang="python" code={modelPy} />

      <h2 id="field-types">Common Field Types</h2>
      <p>
        A handful of fields cover most models: <code>CharField</code> (short text, needs{' '}
        <code>max_length</code>), <code>TextField</code> (long text), <code>IntegerField</code>,{' '}
        <code>BooleanField</code>, <code>DateTimeField</code>, and <code>ForeignKey</code> for
        relationships — covered on the next page.
      </p>

      <h2 id="migrations">Migrations</h2>
      <p>
        Django compares your models to the database, generates migration files describing the
        difference, then applies them:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`python manage.py makemigrations\npython manage.py migrate`} />
      <p>
        Run <code>makemigrations</code> every time you change a model, and <code>migrate</code> to
        apply it to the actual database.
      </p>

      <h2 id="querying">Querying</h2>
      <p>
        Every model gets a manager — <code>objects</code> — for querying. Try these in{' '}
        <code>python manage.py shell</code>:
      </p>
      <CodeBlock filename="Django shell" lang="python" code={querying} />

      <h2 id="admin-panel">Admin Panel Setup</h2>
      <p>
        Django's built-in admin gives you a working interface for your models with almost no code.
        Register the model:
      </p>
      <CodeBlock filename="admin.py" lang="python" code={adminPy} />
      <p>Create an admin user, then log in:</p>
      <CodeBlock filename="Terminal" lang="bash" code="python manage.py createsuperuser" />
      <p>
        Follow the prompts for a username, email, and password, then visit{' '}
        <code>localhost:8000/admin/</code> — you'll see <strong>Post</strong> listed, with full
        add/edit/delete screens generated automatically.
      </p>
    </DocPage>
  )
}
