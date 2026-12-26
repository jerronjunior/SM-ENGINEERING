import { COMPANY } from '../../config/constants'
import LegalPage from '../../components/LegalPage'

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" description="How SM Design Engineering collects and uses personal information submitted through this website.">
      <p>SM Design Engineering respects the privacy of visitors and customers.</p>
      <p>We may collect personal information such as names, contact details, email addresses, project requirements and reference files submitted through our website.</p>
      <p>This information is used only for responding to enquiries, preparing quotations, providing requested services and communicating with customers.</p>
      <p>We do not intentionally sell customers' personal information to third parties.</p>
      <p>Customer information is handled with reasonable care and appropriate security measures.</p>
      <p>Visitors may contact us regarding their personal information or privacy-related questions through our official contact details.</p>
      <p>By using this website and submitting information, you acknowledge this Privacy Policy.</p>
      <p>Contact: <a href={`mailto:${COMPANY.email}`} className="text-brand-green-accent underline">{COMPANY.email}</a></p>
    </LegalPage>
  )
}
