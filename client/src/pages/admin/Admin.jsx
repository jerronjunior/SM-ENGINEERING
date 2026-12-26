import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { firebaseEnabled } from '../../firebase/config'
import Message from './Message'

// Loaded only when configured: Firebase Auth fails to start without its settings.
const AdminArea = lazy(() => import('./AdminArea'))

export default function Admin() {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Admin | SM Design Engineering</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <header className="bg-brand-blue border-b border-brand-green/20">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <h1 className="flex items-center gap-3 font-bold text-white">
            <img src="/logo-mark.webp" alt="" width="474" height="264" className="h-10 w-auto rounded-lg bg-white p-0.5" />
            Admin
          </h1>
          <Link to="/" className="text-brand-green-accent hover:underline">View website</Link>
        </div>
      </header>
      <main className="container mx-auto px-4 py-10">
        {firebaseEnabled ? (
          <Suspense fallback={<Message><p>Loading…</p></Message>}><AdminArea /></Suspense>
        ) : (
          <Message>
            <p className="text-white font-semibold">The admin area is not set up yet.</p>
            <p>Add the Firebase settings listed in <code>client/.env.example</code>, then rebuild the site. The README explains each step.</p>
          </Message>
        )}
      </main>
    </div>
  )
}
