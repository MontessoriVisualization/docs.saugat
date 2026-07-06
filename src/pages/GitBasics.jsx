import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import CmdTable from '../components/CmdTable.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'overview', label: 'Overview' },
  { id: 'command-line', label: 'Command Line Basics' },
  { id: 'commits', label: 'Creating Commits' },
  { id: 'working-staging', label: 'Working vs Staging Area' },
  { id: 'viewing', label: 'Viewing Previous Commits' },
  { id: 'restoring', label: 'Restoring a Commit' },
  { id: 'other-features', label: 'Other Features' },
  { id: 'github', label: 'GitHub' },
  { id: 'uploading', label: 'Uploading Code' },
  { id: 'downloading', label: 'Downloading Code' },
]

const commandLine = [
  ['ls', 'List the files and folders in the current folder'],
  ['cd ~/Desktop/folder', 'Change the folder that the command line is running in'],
]

const commits = [
  ['git init', 'Git will start tracking all changes in the current folder'],
  ['git status', 'Show all changes since the previous commit'],
  ['git add <file|folder>', 'Pick changes to go into next commit'],
  ['git add file', 'Pick individual file'],
  ['git add folder/', 'Pick all files inside a folder (and subfolders)'],
  ['git add .', 'Pick all files (in folder command line is running in)'],
  ['git commit -m "message"', 'Creates a commit with a message attached'],
  ['git commit -m "message" --amend', 'Update previous commit instead of creating new one'],
  ['git log', 'View the commit history'],
  ['git log --all', 'Show all commits (not just current branch)'],
  ['git log --all --graph', 'Show branching visually in the command line'],
]

const staging = [
  ['git reset <file|folder>', 'Move changes from staging to working'],
  ['git reset file', 'Unstage a file'],
  ['git reset folder/', 'Unstage all files in folder'],
  ['git reset .', 'Unstage all files'],
  ['git checkout -- <file|folder>', 'Remove changes from working area'],
  ['git checkout -- file', 'Discard changes to a file'],
  ['git checkout -- folder/', 'Discard changes to all files in folder'],
  ['git checkout -- .', 'Discard all changes'],
]

const restoring = [
  ['git checkout <hash|branch> <file|folder>', 'Restore the contents of files back to a previous commit'],
  ['git checkout <hash|branch> file', 'Restore a file'],
  ['git checkout <hash|branch> folder/', 'Restore all files in folder (& subfolders)'],
  ['git checkout <hash|branch> .', 'Restore all files in project'],
]

const managingRemotes = [
  ['git remote', 'List all remote repositories that are linked'],
  ['git remote -v', 'List all remote repositories (but with more detail)'],
  ['git remote remove <remote_name>', 'Removes a link to a remote repository'],
  ['git remote remove origin', 'Removes the link to the remote repository named "origin"'],
]

const pushing = [
  ['git push <remote_name> <branch>', 'Upload a branch of your git version history to your remote repository'],
  ['git branch', 'Shows a list of available branches'],
  ['git log --all --graph', 'Shows the branches visually in the history'],
  ['git push origin main', 'Upload the branch "main" to the remote repository named "origin"'],
]

const fetching = [
  ['git fetch', 'Updates all remote tracking branches (like origin/main) to show what the branch looks like in the remote repository'],
  ['git pull <remote_name> <branch>', 'Update the local branch with any updates from the remote repository (on GitHub)'],
  ['git pull origin main', 'Downloads any new commits from the main branch on origin, and updates the local main branch with those new commits'],
]

const stagingFlow = `working => staging:     git add .
staging => commit:      git commit -m "message"
staging => working:     git reset <file|folder>
working => remove:      git checkout -- <file|folder>`

export default function GitBasics() {
  return (
    <DocPage
      page={pageByPath['/git']}
      headings={headings}
      lead="A comprehensive reference to master Git from beginner to pro — tracking changes, creating commits, and syncing your work with GitHub."
    >
      <h2 id="command-line">Command Line Basics</h2>
      <p>
        Git runs from the command line, so a couple of navigation commands go a long way before you
        start tracking code:
      </p>
      <CmdTable rows={commandLine} />
      <blockquote>
        <p>
          <strong>💡 Note:</strong> Git commands must be run inside the folder that contains all the
          code.
        </p>
      </blockquote>

      <h2 id="commits">Creating Commits</h2>
      <p>In Git terminology:</p>
      <ul>
        <li>
          <strong>Version</strong> = commit
        </li>
        <li>
          <strong>Version history</strong> = commit history
        </li>
      </ul>
      <CmdTable rows={commits} />

      <h3>Configure Name &amp; Email for Commits</h3>
      <p>Before your first commit, tell Git who you are — this is attached to every commit:</p>
      <CodeBlock
        filename="Terminal"
        lang="bash"
        code={`git config --global user.name "Your Name"\ngit config --global user.email "email@example.com"`}
      />

      <h2 id="working-staging">Working Area vs Staging Area</h2>
      <ul>
        <li>
          <strong>Working Area</strong> = contains changes that start in the working area
        </li>
        <li>
          <strong>Staging Area</strong> = contains changes that will go into the next commit
        </li>
      </ul>
      <p>Changes move between the two areas like this:</p>
      <CodeBlock filename="Flow" lang="text" code={stagingFlow} />
      <p>The commands that move changes around:</p>
      <CmdTable rows={staging} />

      <h2 id="viewing">Viewing Previous Commits</h2>
      <p>Jump to any earlier point in history to inspect it:</p>
      <CodeBlock filename="Terminal" lang="bash" code={`git checkout <commit_hash|branch_name>`} />
      <p>
        <strong>Key concepts:</strong>
      </p>
      <ul>
        <li>
          <strong>
            <code>master</code>
          </strong>{' '}
          = branch name. You can <code>git checkout</code> a branch, and it always points to the
          latest commit on that branch.
        </li>
        <li>
          <strong>
            <code>HEAD</code>
          </strong>{' '}
          = indicates which commit you are currently viewing.
        </li>
      </ul>

      <h2 id="restoring">Restoring to a Previous Commit</h2>
      <p>Bring the contents of specific files back to how they looked in an earlier commit:</p>
      <CmdTable rows={restoring} />

      <h2 id="other-features">Other Features of Git</h2>

      <h3>🔖 Create Aliases (Shortcuts)</h3>
      <p>Give long commands a short name of your own:</p>
      <CodeBlock
        filename="Terminal"
        lang="bash"
        code={`git config --global alias.shortcut <command>\ngit config --global alias.s "status"\n# Now: git s = git status`}
      />

      <h3>🚫 .gitignore</h3>
      <p>
        Create a <code>.gitignore</code> file to tell Git which files or folders it{' '}
        <strong>should not</strong> track — things like build output, secrets, or dependencies.
      </p>

      <h3>🗑️ Remove Git from a Project</h3>
      <p>
        Deleting the hidden <code>.git</code> folder stops Git from tracking the project entirely:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`rm -r -force .git`} />

      <h2 id="github">GitHub</h2>
      <p>
        A <strong>Repository</strong> is a folder containing code where any changes to the code are
        tracked by Git. (To create a repository, make a new folder on your computer, then run{' '}
        <code>git init</code>.)
      </p>
      <p>
        <strong>GitHub</strong> is a service that lets you save your Git repositories online. It also
        helps you:
      </p>
      <ul>
        <li>💾 Back up your code in case you delete it on your computer</li>
        <li>📊 See the history of your code changes more easily</li>
      </ul>
      <blockquote>
        <p>
          <strong>💡 Alternatives include:</strong> Bitbucket and GitLab.
        </p>
      </blockquote>
      <ul>
        <li>
          <strong>Local repository</strong> = a Git repository saved on your computer
        </li>
        <li>
          <strong>Remote repository</strong> = a Git repository saved online (for example, on GitHub)
        </li>
      </ul>

      <h2 id="uploading">Uploading Code to GitHub</h2>

      <h3>🔗 Linking to a Remote Repository</h3>
      <p>Link a local repository to a remote repository and give that link a name:</p>
      <CodeBlock filename="Terminal" lang="bash" code={`git remote add <remote_name> <url>`} />
      <p>
        <strong>Example</strong> — this links a local repository to a GitHub repository and names the
        link <code>origin</code>:
      </p>
      <CodeBlock
        filename="Terminal"
        lang="bash"
        code={`git remote add origin https://github.com/SuperSimpleDev/repository1`}
      />

      <h3>🔧 Managing Remote Repositories</h3>
      <CmdTable rows={managingRemotes} />

      <h3>👤 Configure GitHub Username</h3>
      <p>Configure your GitHub username so you can get access to your GitHub repository:</p>
      <CodeBlock filename="Terminal" lang="bash" code={`git config --global credential.username <username>`} />

      <h3>📤 Pushing to GitHub</h3>
      <CmdTable rows={pushing} />
      <p>
        <strong>Set Upstream (Shortcut).</strong> Set up a shortcut for this branch and remote. Next
        time you're on <code>main</code> and run <code>git push</code>, it automatically pushes{' '}
        <code>main</code> to <code>origin</code>:
      </p>
      <CodeBlock
        filename="Terminal"
        lang="bash"
        code={`git push <remote_name> <branch> --set-upstream\ngit push origin main --set-upstream`}
      />
      <p>
        <strong>Force Push.</strong> Overwrite what's on the remote repository with your branch:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git push <remote_name> <branch> -f`} />

      <h2 id="downloading">Downloading Code from GitHub</h2>

      <h3>📥 Cloning a Repository</h3>
      <p>Download a full repository to your computer:</p>
      <CodeBlock
        filename="Terminal"
        lang="bash"
        code={`git clone <url>\ngit clone https://github.com/SuperSimpleDev/repository1\n\n# Download the repository and give it a different folder name\ngit clone <url> <folder_name>`}
      />

      <h3>🔄 Fetching and Pulling Updates</h3>
      <CmdTable rows={fetching} />
      <p>
        <strong>Set Upstream for Pull.</strong> Sets up a shortcut so the next time you're on{' '}
        <code>main</code> and run <code>git pull</code>, it automatically runs{' '}
        <code>git pull origin main</code>:
      </p>
      <CodeBlock filename="Terminal" lang="bash" code={`git pull origin main --set-upstream`} />
    </DocPage>
  )
}
