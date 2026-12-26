import { useEffect, useMemo, useState } from 'react'
import { saveProject } from '../../firebase/admin'
import { DISTRICTS } from '../../config/constants'
import { SERVICES } from '../../data/services'

const MAX_IMAGES = 30
const inputClass = 'w-full px-4 py-3 rounded-xl bg-brand-blue-dark border border-brand-green/30 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-green-accent'

function Field({ label, wide, children }) {
  return (
    <label className={`block ${wide ? 'sm:col-span-2' : ''}`}>
      <span className="block text-sm text-gray-300 mb-1">{label}</span>
      {children}
    </label>
  )
}

export default function ProjectForm({ project, onCancel, onSaved }) {
  const [form, setForm] = useState({
    title: project?.title ?? '',
    description: project?.description ?? '',
    category: project?.category ?? '',
    example: project?.example ?? false,
  })
  const [details, setDetails] = useState(project?.details ?? {})
  const [images, setImages] = useState(project?.images ?? [])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const files = useMemo(() => images.filter((i) => typeof i !== 'string'), [images])
  const [previews, setPreviews] = useState(new Map())
  useEffect(() => {
    const urls = new Map(files.map((f) => [f, URL.createObjectURL(f)]))
    setPreviews(urls)
    return () => urls.forEach((u) => URL.revokeObjectURL(u))
  }, [files])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const detail = (key) => ({ value: details[key] ?? '', onChange: (e) => setDetails((d) => ({ ...d, [key]: e.target.value })), className: inputClass })

  const addFiles = (e) => {
    const added = [...e.target.files]
    e.target.value = ''
    if (images.length + added.length > MAX_IMAGES) {
      setError(`A project can have up to ${MAX_IMAGES} images.`)
      return
    }
    setError('')
    setImages((list) => [...list, ...added])
  }

  const submit = async (e) => {
    e.preventDefault()
    const title = form.title.trim()
    if (!title) {
      setError('Enter a project title.')
      return
    }
    setSaving(true)
    setError('')
    try {
      await saveProject(project, {
        ...form,
        title,
        description: form.description.trim(),
        details: Object.fromEntries(Object.entries(details).map(([k, v]) => [k, v.trim()]).filter(([, v]) => v)),
        images,
      })
    } catch (err) {
      console.error(err)
      setError(`The project was not saved: ${err.message}`)
      setSaving(false)
      return
    }
    await onSaved(title)
  }

  return (
    <form onSubmit={submit} className="max-w-4xl mx-auto p-6 md:p-8 section-card">
      <h2 className="text-2xl font-bold text-white mb-6">{project ? 'Edit project' : 'Add project'}</h2>
      <fieldset disabled={saving} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Project title *" wide><input required maxLength={150} value={form.title} onChange={set('title')} className={inputClass} /></Field>
          <Field label="Category *" wide>
            <select required value={form.category} onChange={set('category')} className={inputClass}>
              <option value="">Select…</option>
              {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.projectLabel} ({s.title})</option>)}
            </select>
          </Field>
          <Field label="Description *" wide><textarea required rows={5} maxLength={5000} value={form.description} onChange={set('description')} className={inputClass} /></Field>
          <Field label="Location"><input placeholder="e.g. Hikkaduwa" {...detail('Location')} /></Field>
          <Field label="District">
            <select {...detail('District')}>
              <option value="">Select…</option>
              {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Project type"><input placeholder="e.g. Residential House" {...detail('Project Type')} /></Field>
          <Field label="Design category"><input placeholder="e.g. 3D Exterior Design" {...detail('Design Category')} /></Field>
          <Field label="Floors"><input placeholder="e.g. Ground Floor + First Floor" {...detail('Floors')} /></Field>
          <Field label="Status"><input placeholder="e.g. Completed" {...detail('Status')} /></Field>
        </div>

        <div>
          <Field label="Images (JPG, PNG or WebP). The first image is the cover.">
            <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={addFiles} className="w-full text-sm text-gray-400 file:mr-4 file:px-4 file:py-2.5 file:rounded-lg file:border-0 file:bg-brand-green file:text-white file:cursor-pointer" />
          </Field>
          {images.length > 0 && (
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              {images.map((image, i) => (
                <li key={typeof image === 'string' ? image : previews.get(image) ?? `new-${i}`}>
                  <img src={typeof image === 'string' ? image : previews.get(image)} alt={`Project image ${i + 1}`} className="w-full aspect-[4/3] object-cover rounded-lg bg-brand-blue-light" />
                  <div className="flex justify-between text-sm mt-1">
                    {i === 0 ? <span className="text-gray-300">Cover</span> : (
                      <button type="button" onClick={() => setImages((l) => [image, ...l.filter((x) => x !== image)])} className="text-brand-green-accent hover:underline" aria-label={`Make image ${i + 1} the cover`}>Make cover</button>
                    )}
                    <button type="button" onClick={() => setImages((l) => l.filter((x) => x !== image))} className="text-red-400 hover:underline" aria-label={`Remove image ${i + 1}`}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <label className="flex items-center gap-3 text-gray-300">
          <input type="checkbox" checked={form.example} onChange={(e) => setForm((f) => ({ ...f, example: e.target.checked }))} className="w-5 h-5" />
          Label this as an example, not a real project
        </label>
      </fieldset>

      <p role="alert" className="text-red-400 mt-6 empty:hidden">{error}</p>
      <div className="flex flex-wrap gap-4 mt-6">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">{saving ? 'Saving…' : 'Save project'}</button>
        <button type="button" disabled={saving} onClick={onCancel} className="btn-secondary disabled:opacity-50">Cancel</button>
      </div>
    </form>
  )
}
