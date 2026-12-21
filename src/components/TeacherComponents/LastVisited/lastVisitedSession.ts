import { z } from "zod";

import {
  getStorage,
  LastVisitedItem,
  LastVisitedRecord,
  lastVisitedRecordSchema,
  parseLastVisitedRecord,
  readAnyLastVisited,
} from "./lastVisitedStorage";

/**
 * SPIKE: session handling for the "jump back in" banner.
 *
 * A session ends after SESSION_INACTIVITY_TIMEOUT_MS without activity (the
 * same 30 minute rule PostHog uses). When a new session starts we snapshot the
 * last-visited record as the session's "candidate": that's where the teacher
 * got to last time. The banner only ever shows the candidate, so pages viewed
 * during the current session never send the teacher back to where they just
 * were.
 *
 * The candidate is cleared for the rest of the session once the teacher goes
 * back to it, or dismisses the banner.
 */

export const LAST_VISITED_SESSION_KEY = "oak-last-visited-session";
export const SESSION_INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

const sessionStateSchema = z.object({
  lastActiveAt: z.number(),
  candidate: lastVisitedRecordSchema.nullable(),
});

type SessionState = z.infer<typeof sessionStateSchema>;

function readSessionState(): SessionState | null {
  const raw = getStorage()?.getItem(LAST_VISITED_SESSION_KEY);
  if (!raw) return null;
  try {
    const result = sessionStateSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

function writeSessionState(state: SessionState): void {
  try {
    getStorage()?.setItem(LAST_VISITED_SESSION_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable: the banner just won't show
  }
}

/**
 * Records activity. If the previous activity was more than the inactivity
 * timeout ago (or there's none), starts a new session by snapshotting the
 * current last-visited record as the candidate.
 *
 * Must be called BEFORE writing a new last-visited record on page view, so a
 * new session's candidate is the previous page rather than the current one.
 */
export function touchSession(now: number = Date.now()): SessionState {
  const state = readSessionState();
  const isNewSession =
    !state || now - state.lastActiveAt > SESSION_INACTIVITY_TIMEOUT_MS;

  const next: SessionState = {
    lastActiveAt: now,
    candidate: isNewSession ? readAnyLastVisited(now) : state.candidate,
  };
  writeSessionState(next);
  return next;
}

/**
 * The record to show in the banner for `userId` this session, if any.
 */
export function getSessionCandidate(
  userId: string,
  now: number = Date.now(),
): LastVisitedRecord | null {
  const candidate = parseLastVisitedRecord(touchSession(now).candidate, now);
  return candidate?.userId === userId ? candidate : null;
}

export function clearSessionCandidate(): void {
  const state = readSessionState();
  if (state) writeSessionState({ ...state, candidate: null });
}

/**
 * Whether viewing `item` counts as going back to the candidate. A unit
 * candidate is satisfied by its unit page or any lesson in it; a lesson
 * candidate only by that lesson.
 */
const isReturnTo = (candidate: LastVisitedItem, item: LastVisitedItem) =>
  candidate.programmeSlug === item.programmeSlug &&
  candidate.unitSlug === item.unitSlug &&
  (candidate.type === "unit" ||
    (item.type === "lesson" && candidate.lessonSlug === item.lessonSlug));

export function clearSessionCandidateIfReturnedTo(item: LastVisitedItem): void {
  const state = readSessionState();
  if (state?.candidate && isReturnTo(state.candidate.item, item)) {
    writeSessionState({ ...state, candidate: null });
  }
}
