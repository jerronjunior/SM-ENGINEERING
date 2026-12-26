import { Link, useSearchParams } from 'react-router-dom'
import { SERVICES, getService } from '../data/services'
import { projectsIn } from '../data/projects'
import { useProjects } from '../components/ProjectsProvider'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const active = getService(params.get('category'))
  const { projects: allProjects, status, reload } = useProjects()
  const projects = active ? projectsIn(allProjects, active.id) : allProjects

  const filters = [{ id: '', projectLabel: 'All Projects' }, ...SERVICES]

  return (
    <>
      <Seo title="Our Projects" description="Portfolio of SM Design Engineering: 2D floor plans, 3D house designs, interior designs, renovation projects, cost estimation and structural details." />
      <PageHero eyebrow="Portfolio" title="Our Projects">
        <p>Browse our work by category.</p>
      </PageHero>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex flex-wrap gap-3 justify-center">
            {filters.map(({ id, projectLabel }) => {
              const selected = id === (active?.id || '')
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setParams(id ? { category: id } : {}, { replace: true })}
                  className={`px-5 py-2.5 rounded-lg font-medium transition-colors ${selected ? 'bg-brand-green text-white' : 'bg-brand-blue text-gray-300 hover:bg-brand-blue-light hover:text-white'}`}
                >
                  {projectLabel}
                </button>
              )
            })}
          </div>

          {status === 'loading' ? (
            <p className="text-center text-gray-300 py-16">Loading projects…</p>
          ) : status === 'error' && !projects.length ? (
            <p className="text-center text-gray-300 py-16">
              Projects could not be loaded. <button type="button" onClick={reload} className="text-brand-green-accent underline">Try again</button>
            </p>
          ) : projects.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          ) : (
            <div className="text-center py-16 px-4 section-card">
              <p className="text-gray-300 mb-6">{active ? `${active.projectLabel} will be added soon.` : 'Projects will be added soon.'}</p>
              <Link to={active ? `/services#${active.id}` : '/services'} className="text-brand-green-accent hover:underline">{active ? `About ${active.title}` : 'Our Services'}</Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
