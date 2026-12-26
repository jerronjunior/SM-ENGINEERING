import { Link } from 'react-router-dom'
import { MAIN_LINKS, MORE_LINKS, QUOTE_LINK, LEGAL_LINKS } from '../data/navigation'
import { SERVICES } from '../data/services'
import { useProjects } from '../components/ProjectsProvider'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'

const buildGroups = (projects) => [
  { title: 'Pages', links: [...MAIN_LINKS, QUOTE_LINK, ...MORE_LINKS] },
  { title: 'Our Services', links: SERVICES.map((s) => ({ to: `/services#${s.id}`, label: s.title })) },
  { title: 'Our Projects', links: projects.map((p) => ({ to: `/projects/${p.slug}`, label: p.title })) },
  { title: 'Legal', links: LEGAL_LINKS },
]

export default function Sitemap() {
  const { projects } = useProjects()
  const groups = buildGroups(projects).filter((g) => g.links.length)
  return (
    <>
      <Seo title="Sitemap" description="All pages on the SM Design Engineering website." />
      <PageHero eyebrow="Find your way" title="Sitemap" />
      <section className="py-16 container mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {groups.map(({ title, links }) => (
          <div key={title}>
            <h2 className="text-lg font-semibold text-white mb-4">{title}</h2>
            <ul className="space-y-2">
              {links.map(({ to, label }) => <li key={to}><Link to={to} className="text-gray-300 hover:text-brand-green-accent">{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}
