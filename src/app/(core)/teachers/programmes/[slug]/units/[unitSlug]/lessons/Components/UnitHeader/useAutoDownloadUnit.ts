import { useEffect, useRef } from "react";

/**
 * Query param set by the "Download next unit" link. When a unit page loads with
 * it, the unit download starts automatically once auth has loaded.
 */
export const AUTO_DOWNLOAD_PARAM = "autoDownload";

type UseAutoDownloadUnitOptions = {
  /** False until auth state is known; nothing happens before then. */
  isReady: boolean;
  /** Signed in, onboarded, not geo-blocked and a unit file exists (or the check failed). */
  canDownload: boolean;
  startDownload: () => Promise<void>;
  /** Called when the param is present but the download can't start. */
  onCannotDownload: () => void;
};

/**
 * Reads window.location rather than useSearchParams: the unit page is
 * force-static, and useSearchParams would need a Suspense boundary and opt the
 * header out of static rendering.
 */
export const useAutoDownloadUnit = ({
  isReady,
  canDownload,
  startDownload,
  onCannotDownload,
}: UseAutoDownloadUnitOptions) => {
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current || !isReady) {
      return;
    }
    handled.current = true;

    const url = new URL(globalThis.location.href);
    if (url.searchParams.get(AUTO_DOWNLOAD_PARAM) !== "true") {
      return;
    }

    // Strip the param so a refresh, a shared link or going back doesn't download again
    url.searchParams.delete(AUTO_DOWNLOAD_PARAM);
    globalThis.history.replaceState(globalThis.history.state, "", url);

    if (canDownload) {
      void startDownload();
    } else {
      onCannotDownload();
    }
  }, [isReady, canDownload, startDownload, onCannotDownload]);
};
