import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { appStorage } from '@/shared/storage';

// MODEL: favourite property ids, saved on the phone with AsyncStorage
// (Lab 4 extra challenge: zustand/middleware's persist + AsyncStorage; Lab 6, Part 2)
type FavouritesState = {
  ids: string[];
  toggle: (id: string) => void;
};

export const useFavouritesStore = create<FavouritesState>()(
  persist(
    (set) => ({
      ids: [],

      // always a NEW array (Lab 4, Task 6.1)
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((item) => item !== id) : [...s.ids, id],
        })),
    }),
    { name: 'favourites', storage: appStorage },
  ),
);
