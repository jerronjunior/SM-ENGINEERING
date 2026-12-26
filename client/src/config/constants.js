export const COMPANY = {
  name: 'SM Design Engineering',
  tagline: 'Designing Your Vision. Building Your Future.',
  phone: '+94 77 422 2353',
  whatsapp: '94740486304',
  whatsappDisplay: '+94 74 048 6304',
  email: 'smengconstruction@gmail.com',
  serviceArea: 'All Sri Lanka',
}

export const PHONE_HREF = `tel:${COMPANY.phone.replace(/\s/g, '')}`

// Paste the full profile URLs here. A link stays hidden until its URL is set.
export const SOCIAL_LINKS = {
  facebook: '',
  instagram: '',
  pinterest: '',
  youtube: '',
}

export const API_BASE =
  import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '/api'

// Form service that emails enquiries to the business (e.g. a Formspree form URL).
// When empty, forms hand the enquiry over to WhatsApp instead.
export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''

export const whatsappLink = (text) =>
  `https://wa.me/${COMPANY.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const DISTRICTS = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha',
  'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala',
  'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya',
  'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya',
]
