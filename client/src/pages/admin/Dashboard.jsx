import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiOutlinePhotograph } from 'react-icons/hi'
import { deleteProject, importProjects, logOut } from '../../firebase/admin'
import { useProjects } from '../../components/ProjectsProvider'
import { PROJECTS as STARTER_PROJECTS } from '../../data/projects'
import { getService } from '../../data/services'
import ProjectForm from './ProjectForm'

export default function Dashboard({ user }) {
  const { projects, status, reload } = useProjects()
  const [editing, setEditing] = useState(null) // null = list, {} = new, project = edit
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState(null)

  const run = async (action, success) => {
    setBusy(true)
    setNotice(null)
    try {
      await action()
      await reload()
      setNotice({ text: success })
    } catch (error) {
      console.error(error)
      setNotice({ error: true, text: `That did not work: ${error.message}` })
    } finally {
      setBusy(false)
    }
  }

  const remove = (project) => {
    if (window.confirm(`Delete "${project.title}" and its uploaded images? This cannot be undone.`)) {
      run(() => deleteProject(project), `"${project.title}" was deleted.`)
    }
  }

  if (editing) {
    return (
      <ProjectForm
        project={editing.slug ? editing : null}
        onCancel={() => setEditing(null)}
        onSaved={async (title) => {
          await reload()
          setEditing(null)
          setNotice({ text: `"${title}" was saved and is live on the website.` })
          window.scrollTo({ top: 0, behavior: 'instant' })
        }}
      />
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white">Projects</h2>
        <button type="button" onClick={() => { setNotice(null); setEditing({}) }} className="btn-primary">Add project</button>
      </div>

      <p role="status" className={`mb-6 empty:hidden ${notice?.error ? 'text-red-400' : 'text-green-400'}`}>{notice?.text}</p>

      {status === 'loading' && <p className="text-gray-300">Loading projects…</p>}
      {status === 'error' && (
        <p className="text-red-400 mb-6">Projects could not be loaded. <button type="button" onClick={reload} className="underline">Try again</button></p>
      )}

      {status === 'ready' && projects.length === 0 && (
        <div className="p-8 section-card text-gray-300 space-y-5">
          <p>There are no projects yet. Add one, or start with the {STARTER_PROJECTS.length} projects that came with the website. You can edit or delete them afterwards.</p>
          <button type="button" disabled={busy} onClick={() => run(() => importProjects(STARTER_PROJECTS), 'The starter projects were added.')} className="btn-secondary disabled:opacity-50">Add starter projects</button>
        </div>
      )}

      <ul className="space-y-4">
        {projects.map((p) => (
          <li key={p.slug} className="p-4 section-card flex flex-wrap items-center gap-4">
            <div className="w-28 aspect-video rounded-lg overflow-hidden bg-brand-blue-light flex items-center justify-center text-gray-500 shrink-0">
              {p.images[0] ? <img src={p.images[0]} alt="" loading="lazy" className="w-full h-full object-cover" /> : <HiOutlinePhotograph size={28} aria-hidden="true" />}
            </div>
            <div className="flex-1 min-w-48">
              <h3 className="font-semibold text-white">{p.title}</h3>
              <p className="text-sm text-gray-400">
                {getService(p.category)?.projectLabel ?? p.category}, {p.images.length} {p.images.length === 1 ? 'image' : 'images'}{p.example && ', example'}
              </p>
            </div>
            <div className="flex gap-5">
              <Link to={`/projects/${p.slug}`} className="text-gray-300 hover:text-white">View</Link>
              <button type="button" disabled={busy} onClick={() => { setNotice(null); setEditing(p) }} className="text-brand-green-accent hover:underline" aria-label={`Edit ${p.title}`}>Edit</button>
              <button type="button" disabled={busy} onClick={() => remove(p)} className="text-red-400 hover:underline" aria-label={`Delete ${p.title}`}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      <p className="text-sm text-gray-400 mt-12">
        Signed in as {user.email}. <button type="button" onClick={logOut} className="underline hover:text-white">Sign out</button>
      </p>
    </div>
  )
}
