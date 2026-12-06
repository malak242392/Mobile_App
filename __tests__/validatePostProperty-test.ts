import { FormValues, validatePostProperty } from '../features/advertiser/viewmodel/validatePostProperty';

// Unit test 2 (Meret): the Post Property form rules
const VALID: FormValues = {
  type: 'rent',
  title: '2-bedroom apartment',
  location: 'New Cairo',
  compound: '',
  address: 'Building 12, Street 5',
  mapsLink: 'https://maps.app.goo.gl/abc123',
  price: '15000',
  rooms: '2',
  area: '120',
  description: 'Bright apartment with a garden view.',
};

describe('validatePostProperty', () => {
  test('a complete form has no error', () => {
    expect(validatePostProperty(VALID)).toBeNull();
  });

  test('an empty title is the first error', () => {
    expect(validatePostProperty({ ...VALID, title: '   ' })).toEqual({ field: 'title', message: 'Please enter a title' });
  });

  test('a link that is not Google Maps is refused', () => {
    expect(validatePostProperty({ ...VALID, mapsLink: 'https://example.com' })).toMatchObject({ field: 'mapsLink' });
  });

  test('the price must be a number above 0', () => {
    expect(validatePostProperty({ ...VALID, price: 'abc' })).toMatchObject({ field: 'price' });
    expect(validatePostProperty({ ...VALID, price: '0' })).toMatchObject({ field: 'price' });
  });

  test('rooms must be a whole number from 1 to 20', () => {
    expect(validatePostProperty({ ...VALID, rooms: '2.5' })).toMatchObject({ field: 'rooms' });
    expect(validatePostProperty({ ...VALID, rooms: '21' })).toMatchObject({ field: 'rooms' });
  });

  test('a short description is refused', () => {
    expect(validatePostProperty({ ...VALID, description: 'Too short' })).toMatchObject({ field: 'description' });
  });
});
