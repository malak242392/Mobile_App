import { useMemo } from 'react';
import { ADVERTISERS, REVIEWS, USERS } from '../model/data';
import { averageRating } from './averageRating';
import { usePropertiesStore } from '@/features/properties/model/store';
import { useAuthStore } from '@/features/auth/model/store';
import { Advertiser, User } from '../model/types';

export function usePublicProfile(id: string) {
  const properties = usePropertiesStore((s) => s.properties);
  const accounts = useAuthStore((s) => s.accounts);

  // the saved account (it has the latest edits and new sign-ups), or the starting data
  const account = accounts.find((a) => a.id === id);
  const user = useMemo(
    () => (account?.role === 'user' ? (account.profile as User) : USERS.find((item) => item.id === id)),
    [account, id],
  );
  const advertiser = useMemo(
    () => (account?.role === 'advertiser' ? (account.profile as Advertiser) : ADVERTISERS.find((item) => item.id === id)),
    [account, id],
  );

  const reviews = useMemo(() => REVIEWS.filter((r) => r.targetId === id), [id]);

  const average = useMemo(() => averageRating(reviews), [reviews]);

  const listings = useMemo(() => properties.filter((p) => p.advertiserId === id), [properties, id]);

  return { user, advertiser, reviews, average, listings };
}
