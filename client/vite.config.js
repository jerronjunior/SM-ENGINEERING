import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { PROJECTS } from './src/data/projects.js'

const STATIC_ROUTES = [
  '/', '/about', '/services', '/projects', '/contact', '/request-a-quote', '/faq', '/blog',
  '/disclaimer', '/privacy-policy', '/terms-conditions', '/cookie-policy', '/sitemap',
]

// Projects published in /admin are listed as of the latest build.
async function projectRoutes(firebaseProject) {
  if (!firebaseProject) return PROJECTS.filter((p) => !p.example).map((p) => `/projects/${p.slug}`)
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseProject}/databases/(default)/documents/projects?pageSize=300&mask.fieldPaths=example`
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) })
    if (!res.ok) throw new Error(`Firestore responded ${res.status}`)
    const { documents = [] } = await res.json()
    return documents
      .filter((d) => !d.fields?.example?.booleanValue)
      .map((d) => `/projects/${d.name.split('/').pop()}`)
  } catch (error) {
    console.warn(`sitemap.xml: project pages left out (${error.message})`)
    return []
  }
}

// Google Analytics + Search Console tags, robots.txt and sitemap.xml.
function seo({ siteUrl, gaId, searchConsole, firebaseProject }) {
  return {
    name: 'site-seo',
    transformIndexHtml() {
      const tags = []
      if (searchConsole) {
        tags.push({ tag: 'meta', attrs: { name: 'google-site-verification', content: searchConsole }, injectTo: 'head' })
      }
      if (gaId) {
        tags.push(
          { tag: 'script', attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${gaId}` }, injectTo: 'head' },
          { tag: 'script', children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`, injectTo: 'head' },
        )
      }
      return tags
    },
    async generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (siteUrl) {
        robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
        const routes = [...STATIC_ROUTES, ...(await projectRoutes(firebaseProject))]
        const urls = routes.map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = (env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '')

  return {
    plugins: [
      react(),
      seo({
        siteUrl,
        gaId: env.VITE_GA_ID,
        searchConsole: env.VITE_GOOGLE_SITE_VERIFICATION,
        firebaseProject: env.VITE_FIREBASE_PROJECT_ID,
      }),
    ],
    server: {
      port: 5173,
      proxy: {
        '/api': { target: 'http://localhost:5000', changeOrigin: true },
      },
    },
  }
})
