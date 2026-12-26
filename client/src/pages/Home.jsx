import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { HiOutlineCheckCircle } from 'react-icons/hi'
import { COMPANY, whatsappLink } from '../config/constants'
import { SERVICES } from '../data/services'
import { latestProjects } from '../data/projects'
import { useProjects } from '../components/ProjectsProvider'
import Seo from '../components/Seo'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import ContactInfo from '../components/ContactInfo'
import ContactForm from '../components/ContactForm'

const slides = Array.from({ length: 9 }, (_, i) => `/slide-${i + 1}.jpg`)

const whyUs = [
  'Client-Focused Design Approach',
  'Creative and Practical Design Solutions',
  'Attention to Detail',
  'Professional Project Presentation',
  'Clear Communication',
  'Services for Clients Across Sri Lanka',
]

export default function Home() {
  const { projects } = useProjects()
  const recentProjects = latestProjects(projects)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <Seo description="Professional building design, architectural planning, 2D drawings, 3D visualization, interior and exterior design and cost estimation for clients across Sri Lanka." />

      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] py-16 flex items-center justify-center overflow-hidden page-hero">

        {/* Slideshow background */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence>
            <motion.img
              key={current}
              src={slides[current]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
          </AnimatePresence>
          {/* Dark overlay so text stays readable */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Original gradient / grid overlays */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-brand-green/10 via-transparent to-brand-blue-dark" />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,197,94,0.12),transparent)]" />
        <div className="absolute inset-0 z-[1] bg-grid-pattern bg-grid opacity-30" style={{ backgroundSize: '64px 64px' }} />

        {/* Hero content */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <img src="/logo.webp" alt="" width="810" height="625" className="w-44 md:w-52 h-auto mx-auto mb-8 rounded-2xl bg-white" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              SM DESIGN <span className="text-brand-green-accent">ENGINEERING</span>
            </h1>
            <p className="text-xl md:text-2xl text-white font-semibold mb-3">Professional Design & Engineering Services</p>
            <p className="text-lg text-gray-200 mb-4">Transforming Ideas into Thoughtful Designs.</p>
            <p className="text-gray-300 max-w-2xl mx-auto mb-4">
              We provide professional building design, architectural planning, 2D drawings, 3D visualization, interior and exterior design, cost estimation and related engineering services.
            </p>
            <p className="text-brand-green-accent font-semibold mb-10">{COMPANY.tagline}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/services" className="btn-primary">Explore Our Services</Link>
              <Link to="/projects" className="btn-secondary">View Our Projects</Link>
              <Link to="/contact" className="btn-secondary">Contact Us</Link>
            </div>
          </motion.div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-brand-green-accent w-6'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Welcome to SM Design Engineering" />
          <div className="max-w-3xl mx-auto text-center text-lg text-gray-300 leading-relaxed space-y-4">
            <p>SM Design Engineering is a design-focused service provider dedicated to delivering practical, creative and professional building design solutions.</p>
            <p>We specialize in house planning, architectural drawings, 2D floor plans, 3D visualization, interior and exterior design, cost estimation and related engineering drafting services.</p>
            <p>Our aim is to understand each client's requirements and provide well-organized design solutions with attention to quality, functionality and detail.</p>
            <p className="text-brand-green-accent font-semibold">Your Vision. Our Design.</p>
            <p><Link to="/about" className="text-white underline underline-offset-4 hover:text-brand-green-accent">About our company</Link></p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-blue/40">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Services" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ id, icon: Icon, title, homeTitle, summary }) => (
              <Link key={id} to={`/services#${id}`} className="p-6 section-card">
                <Icon className="text-brand-green-accent text-3xl mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white mb-1">{homeTitle || title}</h3>
                <p className="text-gray-400 text-sm">{summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {recentProjects.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <SectionHeading title="Latest Projects" />
            <div className="flex flex-wrap justify-center gap-6">
              {recentProjects.map((p) => (
                <div key={p.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)] xl:min-w-72">
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/projects" className="text-brand-green-accent font-medium hover:underline underline-offset-4">View all projects</Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-brand-blue/40">
        <div className="container mx-auto px-4">
          <SectionHeading title="Why Choose SM Design Engineering?" subtitle="We aim to make every project a smooth and well-organized experience for our clients." />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 max-w-5xl mx-auto">
            {whyUs.map((item) => (
              <li key={item} className="flex items-start gap-3 text-white font-medium">
                <HiOutlineCheckCircle className="text-brand-green-accent text-2xl shrink-0" aria-hidden="true" />{item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-[2fr_3fr] gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Have a Project in Mind?</h2>
            <p className="text-xl text-gray-200 mb-4">Let us help you bring your ideas to life.</p>
            <p className="text-gray-400 mb-4">Whether you are planning a new home, renovating an existing building or looking for professional design services, we are ready to discuss your requirements.</p>
            <p className="text-white font-semibold mb-8">Contact SM Design Engineering Today.</p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/request-a-quote" className="btn-primary">Get a Quote</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-secondary">WhatsApp Us</a>
            </div>
            <ContactInfo />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
