import { Link } from 'react-router-dom'
import LegalPage from '../../components/LegalPage'

const terms = [
  'All website content, images and design materials are provided for informational and portfolio purposes.',
  'Project services are subject to individual requirements, agreed scope, quotations and payment terms.',
  'Project timelines depend on the agreed scope, availability of information and client feedback.',
  'Any changes or additional work outside the agreed scope may require a revised quotation.',
  'Website visitors must not copy, reproduce or commercially use our original content, drawings or images without permission.',
  'Conceptual designs and visualizations are not substitutes for required professional approvals or construction authorization.',
  'We reserve the right to update website content and these terms when necessary.',
]

export default function TermsConditions() {
  return (
    <LegalPage title="Terms & Conditions" description="Terms and conditions for using the SM Design Engineering website and services.">
      <p>By accessing and using the SM Design Engineering website, you agree to the following terms.</p>
      <ol className="list-decimal pl-6 space-y-3">{terms.map((t) => <li key={t}>{t}</li>)}</ol>
      <p>For further information, please contact SM Design Engineering through our <Link to="/contact" className="text-brand-green-accent underline">official contact details</Link>.</p>
    </LegalPage>
  )
}
