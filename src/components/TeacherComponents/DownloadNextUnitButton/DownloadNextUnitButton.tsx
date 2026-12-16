"use client";
import { useId } from "react";
import { useAuth } from "@clerk/nextjs";
import { OakFlex, OakP, OakSecondaryButton } from "@oaknational/oak-components";

import { resolveOakHref } from "@/common-lib/urls";
import { AUTO_DOWNLOAD_PARAM } from "@/app/(core)/teachers/programmes/[slug]/units/[unitSlug]/lessons/Components/UnitHeader/useAutoDownloadUnit";
import { useComplexCopyright } from "@/utils/complexCopyright/useComplexCopyright";
import { TeachersUnitOverviewAdjacentUnit } from "@/node-lib/curriculum-api-2023/queries/teachersUnitOverview/teachersUnitOverview.schema";

export type DownloadNextUnitButtonProps = {
  programmeSlug: string;
  nextUnit: TeachersUnitOverviewAdjacentUnit;
  onClick?: () => void;
};

/**
 * PROTOTYPE: links to the next unit in the sequence with ?autoDownload=true.
 * That page then starts its own unit download (see useAutoDownloadUnit), as it
 * holds the file id and existence check this page doesn't have.
 *
 * Shown only to signed-in, onboarded teachers, the users who can download.
 */
export const DownloadNextUnitButton = ({
  programmeSlug,
  nextUnit,
  onClick,
}: DownloadNextUnitButtonProps) => {
  const descriptionId = useId();
  const { isSignedIn } = useAuth();
  const { isLoaded, showSignedInNotOnboarded } = useComplexCopyright({
    loginRequired: true,
    geoRestricted: false,
  });

  if (!nextUnit || !isLoaded || !isSignedIn || showSignedInNotOnboarded) {
    return null;
  }

  const href = `${resolveOakHref({
    page: "unit-overview",
    programmeSlug,
    unitSlug: nextUnit.slug,
  })}?${AUTO_DOWNLOAD_PARAM}=true`;

  return (
    <OakFlex
      $flexDirection="column"
      $gap="spacing-8"
      $alignItems={["stretch", "flex-start"]}
    >
      <OakSecondaryButton
        element="a"
        href={href}
        onClick={onClick}
        iconName="download"
        isTrailingIcon
        aria-describedby={descriptionId}
        width={["100%", "auto"]}
      >
        Download next unit
      </OakSecondaryButton>
      <OakP id={descriptionId} $font="body-3" $color="text-subdued">
        Goes to “{nextUnit.title}” and starts its download
      </OakP>
    </OakFlex>
  );
};
