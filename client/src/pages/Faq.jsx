import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { FAQS } from '../data/faqs'
import { whatsappLink } from '../config/constants'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

export default function Faq() {
  return (
    <>
      <Seo title="Frequently Asked Questions" description="Answers about SM Design Engineering's house planning, 2D and 3D design, cost estimation, renovation design and quotations in Sri Lanka." />
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
      <PageHero eyebrow="FAQ" title="Frequently Asked Questions" />
      <section className="py-16 container mx-auto px-4 max-w-3xl">
        <div className="space-y-4">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} open={i === 0} className="section-card p-5">
              <summary className="cursor-pointer text-white font-semibold">{q}</summary>
              <p className="text-gray-300 mt-3">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link to="/request-a-quote" className="btn-primary">Request a Quote</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-secondary">WhatsApp Us</a>
        </div>
      </section>
    </>
  )
}
