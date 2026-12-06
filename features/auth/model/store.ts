import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Account, Session } from './types';
import { ADVERTISERS, USERS } from '@/features/profiles/model/data';
import { Advertiser, User } from '@/features/profiles/model/types';
import { appStorage } from '@/shared/storage';

// SHA-256 of "password123": the password of every demo account
const DEMO_PASSWORD_HASH = 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f';

const DEMO_ACCOUNTS: Account[] = [
  ...USERS.map((u): Account => ({ id: u.id, role: 'user', email: u.email, passwordHash: DEMO_PASSWORD_HASH, profile: u })),
  ...ADVERTISERS.map((a): Account => ({ id: a.id, role: 'advertiser', email: a.email, passwordHash: DEMO_PASSWORD_HASH, profile: a })),
];

// MODEL: accounts and the session, saved with AsyncStorage so the user stays signed in
type AuthState = {
  accounts: Account[];
  session: Session | null;
  addAccount: (account: Account) => void;
  setSession: (session: Session | null) => void;
  updateProfile: (accountId: string, fields: Partial<User> | Partial<Advertiser>) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accounts: DEMO_ACCOUNTS,
      session: null,

      addAccount: (account) => set((s) => ({ accounts: [...s.accounts, account] })),

      setSession: (session) => set({ session }),

      // keep the account's copy of the profile the same as the edited profile
      updateProfile: (accountId, fields) =>
        set((s) => ({
          accounts: s.accounts.map((a) =>
            a.id === accountId ? { ...a, email: fields.email ?? a.email, profile: { ...a.profile, ...fields } } : a,
          ),
        })),
    }),
    { name: 'auth', storage: appStorage },
  ),
);
