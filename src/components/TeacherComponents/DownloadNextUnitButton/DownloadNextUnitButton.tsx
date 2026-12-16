"use client";
import { useId } from "react";
import { useAuth } from "@clerk/nextjs";
import {
  OakBoxProps,
  OakFlex,
  OakP,
  OakSecondaryButton,
  OakSmallSecondaryButton,
} from "@oaknational/oak-components";

import { resolveOakHref } from "@/common-lib/urls";
import { AUTO_DOWNLOAD_PARAM } from "@/app/(core)/teachers/programmes/[slug]/units/[unitSlug]/lessons/Components/UnitHeader/useAutoDownloadUnit";
import { useComplexCopyright } from "@/utils/complexCopyright/useComplexCopyright";
import { TeachersUnitOverviewAdjacentUnit } from "@/node-lib/curriculum-api-2023/queries/teachersUnitOverview/teachersUnitOverview.schema";
import ScreenReaderOnly from "@/components/SharedComponents/ScreenReaderOnly";

export type DownloadNextUnitButtonProps = {
  programmeSlug: string;
  nextUnit: TeachersUnitOverviewAdjacentUnit;
  onClick?: () => void;
  size?: "small";
  fullWidthOnMobile?: boolean;
  /** Show the note under the button. When false it's still read by screen readers. */
  showNote?: boolean;
  $display?: OakBoxProps["$display"];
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
  size,
  fullWidthOnMobile,
  showNote = true,
  $display,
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

  const Button =
    size === "small" ? OakSmallSecondaryButton : OakSecondaryButton;

  const note = `Goes to “${nextUnit.title}” and starts its download`;

  return (
    <OakFlex
      $display={$display}
      $flexDirection="column"
      $gap="spacing-8"
      $maxWidth={["100%", "spacing-360"]}
      $width={fullWidthOnMobile ? ["100%", "auto"] : "auto"}
    >
      <Button
        element="a"
        href={href}
        onClick={onClick}
        iconName="download"
        isTrailingIcon
        aria-describedby={descriptionId}
        width={fullWidthOnMobile ? ["100%", "auto"] : "auto"}
        $textWrap="nowrap"
      >
        Download next unit
      </Button>
      {showNote ? (
        <OakP id={descriptionId} $font="body-4" $color="text-primary">
          {note}
        </OakP>
      ) : (
        <ScreenReaderOnly id={descriptionId}>{note}</ScreenReaderOnly>
      )}
    </OakFlex>
  );
};
