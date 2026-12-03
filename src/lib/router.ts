import { useEffect, useState } from 'react'

/** Tiny hash router: '#/' is the agency site, '#/work/<slug>' is a niche demo. */
const read = () => window.location.hash.replace(/^#\/?/, '')

export function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => setRoute(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export const go = (path: string) => {
  window.location.hash = '/' + path.replace(/^\//, '')
}
