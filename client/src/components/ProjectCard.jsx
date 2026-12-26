import { Link } from 'react-router-dom'
import { HiOutlinePhotograph } from 'react-icons/hi'
import { getService } from '../data/services'

export default function ProjectCard({ project }) {
  const cover = project.images[0]
  return (
    <Link to={`/projects/${project.slug}`} className="block h-full group overflow-hidden section-card">
      <div className="aspect-video bg-brand-blue-light relative overflow-hidden">
        {cover ? (
          <img src={cover} alt={project.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            <HiOutlinePhotograph size={48} aria-hidden="true" />
          </div>
        )}
        {project.example && (
          <span className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-medium">Example</span>
        )}
      </div>
      <div className="p-5">
        <p className="text-brand-green-accent text-xs mb-2 font-medium">{getService(project.category)?.projectLabel}</p>
        <h3 className="text-lg font-semibold text-white mb-1">{project.title}</h3>
        <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
      </div>
    </Link>
  )
}
