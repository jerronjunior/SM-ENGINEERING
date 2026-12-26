import { FaFacebookF, FaInstagram, FaPinterestP, FaYoutube } from 'react-icons/fa'
import { SOCIAL_LINKS } from '../config/constants'

const platforms = [
  { key: 'facebook', label: 'Facebook', icon: FaFacebookF },
  { key: 'instagram', label: 'Instagram', icon: FaInstagram },
  { key: 'pinterest', label: 'Pinterest', icon: FaPinterestP },
  { key: 'youtube', label: 'YouTube', icon: FaYoutube },
].filter(({ key }) => SOCIAL_LINKS[key])

export const hasSocialLinks = platforms.length > 0

export default function SocialLinks() {
  return platforms.map(({ key, label, icon: Icon }) => (
    <a key={key} href={SOCIAL_LINKS[key]} target="_blank" rel="noopener noreferrer" aria-label={label} className="p-2.5 rounded-xl bg-brand-green/30 text-brand-green-accent hover:bg-brand-green transition-colors">
      <Icon size={18} />
    </a>
  ))
}
