"use client";
import {
  OakBox,
  OakFlex,
  parseSpacing,
  getMediaQuery,
} from "@oaknational/oak-components";
import styled from "styled-components";
import { useCallback, useState } from "react";

import { useStickyUnitHeader } from "./useStickyUnitHeader";
import { useAutoDownloadUnit } from "./useAutoDownloadUnit";

import UnitDownloadButton, {
  useStartUnitDownload,
  useUnitDownloadButtonState,
} from "@/components/TeacherComponents/UnitDownloadButton/UnitDownloadButton";
import {
  CompactHeaderProps,
  Header,
} from "@/components/TeacherComponents/Header/Header";
import { TeachersUnitOverviewAdjacentUnit } from "@/node-lib/curriculum-api-2023/queries/teachersUnitOverview/teachersUnitOverview.schema";
import { resolveOakHref } from "@/common-lib/urls";
import { UnitHeaderNavFooter } from "@/components/TeacherComponents/HeaderNavFooter/UnitHeaderNavFooter/UnitHeaderNavFooter";
import { useOakNotificationsContext } from "@/context/OakNotifications/useOakNotificationsContext";
import { useTeacherBrowseAnalytics } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { UnitDownloadExistence } from "@/components/TeacherComponents/types/downloadAndShare.types";
import { useProgrammeState } from "@/context/TeacherBrowseAnalytics/hooks/useProgrammeState";
import { getUnitAnalyticsProperties } from "@/context/TeacherBrowseAnalytics/utils/getAnalyticsProperties";
import { DownloadNextUnitButton } from "@/components/TeacherComponents/DownloadNextUnitButton/DownloadNextUnitButton";
import { useComplexCopyright } from "@/utils/complexCopyright/useComplexCopyright";

export type UnitHeaderProps = Omit<
  CompactHeaderProps,
  "layoutVariant" | "backgroundColorLevel"
> & {
  phase: "primary" | "secondary" | "foundation";
  unitDownloadFileId?: string;
  isGeorestrictedUnit?: boolean;
  nextUnit: TeachersUnitOverviewAdjacentUnit;
  prevUnit: TeachersUnitOverviewAdjacentUnit;
  subjectPhaseSlug: string;
  programmeSlug: string;
  downloadButtonState: ReturnType<typeof useUnitDownloadButtonState>;
  unitDownloadExistence: UnitDownloadExistence;
};

/**
 * Compensates for the additional height introduced by the icon in the button
 */
const NegativeBorderBox = styled(OakBox)`
  margin-block: -${parseSpacing("spacing-8")};

  @media (${getMediaQuery("mobile")}) {
    margin-block: 0;
  }
`;

const UnitHeader = (props: UnitHeaderProps) => {
  const {
    subjectPhaseSlug,
    phase,
    unitDownloadFileId,
    isGeorestrictedUnit,
    prevUnit,
    nextUnit,
    programmeSlug,
    downloadButtonState,
    unitDownloadExistence,
    heading,
  } = props;
  const { unitDownloaded, unitAccessed } = useTeacherBrowseAnalytics(
    (store) => store.track,
  );
  const { unitState } = useProgrammeState();
  const { setCurrentToastProps } = useOakNotificationsContext();
  const { sentinelRef, isStuck } = useStickyUnitHeader();

  const backgroundColorLevel = phase === "primary" ? 4 : 3;

  const {
    setShowDownloadMessage,
    setDownloadError,
    setDownloadInProgress,
    downloadInProgress,
    setShowIncompleteMessage,
  } = downloadButtonState;

  // The browser doesn't report when a file has finished saving, so "downloaded"
  // means the download for this unit started successfully (manual or auto)
  const [hasDownloadedUnit, setHasDownloadedUnit] = useState(false);

  const onDownloadSuccess = useCallback(() => {
    setHasDownloadedUnit(true);
    unitDownloaded();
    setCurrentToastProps({
      message: "Download started. This may take a few minutes.",
      variant: "success",
      autoDismiss: true,
      autoDismissDuration: 10000,
      showIcon: true,
    });
  }, [unitDownloaded, setCurrentToastProps]);

  // Auto-download when arriving from a "Download next unit" link
  const startDownload = useStartUnitDownload({
    unitFileId: unitDownloadFileId ?? "",
    existenceCheckFailed: unitDownloadExistence.checkFailed,
    onDownloadSuccess,
    setDownloadError,
    setDownloadInProgress,
    setShowDownloadMessage,
    setShowIncompleteMessage,
  });
  const {
    isLoaded,
    showSignedOutLoginRequired,
    showSignedInNotOnboarded,
    showGeoBlocked,
  } = useComplexCopyright({
    loginRequired: true,
    geoRestricted: Boolean(isGeorestrictedUnit),
  });
  const hasUnitDownload =
    Boolean(unitDownloadFileId) && unitDownloadExistence.exists !== false;
  const needsSignIn = showSignedOutLoginRequired || showSignedInNotOnboarded;
  useAutoDownloadUnit({
    isReady: isLoaded,
    canDownload: hasUnitDownload && !needsSignIn && !showGeoBlocked,
    startDownload,
    onCannotDownload: () => {
      let message = "This unit can't be downloaded in your region.";
      if (!hasUnitDownload) {
        message = "There's no download available for this unit.";
      } else if (showSignedOutLoginRequired) {
        message = "Sign in to download this unit.";
      } else if (showSignedInNotOnboarded) {
        message = "Finish setting up your account to download this unit.";
      }
      setCurrentToastProps({
        message,
        variant: "aqua",
        autoDismiss: true,
        autoDismissDuration: 10000,
        showIcon: true,
      });
    },
  });

  const unitDownloadButtonRenderer = unitDownloadFileId
    ? (isStuck: boolean) => (
        <OakFlex
          $flexDirection={["column", "row"]}
          $alignItems={["stretch", "flex-start"]}
          $gap={["spacing-16", "spacing-16"]}
          $width={["100%", "auto"]}
        >
          <NegativeBorderBox $width={["100%", "auto"]}>
            <UnitDownloadButton
              isStuck={isStuck}
              longTextOnMobile={true}
              fullWidthOnMobile
              setDownloadError={setDownloadError}
              setDownloadInProgress={setDownloadInProgress}
              setShowDownloadMessage={setShowDownloadMessage}
              setShowIncompleteMessage={setShowIncompleteMessage}
              downloadInProgress={downloadInProgress}
              unitFileId={unitDownloadFileId}
              onDownloadSuccess={onDownloadSuccess}
              showNewTag={false}
              geoRestricted={Boolean(isGeorestrictedUnit)}
              size={isStuck ? "small" : undefined}
              unitDownloadExistence={unitDownloadExistence}
            />
          </NegativeBorderBox>
          <DownloadNextUnitButton
            programmeSlug={programmeSlug}
            nextUnit={hasDownloadedUnit ? nextUnit : null}
            size={isStuck ? "small" : undefined}
            // The stuck bar is a single compact row, so the note is screen-reader only there
            showNote={!isStuck}
            fullWidthOnMobile
            // The stuck bar is pinned to the bottom of the screen on mobile: keep it to one button
            $display={isStuck ? ["none", "block"] : "block"}
            onClick={() =>
              nextUnit &&
              unitAccessed({
                componentType: "header_button",
                navigationType: "across",
                unitContext: unitState
                  ? {
                      ...getUnitAnalyticsProperties(unitState),
                      unitName: nextUnit.title,
                      unitSlug: nextUnit.slug,
                      yearGroupName: nextUnit.yearGroupName,
                      yearGroupSlug: nextUnit.yearSlug,
                    }
                  : undefined,
              })
            }
          />
        </OakFlex>
      )
    : undefined;

  return (
    <>
      <Header
        {...props}
        layoutVariant="compact"
        backgroundColorLevel={backgroundColorLevel}
      />
      <UnitHeaderNavFooter
        sentinelRef={sentinelRef}
        isStuck={isStuck}
        title={heading}
        backgroundColorLevel={backgroundColorLevel}
        viewHref={resolveOakHref({
          page: "teacher-programme",
          subjectPhaseSlug,
          tab: "units",
        })}
        prev={
          prevUnit
            ? {
                href: resolveOakHref({
                  page: "unit-overview",
                  unitSlug: prevUnit.slug,
                  programmeSlug,
                }),
                onClick: () =>
                  unitAccessed({
                    componentType: "header_button",
                    navigationType: "across",
                    unitContext: unitState
                      ? {
                          ...getUnitAnalyticsProperties(unitState),
                          unitName: prevUnit.title,
                          unitSlug: prevUnit.slug,
                          yearGroupName: prevUnit.yearGroupName,
                          yearGroupSlug: prevUnit.yearSlug,
                        }
                      : undefined,
                  }),
              }
            : undefined
        }
        next={
          nextUnit
            ? {
                href: resolveOakHref({
                  page: "unit-overview",
                  unitSlug: nextUnit.slug,
                  programmeSlug,
                }),
                onClick: () =>
                  unitAccessed({
                    componentType: "header_button",
                    navigationType: "across",
                    unitContext: unitState
                      ? {
                          ...getUnitAnalyticsProperties(unitState),
                          unitName: nextUnit.title,
                          unitSlug: nextUnit.slug,
                          yearGroupName: nextUnit.yearGroupName,
                          yearGroupSlug: nextUnit.yearSlug,
                        }
                      : undefined,
                  }),
              }
            : undefined
        }
        downloadButton={unitDownloadButtonRenderer}
      />
    </>
  );
};

export default UnitHeader;
