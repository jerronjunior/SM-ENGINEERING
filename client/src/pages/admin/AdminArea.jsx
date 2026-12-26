import { useEffect, useState } from 'react'
import { isAdmin, logOut, watchUser } from '../../firebase/admin'
import Login from './Login'
import Dashboard from './Dashboard'
import Message from './Message'

export default function AdminArea() {
  const [user, setUser] = useState(undefined)
  const [access, setAccess] = useState('checking')

  useEffect(() => watchUser(setUser), [])

  useEffect(() => {
    if (!user) return undefined
    let current = true
    setAccess('checking')
    isAdmin(user.uid)
      .then((ok) => current && setAccess(ok ? 'granted' : 'denied'))
      .catch(() => current && setAccess('error'))
    return () => { current = false }
  }, [user])

  if (user === undefined) return <Message><p>Loading…</p></Message>
  if (user === null) return <Login />
  if (access === 'checking') return <Message><p>Checking your access…</p></Message>
  if (access === 'granted') return <Dashboard user={user} />
  return (
    <Message>
      {access === 'denied' ? (
        <>
          <p className="text-white font-semibold">This account is not an administrator.</p>
          <p>To give it access, add a document to the <strong>admins</strong> collection in Firestore with this ID:</p>
          <p className="font-mono text-sm text-white break-all">{user.uid}</p>
        </>
      ) : (
        <p>We could not check your access. Check your connection and reload the page.</p>
      )}
      <button type="button" onClick={logOut} className="btn-secondary">Sign out</button>
    </Message>
  )
}
