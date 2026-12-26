import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DETAIL_ORDER } from '../data/projects'
import { getService } from '../data/services'
import { useProjects } from '../components/ProjectsProvider'
import Seo from '../components/Seo'
import NotFound from './NotFound'

function Lightbox({ images, index, title, onChange, onClose }) {
  const count = images.length
  const step = (delta) => onChange((index + delta + count) % count)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])

  const button = 'absolute z-10 bg-black/70 hover:bg-black text-white px-4 py-3 rounded-lg'
  return (
    <div role="dialog" aria-modal="true" aria-label={`${title} images`} className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center p-4" onClick={onClose}>
      <button type="button" autoFocus className={`${button} top-4 right-4`} onClick={onClose}>Close</button>
      {count > 1 && (
        <>
          <button type="button" className={`${button} left-3 bottom-4 md:bottom-auto`} onClick={(e) => { e.stopPropagation(); step(-1) }}>Prev</button>
          <button type="button" className={`${button} right-3 bottom-4 md:bottom-auto`} onClick={(e) => { e.stopPropagation(); step(1) }}>Next</button>
        </>
      )}
      <img src={images[index]} alt={`${title}, image ${index + 1} of ${count}`} className="max-h-[80vh] max-w-full object-contain rounded-xl" onClick={(e) => e.stopPropagation()} />
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const [open, setOpen] = useState(null)
  const { projects, status, reload } = useProjects()
  const project = projects.find((p) => p.slug === slug)
  if (!project && status !== 'ready') {
    return (
      <div className="container mx-auto px-4 py-28 text-center text-gray-300 min-h-screen">
        {status === 'loading' ? 'Loading project…' : (
          <>This project could not be loaded. <button type="button" onClick={reload} className="text-brand-green-accent underline">Try again</button></>
        )}
      </div>
    )
  }
  if (!project) return <NotFound />

  const { title, description, images, details = {}, example, category } = project
  const service = getService(category)

  return (
    <>
      <Seo title={title} description={description} />
      <article className="container mx-auto px-4 py-16 max-w-5xl">
        <Link to="/projects" className="text-brand-green-accent hover:underline">← Our Projects</Link>
        <h1 className="text-3xl md:text-5xl font-bold text-white mt-6 mb-4">{title}</h1>
        {example && <p className="inline-block px-3 py-1 rounded-lg bg-amber-600 text-white text-sm mb-4">Example project</p>}

        <div className="grid md:grid-cols-[3fr_2fr] gap-10 my-8">
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">Project Description</h2>
            <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">{description}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">Project Details</h2>
            <dl className="space-y-2">
              {DETAIL_ORDER.filter((k) => details[k]).map((k) => (
                <div key={k} className="flex flex-wrap gap-x-2">
                  <dt className="text-gray-400">{k}:</dt><dd className="text-gray-200">{details[k]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((src, i) => (
              <button key={src} type="button" onClick={() => setOpen(i)} aria-label={`Open image ${i + 1}`} className={`overflow-hidden rounded-xl ${i === 0 ? 'col-span-2 md:col-span-3 aspect-video' : 'aspect-[4/3]'}`}>
                <img src={src} alt={`${title}, view ${i + 1}`} loading={i ? 'lazy' : 'eager'} decoding="async" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-4">
          <Link to="/request-a-quote" className="btn-primary">Request a Quote</Link>
          {service && <Link to={`/services#${service.id}`} className="btn-secondary">{service.title}</Link>}
        </div>
      </article>
      {open !== null && <Lightbox images={images} index={open} title={title} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}
