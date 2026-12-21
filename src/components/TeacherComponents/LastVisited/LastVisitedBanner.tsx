"use client";
import { useEffect, useState } from "react";
import { OakBox, OakInlineBanner, OakLink } from "@oaknational/oak-components";

import { LastVisitedRecord } from "./lastVisitedStorage";
import {
  clearSessionCandidate,
  getSessionCandidate,
} from "./lastVisitedSession";
import { useLastVisitedUserId } from "./useLastVisitedUserId";

import { resolveOakHref } from "@/common-lib/urls";

const getHref = (item: LastVisitedRecord["item"]) =>
  item.type === "lesson"
    ? resolveOakHref({
        page: "lesson-overview",
        programmeSlug: item.programmeSlug,
        unitSlug: item.unitSlug,
        lessonSlug: item.lessonSlug,
      })
    : resolveOakHref({
        page: "unit-overview",
        programmeSlug: item.programmeSlug,
        unitSlug: item.unitSlug,
      });

const getContext = (item: LastVisitedRecord["item"]) =>
  [item.subjectTitle, item.keyStageTitle].filter(Boolean).join(", ");

/**
 * SPIKE: "Jump back in" prompt for signed-in teachers. Shows where they got
 * to in their PREVIOUS session (see lastVisitedSession), never a page from
 * the current one.
 */
export function LastVisitedBanner() {
  const userId = useLastVisitedUserId();
  const [record, setRecord] = useState<LastVisitedRecord | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  // Read after mount so server and first client render match
  useEffect(() => {
    setRecord(userId ? getSessionCandidate(userId) : null);
  }, [userId]);

  if (!record || isDismissed) return null;

  const { item } = record;
  const title = item.type === "lesson" ? item.lessonTitle : item.unitTitle;
  const context = getContext(item);

  const message =
    item.type === "lesson"
      ? `You were last on the lesson ‘${item.lessonTitle}’ in the unit ‘${item.unitTitle}’ (${context}).`
      : `You were last on the unit ‘${item.unitTitle}’ (${context}).`;

  return (
    <OakBox
      $ph={["spacing-16", "spacing-40"]}
      $pt="spacing-24"
      $mh="auto"
      $maxWidth="spacing-1280"
    >
      <OakInlineBanner
        data-testid="last-visited-banner"
        isOpen
        type="info"
        icon="info"
        title="Jump back in"
        titleTag="h2"
        message={message}
        canDismiss
        onDismiss={() => {
          // Don't show again this session, on this or any other page
          clearSessionCandidate();
          setIsDismissed(true);
        }}
        closeButtonOverrideProps={{
          "aria-label": "Dismiss jump back in banner",
        }}
        cta={
          <OakLink href={getHref(item)} iconName="chevron-right" isTrailingIcon>
            {`Go back to ${title}`}
          </OakLink>
        }
        $width="100%"
      />
    </OakBox>
  );
}
