import { SignInButton, useAuth } from "@clerk/nextjs";
import React, { Dispatch, ReactNode, SetStateAction, useState } from "react";
import { usePathname } from "next/navigation";
import {
  OakBox,
  OakFlex,
  OakLoadingSpinner,
  OakPrimaryButton,
  OakPrimaryButtonProps,
  OakSmallPrimaryButton,
  OakSpan,
  OakTagFunctional,
} from "@oaknational/oak-components";

import createAndClickHiddenDownloadLink from "@/components/SharedComponents/helpers/downloadAndShareHelpers/createAndClickHiddenDownloadLink";
import { createUnitDownloadLink } from "@/components/SharedComponents/helpers/downloadAndShareHelpers/createDownloadLink";
import { resolveOakHref } from "@/common-lib/urls";
import { useTeacherBrowseAnalytics } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import errorReporter from "@/common-lib/error-reporter";
import { UnitDownloadExistence } from "@/components/TeacherComponents/types/downloadAndShare.types";
import { useOakNotificationsContext } from "@/context/OakNotifications/useOakNotificationsContext";
import { useComplexCopyright } from "@/utils/complexCopyright/useComplexCopyright";
import { ComponentType } from "@/browser-lib/avo/Avo";

const reportError = errorReporter("unit-download-button");

// Long text shows when stuck, on desktop, or - only where the caller opts in
// via longTextOnMobile (e.g. the full-width unit header button) - on mobile.
// This leaves tablet as the only breakpoint showing the short label.
// Driven by CSS, not useMediaQuery, so SSR and the first client paint agree.
const DownloadLabel = ({
  longerText,
  longTextOnMobile,
  isStuck,
}: {
  longerText?: string;
  longTextOnMobile?: boolean;
  isStuck?: boolean;
}) => (
  <OakSpan>
    <OakSpan>Download </OakSpan>
    {longerText && (
      <OakBox
        $display={
          isStuck
            ? "inline"
            : [longTextOnMobile ? "inline" : "none", "none", "inline"]
        }
      >
        {longerText}
      </OakBox>
    )}
  </OakSpan>
);

// Used when a user is signed in but not onboarded
const UnitDownloadOnboardButton = ({
  href,
  showNewTag,
  size,
  ariaLabel,
  fullWidthOnMobile,
}: {
  href: string;
  showNewTag: boolean;
  size?: "small";
  ariaLabel?: string;
  fullWidthOnMobile?: boolean;
}) => {
  return (
    <ButtonForSize
      size={size}
      fullWidthOnMobile={fullWidthOnMobile}
      element="a"
      href={href}
      aria-label={ariaLabel}
    >
      <OakFlex $alignItems="center" $gap="spacing-12">
        {showNewTag && (
          <OakTagFunctional
            label="New"
            $background="bg-decorative1-main"
            $color="text-primary"
            $pv={"spacing-0"}
          />
        )}
        Sign up to download
      </OakFlex>
    </ButtonForSize>
  );
};

// Used when a user is not signed in
const UnitDownloadSignInButton = ({
  redirectUrl,
  showNewTag,
  longTextOnMobile,
  fullWidthOnMobile,
  size,
  buttonLabel,
  ariaLabel,
  isStuck,
  onClick,
}: {
  redirectUrl: string;
  showNewTag: boolean;
  onClick: () => void;
  longTextOnMobile?: boolean;
  fullWidthOnMobile?: boolean;
  size?: "small";
  buttonLabel?: ReactNode;
  ariaLabel?: string;
  isStuck?: boolean;
}) => {
  const signInButtonLabel = buttonLabel ?? (
    <DownloadLabel
      isStuck={isStuck}
      longTextOnMobile={longTextOnMobile}
      longerText="complete unit"
    />
  );

  return (
    <SignInButton
      forceRedirectUrl={redirectUrl}
      signUpForceRedirectUrl={redirectUrl}
    >
      <ButtonForSize
        size={size}
        fullWidthOnMobile={fullWidthOnMobile}
        iconName={"download"}
        isTrailingIcon
        onClick={onClick}
        aria-label={ariaLabel}
      >
        <OakFlex $alignItems="center" $gap="spacing-12">
          {showNewTag && (
            <OakTagFunctional
              label="New"
              $background="bg-decorative1-main"
              $color="text-primary"
              $pv={"spacing-0"}
            />
          )}
          {signInButtonLabel}
        </OakFlex>
      </ButtonForSize>
    </SignInButton>
  );
};

// Used when the user is signed in and onboarded
const DownloadButton = ({
  onUnitDownloadClick,
  downloadInProgress,
  fileSize,
  disabled,
  longTextOnMobile,
  fullWidthOnMobile,
  size,
  buttonLabel,
  ariaLabel,
  isStuck,
}: {
  onUnitDownloadClick: () => void;
  downloadInProgress: boolean;
  fileSize: string | undefined;
  disabled: boolean;
  longTextOnMobile?: boolean;
  fullWidthOnMobile?: boolean;
  isStuck?: boolean;
  size?: "small";
  buttonLabel?: ReactNode;
  ariaLabel?: string;
}) => {
  const downloadButtonText: ReactNode = buttonLabel ?? (
    <DownloadLabel
      isStuck={isStuck}
      longTextOnMobile={longTextOnMobile}
      longerText={fileSize ? `(.zip ${fileSize})` : undefined}
    />
  );

  return (
    <ButtonForSize
      size={size}
      fullWidthOnMobile={fullWidthOnMobile}
      iconName="download"
      isTrailingIcon
      onClick={onUnitDownloadClick}
      disabled={downloadInProgress || disabled}
      aria-label={ariaLabel}
    >
      <OakFlex $gap="spacing-12">
        {downloadInProgress && (
          <OakLoadingSpinner data-testid="loading-spinner" />
        )}
        {downloadInProgress ? "Downloading..." : downloadButtonText}
      </OakFlex>
    </ButtonForSize>
  );
};

const ButtonForSize = ({
  size,
  fullWidthOnMobile,
  ...props
}: React.ComponentProps<typeof OakPrimaryButton> & {
  size?: "small";
  fullWidthOnMobile?: boolean;
}) => {
  const ButtonComponent =
    size === "small" ? OakSmallPrimaryButton : OakPrimaryButton;

  // Without an explicit size, we set some responsive padding
  const defaultPaddingProps: OakPrimaryButtonProps =
    size === undefined
      ? {
          ph: ["spacing-8", "spacing-20"],
          pv: ["spacing-4", "spacing-12"],
        }
      : {};

  return (
    <ButtonComponent
      {...defaultPaddingProps}
      {...props}
      width={fullWidthOnMobile ? ["100%", "auto"] : "auto"}
    />
  );
};

export const useUnitDownloadButtonState = () => {
  const [downloadError, setDownloadError] = useState<boolean | undefined>();
  const [showDownloadMessage, setShowDownloadMessage] = useState(false);
  const [showIncompleteMessage, setShowIncompleteMessage] = useState(false);
  const [downloadInProgress, setDownloadInProgress] = useState(false);

  return {
    downloadError,
    setDownloadError,
    showDownloadMessage,
    setShowDownloadMessage,
    downloadInProgress,
    setDownloadInProgress,
    showIncompleteMessage,
    setShowIncompleteMessage,
  };
};

export type UnitDownloadButtonProps = {
  unitFileId: string;
  onDownloadSuccess: () => void;
  setDownloadError: Dispatch<SetStateAction<boolean | undefined>>;
  setDownloadInProgress: Dispatch<SetStateAction<boolean>>;
  setShowDownloadMessage: Dispatch<SetStateAction<boolean>>;
  setShowIncompleteMessage: Dispatch<SetStateAction<boolean>>;
  downloadInProgress: boolean;
  showNewTag: boolean;
  geoRestricted: boolean;
  unitDownloadExistence: UnitDownloadExistence;
  size?: "small";
  buttonLabel?: ReactNode;
  ariaLabel?: string;
  isStuck?: boolean;
  longTextOnMobile?: boolean;
  fullWidthOnMobile?: boolean;
};

export type StartUnitDownloadOptions = Pick<
  UnitDownloadButtonProps,
  | "unitFileId"
  | "onDownloadSuccess"
  | "setDownloadError"
  | "setDownloadInProgress"
  | "setShowDownloadMessage"
  | "setShowIncompleteMessage"
> & { existenceCheckFailed: boolean };

/**
 * Returns a function that fetches a signed link for the unit zip and starts the
 * download. Shared by the download button and by auto-download (arriving from
 * a "Download next unit" link), so both follow the same success/error path.
 */
export const useStartUnitDownload = ({
  unitFileId,
  existenceCheckFailed,
  onDownloadSuccess,
  setDownloadError,
  setDownloadInProgress,
  setShowDownloadMessage,
  setShowIncompleteMessage,
}: StartUnitDownloadOptions) => {
  const auth = useAuth();
  const { setCurrentToastProps } = useOakNotificationsContext();

  return async () => {
    setShowDownloadMessage(true);
    setShowIncompleteMessage(true);
    setDownloadInProgress(true);
    try {
      setDownloadError(false);
      const downloadLink = await createUnitDownloadLink({
        unitFileId,
        getToken: auth.getToken,
      });

      if (downloadLink) {
        createAndClickHiddenDownloadLink(downloadLink);
        onDownloadSuccess();
      }
    } catch (error) {
      setShowDownloadMessage(false);
      setShowIncompleteMessage(false);
      setDownloadError(true);
      setCurrentToastProps({
        variant: "error",
        message: "Failed to download unit. Please try again.",
        autoDismiss: false,
        showIcon: true,
      });
      void reportError(error, { unitFileId, existenceCheckFailed });
    }
    setDownloadInProgress(false);
  };
};

/**
 * Three possible states for the unit download button:
 * - Sign in to download
 * - Continue onboarding to download
 * - Download
 * If there is no download for this unit, or unit download is disabled, the button will not be shown (ie. legacy units)
 */
export default function UnitDownloadButton(
  props: Readonly<UnitDownloadButtonProps>,
) {
  const { unitFileId, geoRestricted, unitDownloadExistence } = props;
  const { exists, fileSize, checkFailed } = unitDownloadExistence;

  const pathname = usePathname();
  const { signInStarted } = useTeacherBrowseAnalytics((store) => store.track);

  const { downloadInProgress, isStuck, longTextOnMobile, fullWidthOnMobile } =
    props;

  const onUnitDownloadClick = useStartUnitDownload({
    unitFileId,
    existenceCheckFailed: checkFailed,
    onDownloadSuccess: props.onDownloadSuccess,
    setDownloadError: props.setDownloadError,
    setDownloadInProgress: props.setDownloadInProgress,
    setShowDownloadMessage: props.setShowDownloadMessage,
    setShowIncompleteMessage: props.setShowIncompleteMessage,
  });

  const {
    showSignedOutLoginRequired,
    showSignedInNotOnboarded,
    showGeoBlocked,
  } = useComplexCopyright({ loginRequired: true, geoRestricted });

  // Fail open: `undefined` means the availability check failed, so show the button and let
  // a genuinely missing file surface as a download error on click.
  const showDownloadButton = exists !== false;
  if (!showDownloadButton) {
    return null;
  } else if (showSignedInNotOnboarded) {
    return (
      <UnitDownloadOnboardButton
        href={resolveOakHref({
          page: "onboarding",
          query: { returnTo: pathname ?? "" },
        })}
        showNewTag={props.showNewTag}
        size={props.size}
        ariaLabel={props.ariaLabel}
        fullWidthOnMobile={fullWidthOnMobile}
      />
    );
  } else if (showSignedOutLoginRequired) {
    return (
      <UnitDownloadSignInButton
        isStuck={isStuck}
        redirectUrl={`/onboarding?returnTo=${pathname}`}
        onClick={() =>
          signInStarted({ componentType: ComponentType.UNIT_DOWNLOAD_BUTTON })
        }
        showNewTag={props.showNewTag}
        longTextOnMobile={longTextOnMobile}
        fullWidthOnMobile={fullWidthOnMobile}
        size={props.size}
        buttonLabel={props.buttonLabel}
        ariaLabel={props.ariaLabel}
      />
    );
  } else if (showDownloadButton) {
    return (
      <DownloadButton
        isStuck={isStuck}
        disabled={Boolean(showGeoBlocked)}
        onUnitDownloadClick={onUnitDownloadClick}
        downloadInProgress={downloadInProgress}
        fileSize={fileSize}
        longTextOnMobile={longTextOnMobile}
        fullWidthOnMobile={fullWidthOnMobile}
        size={props.size}
        buttonLabel={props.buttonLabel}
        ariaLabel={props.ariaLabel}
      />
    );
  }
}
