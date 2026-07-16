import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'overview', label: 'Overview' },
  { id: 'migrate', label: 'Run Migrations' },
  { id: 'superuser', label: 'Create an Admin User' },
  { id: 'access', label: 'Accessing the Panel' },
]

export default function AdminPanel() {
  return (
    <DocPage
      page={pageByPath['/admin-panel']}
      headings={headings}
      lead="Django ships with a full-featured admin panel out of the box — all of its settings and URLs are already provided, so enabling it takes just a couple of commands."
    >
      <p>
        Now that we have Tailwind CSS installed and configured, we can enable the admin panel in our
        Django project. All settings and URLs for the admin panel are already provided in Django.
      </p>

      <h2 id="migrate">Run Migrations</h2>
      <p>
        First, run the <code>migrate</code> command to create the tables the admin panel needs:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code="python manage.py migrate" />

      <h2 id="superuser">Create an Admin User</h2>
      <p>Next, create the admin user:</p>
      <CodeBlock filename="Terminal" lang="bash" code="python manage.py createsuperuser" />
      <p>
        Add your username, email (this can be empty), and password when the{' '}
        <code>createsuperuser</code> command prompts you.
      </p>

      <h2 id="access">Accessing the Admin Panel</h2>
      <p>
        Now you can access the admin panel by going to <code>localhost:8000/admin</code> in your
        browser. Enter your username and password to log in.
      </p>
      <p>
        Take a tour of the admin panel. And in case you're wondering — yes, you can change the look
        and feel of the admin panel using the many plugins and themes available, but that is out of
        the scope of this tutorial.
      </p>
    </DocPage>
  )
}
