import { useState } from 'react'
import { resetPassword, signIn } from '../../firebase/admin'

const inputClass = 'w-full px-4 py-3 rounded-xl bg-brand-blue-dark border border-brand-green/30 text-white focus:outline-none focus:ring-2 focus:ring-brand-green-accent'

const errorText = ({ code }) => {
  if (code === 'auth/too-many-requests') return 'Too many attempts. Please wait a few minutes and try again.'
  if (code === 'auth/network-request-failed') return 'No connection. Check your internet and try again.'
  if (code === 'auth/invalid-email') return 'Enter a valid email address.'
  if (['auth/invalid-credential', 'auth/user-not-found', 'auth/wrong-password', 'auth/user-disabled'].includes(code)) return 'The email or password is incorrect.'
  return `Something went wrong (${code || 'unknown error'}). Please try again.`
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(null)

  const run = async (action, success) => {
    setBusy(true)
    setMessage(null)
    try {
      await action()
      if (success) setMessage({ text: success })
    } catch (error) {
      setMessage({ error: true, text: errorText(error) })
    } finally {
      setBusy(false)
    }
  }

  const forgot = () => {
    if (!email.trim()) {
      setMessage({ error: true, text: 'Enter your email address first.' })
      return
    }
    run(() => resetPassword(email.trim()), 'If this email has an account, a reset link is on its way.')
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); run(() => signIn(email.trim(), password)) }} className="max-w-md mx-auto p-8 section-card space-y-5">
      <h2 className="text-2xl font-bold text-white">Sign in</h2>
      <div>
        <label htmlFor="admin-email" className="block text-sm text-gray-300 mb-1">Email</label>
        <input id="admin-email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="admin-password" className="block text-sm text-gray-300 mb-1">Password</label>
        <input id="admin-password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
      </div>
      <p role="status" className={`text-sm empty:hidden ${message?.error ? 'text-red-400' : 'text-green-400'}`}>{message?.text}</p>
      <button type="submit" disabled={busy} className="w-full btn-primary disabled:opacity-50">{busy ? 'Please wait…' : 'Sign in'}</button>
      <button type="button" onClick={forgot} disabled={busy} className="text-sm text-brand-green-accent hover:underline">Forgot your password?</button>
    </form>
  )
}
