import { useAuthStore } from '../model/store';
import { Account } from '../model/types';
import { useProfilesStore } from '@/features/profiles/model/store';
import { Advertiser, User } from '@/features/profiles/model/types';

// Starts the session and shows this account's profile in the app (used by Login and Sign up)
export function signIn(account: Account) {
  useAuthStore.getState().setSession({ accountId: account.id, role: account.role });
  if (account.role === 'user') {
    useProfilesStore.getState().setCurrentUser(account.profile as User);
  } else {
    useProfilesStore.getState().setCurrentAdvertiser(account.profile as Advertiser);
  }
}

// Where each role goes after signing in. replace(), so Back can't return to Login (Lab 3, Ex 09)
export function homeFor(role: Account['role']) {
  return role === 'user' ? '/user' : '/advertiser';
}
