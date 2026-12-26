import { Helmet } from 'react-helmet-async'
import { COMPANY } from '../config/constants'

export default function Seo({ title, description }) {
  const fullTitle = title ? `${title} | ${COMPANY.name}` : `${COMPANY.name} | Professional Design & Engineering Services`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={COMPANY.name} />
    </Helmet>
  )
}
