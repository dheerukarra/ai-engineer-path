import { useSyncExternalStore } from 'react';
import { firebaseConfig, isCloudConfigured } from '../firebaseConfig';
import { applyRemote, getProgress, onLocalChange, stable, type Progress } from './progress';

export type CloudStatus = 'unconfigured' | 'loading' | 'signed-out' | 'syncing' | 'synced' | 'error';
export type CloudState = { status: CloudStatus; email: string; message: string };

let cloud: CloudState = {
  status: isCloudConfigured() ? 'loading' : 'unconfigured',
  email: '',
  message: '',
};
const listeners = new Set<() => void>();

function setCloud(patch: Partial<CloudState>) {
  cloud = { ...cloud, ...patch };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
export const useCloud = () => useSyncExternalStore(subscribe, () => cloud);

type FirebaseApi = {
  auth: typeof import('firebase/auth');
  store: typeof import('firebase/firestore');
  authInstance: import('firebase/auth').Auth;
  db: import('firebase/firestore').Firestore;
};

let api: FirebaseApi | null = null;
let stopDoc: (() => void) | null = null;
let stopLocal: (() => void) | null = null;
let pushTimer: ReturnType<typeof setTimeout> | undefined;

function friendly(e: unknown): string {
  const text = e instanceof Error ? e.message : String(e);
  if (text.includes('unauthorized-domain'))
    return 'This website address is not allowed yet. In Firebase, open Authentication, Settings, Authorized domains and add it.';
  if (text.includes('popup-closed') || text.includes('cancelled-popup')) return 'Sign-in window was closed.';
  if (text.includes('permission-denied') || text.includes('Missing or insufficient permissions'))
    return 'Firestore rules block this. Publish the rules from firestore.rules in the Firebase console.';
  return text;
}

function stopSync() {
  stopDoc?.();
  stopLocal?.();
  stopDoc = null;
  stopLocal = null;
  clearTimeout(pushTimer);
}

function schedulePush(uid: string, delay: number) {
  clearTimeout(pushTimer);
  setCloud({ status: 'syncing', message: '' });
  pushTimer = setTimeout(async () => {
    if (!api) return;
    try {
      const ref = api.store.doc(api.db, 'users', uid);
      await api.store.setDoc(ref, { data: JSON.stringify(getProgress()), updatedAt: Date.now() });
      setCloud({ status: 'synced', message: '' });
    } catch (e) {
      setCloud({ status: 'error', message: friendly(e) });
    }
  }, delay);
}

function startSync(uid: string, email: string) {
  if (!api) return;
  stopSync();
  setCloud({ status: 'syncing', email, message: '' });
  const ref = api.store.doc(api.db, 'users', uid);
  stopDoc = api.store.onSnapshot(
    ref,
    (snap) => {
      if (snap.metadata.hasPendingWrites) return;
      let remote: Progress | null = null;
      if (snap.exists()) {
        try {
          remote = JSON.parse(String(snap.data().data)) as Progress;
        } catch {
          remote = null;
        }
      }
      if (!remote) {
        schedulePush(uid, 300); // first sign-in: upload what this browser has
        return;
      }
      const merged = applyRemote(remote);
      if (stable(merged) !== stable(remote)) schedulePush(uid, 300);
      else setCloud({ status: 'synced', message: '' });
    },
    (err) => setCloud({ status: 'error', message: friendly(err) })
  );
  stopLocal = onLocalChange(() => schedulePush(uid, 1500));
}

/** Call once at startup. Does nothing until firebaseConfig.ts has real values. */
export async function initCloud() {
  if (!isCloudConfigured() || api) return;
  try {
    const [appMod, auth, store] = await Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
    ]);
    const app = appMod.initializeApp(firebaseConfig);
    api = { auth, store, authInstance: auth.getAuth(app), db: store.getFirestore(app) };
    auth.onAuthStateChanged(api.authInstance, (user) => {
      if (user) startSync(user.uid, user.email ?? '');
      else {
        stopSync();
        setCloud({ status: 'signed-out', email: '', message: '' });
      }
    });
  } catch (e) {
    setCloud({ status: 'error', message: friendly(e) });
  }
}

export async function signIn() {
  if (!api) return;
  try {
    await api.auth.signInWithPopup(api.authInstance, new api.auth.GoogleAuthProvider());
  } catch (e) {
    setCloud({ status: 'error', message: friendly(e) });
  }
}

export async function signOutUser() {
  if (!api) return;
  await api.auth.signOut(api.authInstance);
}
