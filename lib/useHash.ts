import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** Current URL hash, including the "#". Empty on the server. */
export function useHash() {
  return useSyncExternalStore(subscribe, () => window.location.hash, () => '')
}
