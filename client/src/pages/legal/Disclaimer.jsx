import { Link } from 'react-router-dom'
import LegalPage from '../../components/LegalPage'

export default function Disclaimer() {
  return (
    <LegalPage title="Disclaimer" description="Disclaimer for the SM Design Engineering website, designs, visualizations and estimates.">
      <p>All information, drawings, designs, images and content displayed on this website are provided for general informational and presentation purposes.</p>
      <p>Project designs, visualizations and estimates are based on the information and requirements provided by clients. Actual construction costs, material quantities and project outcomes may vary depending on site conditions, specifications, material prices and other factors.</p>
      <p>Conceptual drawings and visualizations should not be treated as approved construction documents unless appropriately reviewed and authorized by qualified professionals.</p>
      <p>Structural designs, calculations, approvals and construction-related work must comply with applicable laws, regulations and professional requirements.</p>
      <p>SM Design Engineering shall not be responsible for construction decisions or modifications made without the necessary professional review and authorization.</p>
      <p>For project-specific clarification, please <Link to="/contact" className="text-brand-green-accent underline">contact us directly</Link>.</p>
    </LegalPage>
  )
}
