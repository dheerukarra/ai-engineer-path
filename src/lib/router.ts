import { useSyncExternalStore } from 'react';

// Tiny hash router: #/ , #/day/d1 , #/roadmap , #/jobs , #/account
const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
const snapshot = () => window.location.hash || '#/';

export function useRoute(): string[] {
  const hash = useSyncExternalStore(subscribe, snapshot);
  return hash.replace(/^#\/?/, '').split('/').filter(Boolean);
}

export function go(path: string) {
  window.location.hash = '#/' + path.replace(/^\//, '');
}
