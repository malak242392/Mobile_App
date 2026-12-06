import * as Crypto from 'expo-crypto';

// Passwords are never saved as plain text: only their SHA-256 hash (Lab 6, Part 4: "Common mistakes")
export function hashPassword(password: string): Promise<string> {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, password);
}
