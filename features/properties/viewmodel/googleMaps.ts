import { Property } from '../model/types';

// Google Maps for a property. Plain functions (no React), so they are easy to test.
// Google Maps URLs:        https://developers.google.com/maps/documentation/urls/get-started
// Maps JavaScript API:     https://developers.google.com/maps/documentation/javascript
// Maps Demo Key (free):    https://developers.google.com/maps/demo-key

// What Google Maps should search for: the compound (if any), the area, and the country
export function placeQuery(property: Property): string {
  const parts = [property.compound, property.location, 'Egypt'].filter((part) => part.trim() !== '');
  return parts.join(', ');
}

// Opens Google Maps (the app if installed, otherwise the website) on this place
export function searchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// Opens Google Maps with directions to this place
export function directionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

// The messages the map page sends back to the app, and what the user sees
export type MapMessage = 'auth' | 'notfound' | 'error';

export function mapMessageText(message: string): string | null {
  if (message === 'auth') return 'Google Maps refused the API key. Check EXPO_PUBLIC_GOOGLE_MAPS_KEY in .env.';
  if (message === 'notfound') return 'Google could not find this place. Try "Open in Google Maps".';
  if (message === 'error') return 'The map could not be loaded. Check your internet connection.';
  return null;
}

// Text put inside the page's <script> safely (a compound name could contain quotes or "</script>")
function jsString(text: string): string {
  return JSON.stringify(text).replace(/</g, '\\u003c');
}

// The web page shown in the WebView.
// With a key: the Maps JavaScript API. Places (Place.searchByText) finds the property, and a marker is put on it.
// Without a key: the classic embed link, so the app still shows a map.
export function mapHtml(query: string, title: string, apiKey?: string): string {
  const head = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">
<style>html,body,#map{margin:0;height:100%;}iframe{border:0;width:100%;height:100%;}</style></head>`;

  if (!apiKey) {
    const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
    return `${head}<body><iframe src="${src}" allowfullscreen></iframe></body></html>`;
  }

  return `${head}<body><div id="map"></div>
<script>
  // send a message to the app (the WebView's onMessage)
  function send(message) {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(message);
  }

  // Google calls this when the key is wrong or not allowed
  window.gm_authFailure = function () { send('auth'); };

  async function initMap() {
    try {
      const { Map } = await google.maps.importLibrary('maps');
      const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');
      const { Place } = await google.maps.importLibrary('places');

      const map = new Map(document.getElementById('map'), {
        center: { lat: 30.0444, lng: 31.2357 }, // Cairo, until the place is found
        zoom: 11,
        mapId: 'DEMO_MAP_ID', // Google's test map id (markers need a map id)
        disableDefaultUI: true,
        zoomControl: true,
      });

      const { places } = await Place.searchByText({
        textQuery: ${jsString(query)},
        fields: ['location'],
        maxResultCount: 1,
      });
      if (places.length === 0) {
        send('notfound');
        return;
      }

      map.setCenter(places[0].location);
      map.setZoom(15);
      new AdvancedMarkerElement({ map, position: places[0].location, title: ${jsString(title)} });
    } catch (e) {
      send('error');
    }
  }
</script>
<script async onerror="send('error')"
  src="https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&loading=async&callback=initMap&v=weekly"></script>
</body></html>`;
}
