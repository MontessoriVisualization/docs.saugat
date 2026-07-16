// Left-sidebar navigation tree. Items with `to` are real client-side
// routes; items with `href` are placeholders for sections not yet built
// (kept to match the original design). `defaultOpen` expands a section.

export const navTree = [
  {
    label: 'Git & GitHub',
    defaultOpen: true,
    items: [
      { label: 'Git Basics', to: '/git' },
      { label: 'Branching & Merging', to: '/git-branching' },
    ],
  },
  {
    label: 'Django',
    defaultOpen: true,
    items: [
      { label: 'Django Intro', to: '/' },
      { label: 'Jinja Templates', to: '/jinja-templates' },
      { label: 'Apps in Django', to: '/apps' },
      { label: 'Tailwind Integration', to: '/tailwind-integration' },
      { label: 'Admin Panel', to: '/admin-panel' },
      { label: 'Models', to: '/models' },
    ],
  },
]
