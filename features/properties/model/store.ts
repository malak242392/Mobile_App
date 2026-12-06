import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Property } from './types';
import { PROPERTIES } from './data';
import { appStorage } from '@/shared/storage';

// MODEL: every property, saved on the phone with AsyncStorage, so posted and removed
// listings survive a restart (Lab 4 extra challenge: persist + AsyncStorage; Lab 6, Part 2)
type PropertiesState = {
  properties: Property[];
  addProperty: (p: Property) => void;
  removeProperty: (id: string) => void;
};

export const usePropertiesStore = create<PropertiesState>()(
  persist(
    (set) => ({
      // the starting data is used only the first time, before anything was saved
      properties: PROPERTIES,

      // always return a NEW array (Lab 4, Task 6.1)
      addProperty: (p) => set((s) => ({ properties: [...s.properties, p] })),

      removeProperty: (id) => set((s) => ({ properties: s.properties.filter((p) => p.id !== id) })),
    }),
    { name: 'properties', storage: appStorage },
  ),
);
