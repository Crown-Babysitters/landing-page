import { useEffect, useState } from 'react'

export const APPLY_HASH = '#postular'

export type View = 'home' | 'apply'

const viewFromHash = (): View => (window.location.hash === APPLY_HASH ? 'apply' : 'home')

/** Vista actual según el hash: `#postular` abre el formulario; cualquier otro hash es la landing. */
export function useHashView() {
  const [view, setView] = useState<View>(viewFromHash)

  useEffect(() => {
    const onHash = () => setView(viewFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return view
}
