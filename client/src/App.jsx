import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import WhatsAppButton from './components/WhatsAppButton'
import Chatbot from './components/Chatbot'
import ProjectsProvider from './components/ProjectsProvider'

const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Contact = lazy(() => import('./pages/Contact'))
const RequestQuote = lazy(() => import('./pages/RequestQuote'))
const Faq = lazy(() => import('./pages/Faq'))
const Sitemap = lazy(() => import('./pages/Sitemap'))
const Disclaimer = lazy(() => import('./pages/legal/Disclaimer'))
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'))
const TermsConditions = lazy(() => import('./pages/legal/TermsConditions'))
const CookiePolicy = lazy(() => import('./pages/legal/CookiePolicy'))
const Admin = lazy(() => import('./pages/admin/Admin'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return // the target page scrolls to its own section
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return (
    <ProjectsProvider>
      <Routes>
        <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="request-a-quote" element={<RequestQuote />} />
          <Route path="faq" element={<Faq />} />
          <Route path="sitemap" element={<Sitemap />} />
          <Route path="disclaimer" element={<Disclaimer />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-conditions" element={<TermsConditions />} />
          <Route path="cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      {!pathname.startsWith('/admin') && (
        <>
          <WhatsAppButton />
          <Chatbot />
        </>
      )}
    </ProjectsProvider>
  )
}

export default App
