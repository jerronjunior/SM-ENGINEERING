import {
  connectAuthEmulator, getAuth, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut,
} from 'firebase/auth'
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc, Timestamp, writeBatch } from 'firebase/firestore/lite'
import { connectStorageEmulator, deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage'
import { app } from './app'
import { useEmulators } from './config'
import { db } from './projects'

const auth = getAuth(app)
const storage = getStorage(app)
if (useEmulators) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectStorageEmulator(storage, '127.0.0.1', 9199)
}

export const watchUser = (callback) => onAuthStateChanged(auth, callback)
export const signIn = (email, password) => signInWithEmailAndPassword(auth, email, password)
export const resetPassword = (email) => sendPasswordResetEmail(auth, email)
export const logOut = () => signOut(auth)
export const isAdmin = async (uid) => (await getDoc(doc(db, 'admins', uid))).exists()

const MAX_SIDE = 1920

// Shrinks photos in the browser so the public pages stay fast.
async function optimise(file) {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error(`"${file.name}" could not be read. Please use a JPG, PNG or WebP image.`)
  })
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff' // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85))
  if (!blob) throw new Error(`"${file.name}" could not be processed.`)
  return blob
}

async function uploadImage(slug, file) {
  const target = ref(storage, `projects/${slug}/${crypto.randomUUID()}.jpg`)
  await uploadBytes(target, await optimise(file), {
    contentType: 'image/jpeg',
    cacheControl: 'public, max-age=31536000, immutable',
  })
  return getDownloadURL(target)
}

// Starter images ("/projects/...") belong to the site itself, so only uploads are deleted.
// A leftover file is harmless, so failures here do not fail the save.
const deleteImages = (urls) =>
  Promise.allSettled(urls.filter((u) => /^https?:/.test(u)).map((u) => deleteObject(ref(storage, u))))

async function newSlug(title) {
  const base = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'project'
  let slug = base
  for (let n = 2; (await getDoc(doc(db, 'projects', slug))).exists(); n += 1) slug = `${base}-${n}`
  return slug
}

/**
 * images is the final order, mixing existing URLs with new File objects.
 * original is the project being edited, or null for a new one.
 */
export async function saveProject(original, { images, ...fields }) {
  const slug = original?.slug ?? (await newSlug(fields.title))
  const uploaded = []
  try {
    const urls = []
    for (const image of images) {
      if (typeof image === 'string') {
        urls.push(image)
      } else {
        const url = await uploadImage(slug, image)
        uploaded.push(url)
        urls.push(url)
      }
    }
    await setDoc(doc(db, 'projects', slug), {
      ...fields,
      images: urls,
      createdAt: original?.createdAt ?? serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    await deleteImages((original?.images ?? []).filter((u) => !urls.includes(u)))
  } catch (error) {
    await deleteImages(uploaded)
    throw error
  }
}

export async function deleteProject(project) {
  await deleteDoc(doc(db, 'projects', project.slug))
  await deleteImages(project.images)
}

export async function importProjects(projects) {
  const batch = writeBatch(db)
  const now = Date.now()
  projects.forEach(({ slug, title, description, category, images, details, example }, i) => {
    batch.set(doc(db, 'projects', slug), {
      title, description, category, images,
      details: details ?? {},
      example: Boolean(example),
      createdAt: Timestamp.fromMillis(now - i * 1000), // keeps the list order
      updatedAt: serverTimestamp(),
    })
  })
  await batch.commit()
}
