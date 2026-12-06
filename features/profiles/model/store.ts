import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Advertiser, User } from './types';
import { ADVERTISERS, USERS } from './data';
import { appStorage } from '@/shared/storage';
import { useAuthStore } from '@/features/auth/model/store';

// MODEL: the signed-in user and advertiser profiles, saved with AsyncStorage
// (Lab 4 extra challenge: persist + AsyncStorage; Lab 6, Part 2)
type ProfilesState = {
  currentUser: User;
  currentAdvertiser: Advertiser;
  setCurrentUser: (user: User) => void;
  setCurrentAdvertiser: (advertiser: Advertiser) => void;
  updateUser: (fields: Partial<User>) => void;
  updateAdvertiser: (fields: Partial<Advertiser>) => void;
};

export const useProfilesStore = create<ProfilesState>()(
  persist(
    (set, get) => ({
      currentUser: USERS[0],
      currentAdvertiser: ADVERTISERS[0],

      // called by Login / Sign up
      setCurrentUser: (user) => set({ currentUser: user }),
      setCurrentAdvertiser: (advertiser) => set({ currentAdvertiser: advertiser }),

      // return a NEW object, and update the account too, so the next login shows the edit
      updateUser: (fields) => {
        set((s) => ({ currentUser: { ...s.currentUser, ...fields } }));
        useAuthStore.getState().updateProfile(get().currentUser.id, fields);
      },

      updateAdvertiser: (fields) => {
        set((s) => ({ currentAdvertiser: { ...s.currentAdvertiser, ...fields } }));
        useAuthStore.getState().updateProfile(get().currentAdvertiser.id, fields);
      },
    }),
    { name: 'profiles', storage: appStorage },
  ),
);
