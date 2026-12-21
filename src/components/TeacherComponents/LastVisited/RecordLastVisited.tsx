"use client";
import { useEffect } from "react";

import { LastVisitedItem, writeLastVisited } from "./lastVisitedStorage";
import { useLastVisitedUserId } from "./useLastVisitedUserId";

/**
 * Renders nothing. Drop onto a unit or lesson page to record it as the
 * teacher's most recently viewed page (signed-in + consented users only).
 */
export function RecordLastVisited({
  item,
}: Readonly<{ item: LastVisitedItem }>) {
  const userId = useLastVisitedUserId();
  // Serialise so a new object with the same contents doesn't re-trigger
  const serialisedItem = JSON.stringify(item);

  useEffect(() => {
    if (!userId) return;
    writeLastVisited(userId, JSON.parse(serialisedItem) as LastVisitedItem);
  }, [userId, serialisedItem]);

  return null;
}
