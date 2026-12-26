import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { COMPANY, PHONE_HREF, whatsappLink } from '../config/constants'

const items = [
  { icon: FaWhatsapp, label: 'WhatsApp', value: COMPANY.whatsappDisplay, href: whatsappLink(), external: true },
  { icon: FaPhone, label: 'Phone', value: COMPANY.phone, href: PHONE_HREF },
  { icon: FaEnvelope, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: FaMapMarkerAlt, label: 'Service Area', value: COMPANY.serviceArea },
]

export default function ContactInfo() {
  return (
    <ul className="space-y-4">
      {items.map(({ icon: Icon, label, value, href, external }) => (
        <li key={label} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-green/20 flex items-center justify-center shrink-0">
            <Icon className="text-brand-green-accent" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-400">{label}</p>
            {href ? (
              <a href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} className="text-gray-200 hover:text-brand-green-accent transition break-words">{value}</a>
            ) : (
              <p className="text-gray-200">{value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
