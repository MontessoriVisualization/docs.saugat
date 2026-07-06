import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import CmdTable from '../components/CmdTable.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'overview', label: 'Overview' },
  { id: 'branching', label: 'Branching' },
  { id: 'merging', label: 'Merging' },
  { id: 'merge-conflicts', label: 'Merge Conflicts' },
  { id: 'feature-workflow', label: 'Feature Branch Workflow' },
  { id: 'workflow-conflicts', label: 'Conflicts in the Workflow' },
]

const branching = [
  ['git branch <branch_name>', 'Creates a new branch'],
  ['git branch feature1', 'Create a new branch named feature1'],
  ['git checkout <branch_name>', 'Switch to a different branch and start working on it'],
  ['git checkout feature1', 'Switch to feature1. New commits will now be added to feature1'],
  ['git branch -D <branch_name>', 'Deletes a branch'],
  ['git branch -D feature1', 'Deletes the feature1 branch'],
]

const conflictMarkers = `<<<<<<< HEAD
code1
=======
code2
>>>>>>> branch`

const conflictResolved = `<<<<<<< HEAD
code1
=======
code2
>>>>>>> branch

=> code2`

export default function GitBranching() {
  return (
    <DocPage
      page={pageByPath['/git-branching']}
      headings={headings}
      lead="Branching lets you work on multiple features and fixes at the same time without touching the main line of history — then merge the results back together."
    >
      <h2 id="branching">Branching</h2>
      <p>
        <strong>Branching</strong> creates a copy of the version history that you can work on without
        affecting the original. This lets you work on multiple things (features + fixes) at the same
        time.
      </p>
      <CmdTable rows={branching} />
      <p>
        <strong>
          <code>HEAD</code>
        </strong>{' '}
        points to which branch you're currently working on. For example,{' '}
        <code>HEAD -&gt; feature1</code> means you're on the <code>feature1</code> branch — any new
        commits will be added there.
      </p>

      <h2 id="merging">Merging</h2>
      <p>
        Merge the current branch (indicated by <code>HEAD -&gt;</code>) with another branch. The
        result of the merge is saved as a commit on the current branch:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git merge <branch_name> -m "message"`} />
      <p>
        <strong>Example:</strong>
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git checkout main\ngit merge feature1 -m "message"`} />
      <ol>
        <li>First switch to the <code>main</code> branch.</li>
        <li>
          Then merge <code>main</code> with <code>feature1</code>. The result of the merge is added
          to <code>main</code> as a commit (a "merge commit").
        </li>
      </ol>

      <h2 id="merge-conflicts">Merge Conflicts</h2>
      <p>
        If there's a merge conflict (Git doesn't know what the final code should be), it adds this to
        your code:
      </p>
      <CodeBlock filename="Conflict" lang="text" code={conflictMarkers} />
      <ul>
        <li>
          Code between <code>{'<<<<<<< HEAD'}</code> and <code>=======</code> is from the current
          branch (indicated by <code>HEAD -&gt;</code>).
        </li>
        <li>
          Code between <code>=======</code> and <code>{'>>>>>>> branch'}</code> is from the branch
          being merged.
        </li>
      </ul>

      <h3>🔧 Resolving a Merge Conflict</h3>
      <ol>
        <li>Delete all the extra code and just leave the final code that you want:</li>
      </ol>
      <CodeBlock filename="Resolve" lang="text" code={conflictResolved} />
      <ol start={2}>
        <li>
          If there are conflicts in multiple places in your code, repeat step 1 for all those places.
        </li>
        <li>Create a commit:</li>
      </ol>
      <CodeBlock filename="Terminal" lang="bash" code={`git add .\ngit commit -m "message"`} />

      <h2 id="feature-workflow">Feature Branch Workflow</h2>
      <p>A popular process that companies use when adding new features to their software.</p>

      <h3>1️⃣ Create a Feature Branch</h3>
      <CodeBlock
        filename="Terminal"
        lang="bash"
        code={`git branch new-feature\ngit checkout new-feature\n\n# Make some changes to the code...\ngit add .\ngit commit -m "new feature message"`}
      />

      <h3>2️⃣ Upload the Feature Branch to GitHub</h3>
      <CodeBlock filename="Terminal" lang="bash" code={`git push origin new-feature`} />

      <h3>3️⃣ Create a Pull Request on GitHub</h3>
      <p>A pull request lets teammates do code reviews and add comments.</p>

      <h3>4️⃣ Merge the Feature Branch</h3>
      <p>
        Merge the feature branch into the main branch by opening the pull request in the browser and
        clicking "Merge pull request".
      </p>

      <h3>5️⃣ Update the Local Repository</h3>
      <p>
        After merging, update the local repository so it stays in sync with the remote repository on
        GitHub:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git checkout main\ngit pull origin main`} />

      <h2 id="workflow-conflicts">Merge Conflicts in the Feature Branch Workflow</h2>
      <p>
        A merge conflict can happen if 2 or more pull requests change the same file and the same
        line. You can either resolve it on GitHub, or resolve it on your computer.
      </p>

      <h3>🔧 Resolving Merge Conflicts on Your Computer</h3>
      <p>
        <strong>1️⃣ Get the latest updates from <code>main</code>:</strong>
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git checkout main\ngit pull origin main`} />
      <p>
        <strong>2️⃣ Get the latest updates from the feature branch:</strong>
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git checkout feature4\ngit pull origin feature4`} />
      <p>
        <strong>3️⃣ Merge <code>main</code> into the feature branch (<code>feature4</code>):</strong>{' '}
        Notice the direction of the merge — we want the merge commit to stay on the feature branch so
        our teammates can review it.
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git checkout feature4\ngit merge main`} />
      <p>
        <strong>4️⃣ Push the resolved feature branch to GitHub:</strong>
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git push origin feature4`} />
      <p>Now the pull request should be ready to merge again.</p>
    </DocPage>
  )
}
