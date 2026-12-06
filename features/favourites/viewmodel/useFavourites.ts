import { useMemo } from 'react';
import { useFavouritesStore } from '../model/store';
import { usePropertiesStore } from '@/features/properties/model/store';
import { tapFeedback } from '@/shared/feedback';

// VIEWMODEL: favourites for Home, Rent, Buy and the Favourites tab
export function useFavourites() {
  const ids = useFavouritesStore((s) => s.ids);
  const toggleInStore = useFavouritesStore((s) => s.toggle);
  const properties = usePropertiesStore((s) => s.properties);

  // a small tap you can feel when a heart changes (device feature, Lab 7 Part 3B)
  function toggle(id: string) {
    tapFeedback();
    toggleInStore(id);
  }

  // only properties that still exist (a deleted listing disappears from favourites too)
  const list = useMemo(() => properties.filter((p) => ids.includes(p.id)), [properties, ids]);

  return { ids, isFavourite: (id: string) => ids.includes(id), toggle, list };
}
