import { COMPANY } from '../config/constants'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ContactInfo from '../components/ContactInfo'
import ContactForm from '../components/ContactForm'
import SocialLinks, { hasSocialLinks } from '../components/SocialLinks'

export default function Contact() {
  return (
    <>
      <Seo title="Contact Us" description="Contact SM Design Engineering by WhatsApp, phone, email or enquiry form to discuss your building design project. Serving all Sri Lanka." />
      <PageHero eyebrow={`Get in Touch with ${COMPANY.name}`} title="Contact Us">
        <p>Have a building design project or need professional assistance?</p>
        <p>We would be happy to hear from you. Contact us to discuss your requirements and project details.</p>
      </PageHero>

      <section className="py-16">
        <div className="container mx-auto px-4 grid lg:grid-cols-[2fr_3fr] gap-10 items-start">
          <div className="p-6 md:p-8 section-card space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-white mb-5">Contact Information</h2>
              <ContactInfo />
            </div>
            {hasSocialLinks && (
              <div>
                <h2 className="text-xl font-semibold text-white mb-4">Connect with Us</h2>
                <div className="flex flex-wrap gap-3"><SocialLinks /></div>
              </div>
            )}
            <div>
              <h2 className="text-xl font-semibold text-white mb-3">Business Enquiry</h2>
              <p className="text-gray-400">For project enquiries, quotations and service-related questions, please contact us through WhatsApp, email or the enquiry form.</p>
            </div>
            <p className="text-gray-300 font-medium">{COMPANY.name}<br />{COMPANY.tagline}</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
