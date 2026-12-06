import { filterProperties } from '../features/properties/viewmodel/filterProperties';
import { PROPERTIES } from '../features/properties/model/data';

// Unit test 1 (Malak): search and filters on the property list
const ALL = { query: '', listingType: 'all', rooms: 'any' };

describe('filterProperties', () => {
  test('no filters gives every property', () => {
    expect(filterProperties(PROPERTIES, ALL)).toHaveLength(PROPERTIES.length);
  });

  test('the listing type keeps only rent or only sale', () => {
    const rent = filterProperties(PROPERTIES, { ...ALL, listingType: 'rent' });
    expect(rent.length).toBeGreaterThan(0);
    expect(rent.every((p) => p.type === 'rent')).toBe(true);
  });

  test('3+ rooms keeps 3 rooms or more', () => {
    const big = filterProperties(PROPERTIES, { ...ALL, rooms: '3' });
    expect(big.length).toBeGreaterThan(0);
    expect(big.every((p) => p.rooms >= 3)).toBe(true);
  });

  test('search ignores upper / lower case and spaces, and matches the area', () => {
    const result = filterProperties(PROPERTIES, { ...ALL, query: '  NEW CAIRO ' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.location === 'New Cairo')).toBe(true);
  });

  test('search that matches nothing gives an empty list', () => {
    expect(filterProperties(PROPERTIES, { ...ALL, query: 'zzz-no-such-place' })).toEqual([]);
  });
});
