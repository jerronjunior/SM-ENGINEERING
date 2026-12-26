import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SERVICES } from '../data/services'
import { projectsIn } from '../data/projects'
import { useProjects } from '../components/ProjectsProvider'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'

export default function Services() {
  const { hash } = useLocation()
  const { projects: allProjects, status } = useProjects()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [hash, status]) // project cards change the page height once loaded

  return (
    <>
      <Seo title="Our Services" description="2D architectural planning, 3D design and visualization, interior and exterior design, renovation design, cost and material estimation, and structural drafting across Sri Lanka." />
      <PageHero eyebrow="What We Offer" title="Our Services">
        <p>Professional building design, drawings, visualization and estimation for your project.</p>
      </PageHero>

      <section className="py-16">
        <div className="container mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ id, icon: Icon, title, summary }, i) => (
            <Link key={id} to={`#${id}`} className="p-6 section-card">
              <div className="flex items-center justify-between mb-4">
                <Icon className="text-brand-green-accent text-3xl" aria-hidden="true" />
                <span className="text-gray-500 font-semibold">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="text-lg font-semibold text-white mb-1">{title}</h2>
              <p className="text-gray-400 text-sm">{summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {SERVICES.map(({ id, title, description, includes, note }, i) => {
        const projects = projectsIn(allProjects, id).slice(0, 3)
        return (
          <section key={id} id={id} className={`py-16 scroll-mt-16 ${i % 2 ? '' : 'bg-brand-blue/40'}`}>
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{title}</h2>
              <p className="text-gray-300 text-lg max-w-3xl mb-6">{description}</p>
              <h3 className="font-semibold text-brand-green-accent mb-3">Our services include:</h3>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-gray-300 list-disc pl-5 marker:text-brand-green-accent">
                {includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {note && <p className="text-gray-400 mt-6 max-w-3xl">{note}</p>}
              {projects.length > 0 && (
                <div className="mt-10">
                  <div className="flex flex-wrap justify-between gap-3 mb-4">
                    <h3 className="font-semibold text-white">Related projects</h3>
                    <Link to={`/projects?category=${id}`} className="text-brand-green-accent hover:underline">View all</Link>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
                  </div>
                </div>
              )}
            </div>
          </section>
        )
      })}

      <section className="py-20 text-center container mx-auto px-4">
        <p className="text-gray-300 mb-8 text-lg">Get in touch to discuss your project requirements.</p>
        <Link to="/request-a-quote" className="btn-primary inline-block">Request a Quote</Link>
      </section>
    </>
  )
}
