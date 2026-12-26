const env = import.meta.env

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  appId: env.VITE_FIREBASE_APP_ID,
}

// Without these settings the site shows the starter projects in data/projects.js.
export const firebaseEnabled = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

// Local testing only: `firebase emulators:start --project demo-sm`
export const useEmulators = env.VITE_FIREBASE_EMULATORS === 'true'
