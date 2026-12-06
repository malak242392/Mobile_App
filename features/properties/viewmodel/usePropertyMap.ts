import { useMemo, useState } from 'react';
import { Linking } from 'react-native';
import { usePropertiesStore } from '../model/store';
import { directionsUrl, mapHtml, mapMessageText, placeQuery, searchUrl } from './googleMaps';

// The Maps Demo Key, from .env (Lab 3, Part 5). An EXPO_PUBLIC_ value is built into the app,
// which is fine for a Maps key (Google's map keys are public by design), but .env is still never committed.
const GOOGLE_MAPS_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_KEY;

// VIEWMODEL for the Map tab (Google Maps)
export function usePropertyMap() {
  const properties = usePropertiesStore((s) => s.properties);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // the chosen property, or the first one
  const selected = properties.find((p) => p.id === selectedId) ?? properties[0];
  const query = selected ? placeQuery(selected) : 'Cairo, Egypt';
  const title = selected ? selected.title : 'Cairo';
  const html = useMemo(() => mapHtml(query, title, GOOGLE_MAPS_KEY), [query, title]);

  function select(id: string) {
    setError(null);
    setSelectedId(id);
  }

  // Opening another app can fail (no browser, a broken link), so: try / catch (Lab 5, Part 7)
  async function open(url: string) {
    setError(null);
    try {
      await Linking.openURL(url);
    } catch {
      setError('Google Maps could not be opened on this phone.');
    }
  }

  return {
    properties,
    selected,
    html,
    error,
    select,
    showMapError: () => setError(mapMessageText('error')),
    onMapMessage: (message: string) => setError(mapMessageText(message)),
    openInGoogleMaps: () => open(searchUrl(query)),
    openDirections: () => open(directionsUrl(query)),
  };
}
