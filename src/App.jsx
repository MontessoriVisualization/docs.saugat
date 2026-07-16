import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import DjangoIntro from './pages/DjangoIntro.jsx'
import JinjaTemplates from './pages/JinjaTemplates.jsx'
import TailwindIntegration from './pages/TailwindIntegration.jsx'
import Models from './pages/Models.jsx'
import RelationshipsForms from './pages/RelationshipsForms.jsx'
import AppsInDjango from './pages/AppsInDjango.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import GitBasics from './pages/GitBasics.jsx'
import GitBranching from './pages/GitBranching.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DjangoIntro />} />
        <Route path="jinja-templates" element={<JinjaTemplates />} />
        <Route path="tailwind-integration" element={<TailwindIntegration />} />
        <Route path="apps" element={<AppsInDjango />} />
        <Route path="admin-panel" element={<AdminPanel />} />
        <Route path="models" element={<Models />} />
        <Route path="relationships-forms" element={<RelationshipsForms />} />
        <Route path="git" element={<GitBasics />} />
        <Route path="git-branching" element={<GitBranching />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
