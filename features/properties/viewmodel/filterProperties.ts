import { Property } from '../model/types';

export type PropertyFilters = {
  query: string; // search text, '' = everything
  listingType: string; // 'all' | 'rent' | 'buy'
  rooms: string; // 'any' | '1' | '2' | '3' (3 means 3 or more)
};

// A plain function (no React), so it can be unit tested like parseScan in Lab 7
export function filterProperties(properties: Property[], filters: PropertyFilters): Property[] {
  const q = filters.query.trim().toLowerCase();

  return properties.filter(
    (p) =>
      (filters.listingType === 'all' || p.type === filters.listingType) &&
      (filters.rooms === 'any' || (filters.rooms === '3' ? p.rooms >= 3 : p.rooms === Number(filters.rooms))) &&
      (p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.compound.toLowerCase().includes(q)),
  );
}
