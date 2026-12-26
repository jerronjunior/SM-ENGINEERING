import { Link } from 'react-router-dom'
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa'
import { COMPANY, PHONE_HREF, whatsappLink } from '../config/constants'
import { MAIN_LINKS, MORE_LINKS, QUOTE_LINK, LEGAL_LINKS } from '../data/navigation'
import { SERVICES } from '../data/services'
import SocialLinks from './SocialLinks'

const linkClass = 'text-gray-400 hover:text-brand-green-accent text-sm transition'

function LinkColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{title}</h2>
      <ul className="space-y-2">
        {links.map(({ to, label }) => <li key={to}><Link to={to} className={linkClass}>{label}</Link></li>)}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-brand-blue border-t border-brand-green/20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <img src="/logo.webp" alt={COMPANY.name} width="810" height="625" loading="lazy" className="w-36 h-auto rounded-xl bg-white mb-4" />
            <p className="text-gray-400 text-sm mb-4">
              A design-focused service provider dedicated to delivering practical, creative and professional building design solutions across Sri Lanka.
            </p>
            <div className="flex flex-wrap gap-3"><SocialLinks /></div>
          </div>
          <LinkColumn title="Quick Links" links={[...MAIN_LINKS, QUOTE_LINK, ...MORE_LINKS]} />
          <LinkColumn title="Our Services" links={SERVICES.map((s) => ({ to: `/services#${s.id}`, label: s.title }))} />
          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h2>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <FaWhatsapp className="text-brand-green-accent shrink-0" aria-hidden="true" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>{COMPANY.whatsappDisplay}</a>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-brand-green-accent shrink-0" aria-hidden="true" />
                <a href={PHONE_HREF} className={linkClass}>{COMPANY.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-brand-green-accent shrink-0" aria-hidden="true" />
                <a href={`mailto:${COMPANY.email}`} className={`${linkClass} break-all`}>{COMPANY.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-brand-green/20 flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center">© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {[...LEGAL_LINKS, { to: '/sitemap', label: 'Sitemap' }].map(({ to, label }) => (
              <li key={to}><Link to={to} className={linkClass}>{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
