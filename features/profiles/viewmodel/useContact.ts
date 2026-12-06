import { useState } from 'react';
import { Linking } from 'react-native';

// VIEWMODEL: contact a person from their profile (device feature: inter-app communication).
// Linking.openURL opens the phone app or the mail app, like "Open link" in Lab 7's ResultCard.
export function useContact(phone: string, email: string) {
  const [error, setError] = useState<string | null>(null);

  // another app may be missing (no SIM, no mail app): try / catch (Lab 5, Part 7)
  async function open(url: string, failMessage: string) {
    setError(null);
    try {
      await Linking.openURL(url);
    } catch {
      setError(failMessage);
    }
  }

  return {
    error,
    call: () => open(`tel:${phone}`, 'This phone cannot make calls.'),
    sendEmail: () => open(`mailto:${email}`, 'No mail app is set up on this phone.'),
  };
}
