"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { touchSession } from "./lastVisitedSession";

const INTERACTION_THROTTLE_MS = 60 * 1000;
const INTERACTION_EVENTS = ["pointerdown", "keydown", "scroll"] as const;

/**
 * SPIKE: keeps the "jump back in" session alive while the teacher is active.
 *
 * Activity = a page view, returning to the tab, or interacting with the page
 * (throttled to once a minute). Without interactions, a teacher reading one
 * lesson for over 30 minutes would start a "new session" mid-read.
 */
export function useTrackSessionActivity() {
  const pathname = usePathname();
  const lastTouchRef = useRef(0);

  useEffect(() => {
    lastTouchRef.current = Date.now();
    touchSession(lastTouchRef.current);
  }, [pathname]);

  useEffect(() => {
    const onInteraction = () => {
      const now = Date.now();
      if (now - lastTouchRef.current < INTERACTION_THROTTLE_MS) return;
      lastTouchRef.current = now;
      touchSession(now);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState !== "visible") return;
      lastTouchRef.current = Date.now();
      touchSession(lastTouchRef.current);
    };

    INTERACTION_EVENTS.forEach((event) =>
      window.addEventListener(event, onInteraction, { passive: true }),
    );
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      INTERACTION_EVENTS.forEach((event) =>
        window.removeEventListener(event, onInteraction),
      );
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);
}
