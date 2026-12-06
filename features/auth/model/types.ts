import { Advertiser, User } from '@/features/profiles/model/types';

// MODEL: accounts and the signed-in session
export type Role = 'user' | 'advertiser';

export type Account = {
  id: string; // the same id as the profile (u1, a1, ...)
  role: Role;
  email: string;
  passwordHash: string; // SHA-256 of the password, never the password itself (Lab 6, Part 4)
  profile: User | Advertiser;
};

export type Session = { accountId: string; role: Role };
