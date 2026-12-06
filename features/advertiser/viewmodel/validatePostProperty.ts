import { ListingType } from '@/features/properties/model/types';

// The Post Property form's rules, as a plain function (no React),
// so they can be unit tested like parseScan in Lab 7.

export type FieldName = 'title' | 'location' | 'address' | 'mapsLink' | 'price' | 'rooms' | 'area' | 'description';
export type FormError = { field: FieldName; message: string };

export type FormValues = {
  type: ListingType;
  title: string;
  location: string;
  compound: string; // optional
  address: string;
  mapsLink: string;
  price: string; // kept as text while typing, converted when saving
  rooms: string;
  area: string;
  description: string;
};

export const MIN_DESCRIPTION = 20;
const MAPS_PREFIXES = ['https://maps.google', 'https://www.google.com/maps', 'https://maps.app.goo.gl', 'https://goo.gl/maps'];

// returns the first problem (in screen order), or null when the form is valid
export function validatePostProperty(values: FormValues): FormError | null {
  if (values.title.trim() === '') return { field: 'title', message: 'Please enter a title' };
  if (values.location.trim() === '') return { field: 'location', message: 'Please enter the location' };
  if (values.address.trim() === '') return { field: 'address', message: 'Please enter the detailed address' };

  const link = values.mapsLink.trim();
  if (link === '') return { field: 'mapsLink', message: 'Please paste the Google Maps link' };
  if (!MAPS_PREFIXES.some((prefix) => link.startsWith(prefix))) {
    return { field: 'mapsLink', message: 'Please enter a valid Google Maps link' };
  }

  const price = Number(values.price);
  if (values.price.trim() === '' || isNaN(price) || price <= 0) {
    return { field: 'price', message: 'Please enter a valid price' };
  }

  const rooms = Number(values.rooms);
  if (values.rooms.trim() === '' || !Number.isInteger(rooms) || rooms < 1 || rooms > 20) {
    return { field: 'rooms', message: 'Rooms must be a whole number from 1 to 20' };
  }

  const area = Number(values.area);
  if (values.area.trim() === '' || isNaN(area) || area <= 0) {
    return { field: 'area', message: 'Please enter a valid area in m²' };
  }

  if (values.description.trim().length < MIN_DESCRIPTION) {
    return { field: 'description', message: `Description must be at least ${MIN_DESCRIPTION} characters` };
  }
  return null;
}
