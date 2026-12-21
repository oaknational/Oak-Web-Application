"use client";
import { useEffect } from "react";

import { LastVisitedItem, writeLastVisited } from "./lastVisitedStorage";
import {
  clearSessionCandidateIfReturnedTo,
  touchSession,
} from "./lastVisitedSession";
import { useLastVisitedUserId } from "./useLastVisitedUserId";

/**
 * Renders nothing. Drop onto a unit or lesson page to record it as the
 * teacher's most recently viewed page (signed-in users only).
 */
export function RecordLastVisited({
  item,
}: Readonly<{ item: LastVisitedItem }>) {
  const userId = useLastVisitedUserId();
  // Serialise so a new object with the same contents doesn't re-trigger
  const serialisedItem = JSON.stringify(item);

  useEffect(() => {
    if (!userId) return;
    const item = JSON.parse(serialisedItem) as LastVisitedItem;
    // Order matters: touch first so a new session snapshots the PREVIOUS
    // page as its candidate, before this page overwrites the record.
    touchSession();
    clearSessionCandidateIfReturnedTo(item);
    writeLastVisited(userId, item);
  }, [userId, serialisedItem]);

  return null;
}
