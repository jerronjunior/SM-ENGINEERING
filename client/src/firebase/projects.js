// Reads for the public site. Loaded on demand; admin writes live in ./admin.js.
import { collection, connectFirestoreEmulator, getDocs, getFirestore, orderBy, query } from 'firebase/firestore/lite'
import { app } from './app'
import { useEmulators } from './config'

export const db = getFirestore(app)
if (useEmulators) connectFirestoreEmulator(db, '127.0.0.1', 8080)

export async function fetchProjects() {
  const snapshot = await getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')))
  return snapshot.docs.map((d) => ({ ...d.data(), slug: d.id }))
}
