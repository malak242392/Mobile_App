import { useMemo, useState } from 'react';
import { usePropertiesStore } from '../model/store';
import { ListingType } from '../model/types';
import { filterProperties } from './filterProperties';
import { useFavourites } from '@/features/favourites/viewmodel/useFavourites';

// VIEWMODEL for Home, Rent and Buy
export function usePropertyList(type?: ListingType) {
  const properties = usePropertiesStore((s) => s.properties);
  const { ids: favouriteIds, toggle: toggleFavourite } = useFavourites();

  const [query, setQuery] = useState('');
  const [listingType, setListingType] = useState<string>(type ?? 'all');
  const [rooms, setRooms] = useState('any');

  // the filtering itself lives in filterProperties.ts (unit tested)
  const list = useMemo(
    () => filterProperties(properties, { query, listingType, rooms }),
    [properties, listingType, rooms, query],
  );

  return { list, query, setQuery, listingType, setListingType, rooms, setRooms, favouriteIds, toggleFavourite };
}
