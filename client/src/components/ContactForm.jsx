import EnquiryForm from './EnquiryForm'
import { DISTRICTS } from '../config/constants'
import { SERVICES } from '../data/services'

const groups = [{
  fields: [
    { name: 'name', label: 'Full Name', required: true, autoComplete: 'name' },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: true, autoComplete: 'tel' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, autoComplete: 'email' },
    { name: 'district', label: 'District', type: 'select', options: DISTRICTS },
    { name: 'service', label: 'Service Required', type: 'select', options: SERVICES.map((s) => s.title), required: true, wide: true },
    { name: 'details', label: 'Project Details', type: 'textarea', required: true, wide: true },
  ],
}]

export default function ContactForm() {
  return (
    <EnquiryForm
      heading="Enquiry Form"
      subject="Website enquiry – SM Design Engineering"
      groups={groups}
      uploadLabel="Upload Reference Image (Optional)"
      accept="image/*"
      submitLabel="Submit"
    />
  )
}
