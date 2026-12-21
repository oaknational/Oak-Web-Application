import { z } from "zod";

/**
 * SPIKE: "You were last on this unit/lesson" via local storage.
 *
 * Stores the most recent unit or lesson page a signed-in teacher viewed in
 * this browser, so we can surface a "jump back in" prompt elsewhere.
 *
 * - Only written for signed-in users (see useLastVisitedUserId).
 * - The record is tagged with the Clerk user id so a different teacher signing
 *   in on a shared school computer never sees someone else's history.
 * - Records expire after LAST_VISITED_TTL_MS.
 */

export const LAST_VISITED_STORAGE_KEY = "oak-last-visited";
export const LAST_VISITED_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

const lastVisitedItemSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unit"),
    programmeSlug: z.string(),
    unitSlug: z.string(),
    unitTitle: z.string(),
    subjectTitle: z.string(),
    keyStageTitle: z.string().optional(),
  }),
  z.object({
    type: z.literal("lesson"),
    programmeSlug: z.string(),
    unitSlug: z.string(),
    lessonSlug: z.string(),
    unitTitle: z.string(),
    lessonTitle: z.string(),
    subjectTitle: z.string(),
    keyStageTitle: z.string().optional(),
  }),
]);

export const lastVisitedRecordSchema = z.object({
  userId: z.string(),
  viewedAt: z.number(),
  item: lastVisitedItemSchema,
});

export type LastVisitedItem = z.infer<typeof lastVisitedItemSchema>;
export type LastVisitedRecord = z.infer<typeof lastVisitedRecordSchema>;

export const getStorage = (): Storage | null => {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    // Access to localStorage can throw (e.g. some privacy modes)
    return null;
  }
};

export function clearLastVisited(): void {
  getStorage()?.removeItem(LAST_VISITED_STORAGE_KEY);
}

export function writeLastVisited(
  userId: string,
  item: LastVisitedItem,
  now: number = Date.now(),
): void {
  const record: LastVisitedRecord = { userId, viewedAt: now, item };
  try {
    getStorage()?.setItem(LAST_VISITED_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Quota exceeded or storage unavailable: losing this is harmless
  }
}

/**
 * Parses and validates a stored record, returning null if it's invalid or
 * older than LAST_VISITED_TTL_MS. Doesn't check which user it belongs to.
 */
export function parseLastVisitedRecord(
  value: unknown,
  now: number = Date.now(),
): LastVisitedRecord | null {
  const result = lastVisitedRecordSchema.safeParse(value);
  if (!result.success) return null;
  if (now - result.data.viewedAt > LAST_VISITED_TTL_MS) return null;
  return result.data;
}

/**
 * Returns the stored record whoever it belongs to, if valid and unexpired.
 * Invalid or expired records are removed.
 */
export function readAnyLastVisited(
  now: number = Date.now(),
): LastVisitedRecord | null {
  const raw = getStorage()?.getItem(LAST_VISITED_STORAGE_KEY);
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    clearLastVisited();
    return null;
  }

  const record = parseLastVisitedRecord(parsed, now);
  if (!record) clearLastVisited();
  return record;
}

/**
 * Returns the stored record if it belongs to `userId` and hasn't expired.
 * Another user's record is left in place, so switching accounts back and
 * forth on a shared browser isn't destructive.
 */
export function readLastVisited(
  userId: string,
  now: number = Date.now(),
): LastVisitedRecord | null {
  const record = readAnyLastVisited(now);
  return record?.userId === userId ? record : null;
}
