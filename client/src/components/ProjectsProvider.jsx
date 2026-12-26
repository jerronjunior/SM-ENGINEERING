import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { firebaseEnabled } from '../firebase/config'
import { PROJECTS } from '../data/projects'

const ProjectsContext = createContext(null)

export const useProjects = () => useContext(ProjectsContext)

export default function ProjectsProvider({ children }) {
  const [state, setState] = useState(
    firebaseEnabled ? { projects: [], status: 'loading' } : { projects: PROJECTS, status: 'ready' },
  )

  const reload = useCallback(async () => {
    if (!firebaseEnabled) return
    try {
      const { fetchProjects } = await import('../firebase/projects')
      setState({ projects: await fetchProjects(), status: 'ready' })
    } catch (error) {
      console.error('Could not load projects', error)
      setState((s) => ({ ...s, status: 'error' }))
    }
  }, [])

  useEffect(() => { reload() }, [reload])

  const value = useMemo(() => ({ ...state, reload }), [state, reload])
  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}
