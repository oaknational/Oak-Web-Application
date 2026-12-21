"use client";
import { useUser } from "@clerk/nextjs";

/**
 * Returns the signed-in user's id when we can read/write their last-visited
 * record, otherwise null. The feature is for signed-in teachers only.
 */
export function useLastVisitedUserId(): string | null {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded || !isSignedIn || !user) {
    return null;
  }
  return user.id;
}
