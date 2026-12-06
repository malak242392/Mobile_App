import { useEffect, useState } from 'react';
import { useAuthStore } from '../model/store';

// VIEWMODEL: who is signed in. AsyncStorage answers later (await), so wait until
// the saved session has been read before deciding which screen to show.
export function useSession() {
  const session = useAuthStore((s) => s.session);
  const setSession = useAuthStore((s) => s.setSession);
  const [ready, setReady] = useState(useAuthStore.persist.hasHydrated());

  useEffect(() => {
    // runs once: listen for "the saved data has been loaded" (Lab 2: useEffect with [])
    const unsubscribe = useAuthStore.persist.onFinishHydration(() => setReady(true));
    setReady(useAuthStore.persist.hasHydrated());
    return unsubscribe;
  }, []);

  return { ready, session, signOut: () => setSession(null) };
}
