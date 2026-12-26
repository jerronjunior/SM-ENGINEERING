import { DISTRICTS } from '../config/constants'
import { SERVICES } from '../data/services'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import EnquiryForm from '../components/EnquiryForm'

const count = { type: 'number', min: 0, inputMode: 'numeric' }

const groups = [
  {
    title: 'Customer Details',
    fields: [
      { name: 'name', label: 'Full Name', required: true, autoComplete: 'name' },
      { name: 'phone', label: 'Contact Number', type: 'tel', required: true, autoComplete: 'tel' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, autoComplete: 'email' },
      { name: 'district', label: 'District / Location', type: 'select', options: DISTRICTS, required: true },
    ],
  },
  {
    title: 'Project Details',
    fields: [
      { name: 'service', label: 'Type of Service Required', type: 'select', options: SERVICES.map((s) => s.title), required: true },
      { name: 'buildingType', label: 'Building Type', placeholder: 'e.g. New house, extension' },
      { name: 'floors', label: 'Number of Floors', ...count },
      { name: 'landSize', label: 'Land Size', placeholder: 'e.g. 10 perches' },
      { name: 'buildingArea', label: 'Approximate Building Area', placeholder: 'e.g. 1,800 sq ft' },
      { name: 'bedrooms', label: 'Number of Bedrooms', ...count },
      { name: 'bathrooms', label: 'Number of Bathrooms', ...count },
      { name: 'requirements', label: 'Additional Requirements', type: 'textarea', wide: true },
      { name: 'information', label: 'Additional Information', type: 'textarea', wide: true, placeholder: 'Please describe your project requirements' },
    ],
  },
]

export default function RequestQuote() {
  return (
    <>
      <Seo title="Request a Quote" description="Request a quotation from SM Design Engineering for house plans, 3D design, interior design, renovation, cost estimation or structural drafting." />
      <PageHero eyebrow="Quotation" title="Request a Quote">
        <p>Thank you for your interest in SM Design Engineering.</p>
        <p>Please provide the following details so we can better understand your project requirements.</p>
      </PageHero>
      <section className="py-16 container mx-auto px-4 max-w-4xl">
        <EnquiryForm
          subject="Quote request – SM Design Engineering"
          groups={groups}
          uploadLabel="Reference drawings or images (Optional)"
          accept="image/*,.pdf,.dwg,.dxf"
          submitLabel="Submit Your Enquiry"
        />
        <div className="text-gray-400 mt-8 space-y-2">
          <p>Our team will review your information and contact you regarding the next steps.</p>
          <p>Submitting an enquiry does not constitute acceptance of a project or a confirmed quotation.</p>
        </div>
      </section>
    </>
  )
}
