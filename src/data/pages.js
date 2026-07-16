// Ordered Django doc pages. Used to render the prev/next footer.
// `prev`/`next` reference another page's `path`, or a label-only object
// for endpoints that don't route (e.g. "Welcome", "coming soon").

export const pages = [
  {
    slug: 'git',
    path: '/git',
    eyebrow: 'Git & GitHub',
    title: 'Git Basics',
    next: { label: 'Branching & Merging', to: '/git-branching' },
  },
  {
    slug: 'git-branching',
    path: '/git-branching',
    eyebrow: 'Git & GitHub',
    title: 'Branching & Merging',
    prev: { label: 'Git Basics', to: '/git' },
    next: { label: 'More sections coming soon', disabled: true },
  },
  {
    slug: 'django-intro',
    path: '/',
    eyebrow: 'Django',
    title: 'Getting Started',
    prev: { label: 'Welcome', href: '#' },
    next: { label: 'Jinja Templates', to: '/jinja-templates' },
  },
  {
    slug: 'jinja-templates',
    path: '/jinja-templates',
    eyebrow: 'Django',
    title: 'Jinja Templates',
    prev: { label: 'Django Intro', to: '/' },
    next: { label: 'Apps in Django', to: '/apps' },
  },
  {
    slug: 'apps',
    path: '/apps',
    eyebrow: 'Django',
    title: 'Apps in Django',
    prev: { label: 'Jinja Templates', to: '/jinja-templates' },
    next: { label: 'Tailwind Integration', to: '/tailwind-integration' },
  },
  {
    slug: 'tailwind-integration',
    path: '/tailwind-integration',
    eyebrow: 'Django',
    title: 'Tailwind Integration',
    prev: { label: 'Apps in Django', to: '/apps' },
    next: { label: 'Admin Panel', to: '/admin-panel' },
  },
  {
    slug: 'admin-panel',
    path: '/admin-panel',
    eyebrow: 'Django',
    title: 'Admin Panel',
    prev: { label: 'Tailwind Integration', to: '/tailwind-integration' },
    next: { label: 'Models', to: '/models' },
  },
  {
    slug: 'models',
    path: '/models',
    eyebrow: 'Django',
    title: 'Models',
    prev: { label: 'Admin Panel', to: '/admin-panel' },
    next: { label: 'Relationships & Forms', to: '/relationships-forms' },
  },
  {
    slug: 'relationships-forms',
    path: '/relationships-forms',
    eyebrow: 'Django',
    title: 'Relationships & Forms',
    prev: { label: 'Models', to: '/models' },
    next: { label: 'More sections coming soon', disabled: true },
  },
]

export const pageByPath = Object.fromEntries(pages.map((p) => [p.path, p]))
