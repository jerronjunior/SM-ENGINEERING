import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-28 text-center">
      <Seo title="Page not found" description="This page could not be found." />
      <h1 className="text-3xl font-bold text-white mb-4">Page not found</h1>
      <p className="text-gray-400 mb-8">The page may have moved. Try the sitemap or return home.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-primary">Home</Link>
        <Link to="/sitemap" className="btn-secondary">Sitemap</Link>
      </div>
    </div>
  )
}
