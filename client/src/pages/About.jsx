import { Link } from 'react-router-dom'
import { HiOutlineLightBulb, HiOutlineEye, HiOutlineCheckCircle } from 'react-icons/hi'
import { COMPANY } from '../config/constants'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'

const commitments = [
  'Understanding client requirements.',
  'Providing clear and practical design solutions.',
  'Maintaining professional communication.',
  'Delivering work with attention to detail.',
  'Building long-term client relationships.',
]

const statements = [
  { icon: HiOutlineLightBulb, title: 'Our Mission', text: 'To provide reliable, practical and well-organized building design solutions while maintaining a strong focus on quality, client satisfaction and attention to detail.' },
  { icon: HiOutlineEye, title: 'Our Vision', text: 'To establish SM Design Engineering as a trusted and recognized design service provider, serving clients across Sri Lanka through professional service and continuous improvement.' },
]

export default function About() {
  return (
    <>
      <Seo title="About Us" description="SM Design Engineering is a professional building design and engineering service provider delivering practical, creative and client-oriented design solutions across Sri Lanka." />
      <PageHero eyebrow={COMPANY.name} title="About Us">
        <p>{COMPANY.tagline}</p>
      </PageHero>

      <section className="py-20 bg-brand-blue/20">
        <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-[2fr_3fr] gap-10 items-center">
          <img src="/logo.webp" alt={COMPANY.name} width="810" height="625" className="w-full max-w-sm h-auto mx-auto rounded-2xl bg-white" />
          <div className="text-gray-300 text-lg space-y-4 leading-relaxed">
            <p>{COMPANY.name} is a professional building design and engineering service provider focused on delivering practical, creative and client-oriented design solutions.</p>
            <p>We specialize in architectural house planning, 2D floor plans, 3D building visualization, interior and exterior design, renovation planning, cost estimation, material quantity calculations and basic structural drafting and detailing.</p>
            <p>We believe that every building project begins with a vision. Our approach is to understand each client's ideas, requirements and expectations and translate them into clear, functional and well-presented design solutions.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-8">
          {statements.map(({ icon: Icon, title, text }) => (
            <div key={title} className="p-8 section-card">
              <Icon className="text-brand-green-accent text-3xl mb-4" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-white mb-3">{title}</h2>
              <p className="text-gray-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-brand-blue/20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Commitment" />
          <ul className="max-w-2xl mx-auto space-y-4">
            {commitments.map((c) => (
              <li key={c} className="flex items-start gap-3 text-gray-300 text-lg">
                <HiOutlineCheckCircle className="text-brand-green-accent text-2xl shrink-0 mt-0.5" aria-hidden="true" />{c}
              </li>
            ))}
          </ul>
          <p className="text-center text-white font-semibold text-lg mt-12 mb-8">{COMPANY.name} – {COMPANY.tagline}</p>
          <div className="text-center"><Link to="/request-a-quote" className="btn-primary inline-block">Request a Quote</Link></div>
        </div>
      </section>
    </>
  )
}
