import { renderHook } from "@testing-library/react";

import { useAutoDownloadUnit } from "./useAutoDownloadUnit";

const setUrl = (search: string) =>
  globalThis.history.replaceState(null, "", `/unit-page${search}`);

describe("useAutoDownloadUnit", () => {
  const startDownload = jest.fn().mockResolvedValue(undefined);
  const onCannotDownload = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("does nothing without the param", () => {
    setUrl("");
    renderHook(() =>
      useAutoDownloadUnit({
        isReady: true,
        canDownload: true,
        startDownload,
        onCannotDownload,
      }),
    );
    expect(startDownload).not.toHaveBeenCalled();
    expect(onCannotDownload).not.toHaveBeenCalled();
  });

  it("waits for auth, starts once, and strips the param", () => {
    setUrl("?autoDownload=true&foo=bar");
    const { rerender } = renderHook(
      ({ isReady }) =>
        useAutoDownloadUnit({
          isReady,
          canDownload: true,
          startDownload,
          onCannotDownload,
        }),
      { initialProps: { isReady: false } },
    );
    expect(startDownload).not.toHaveBeenCalled();

    rerender({ isReady: true });
    rerender({ isReady: true });

    expect(startDownload).toHaveBeenCalledTimes(1);
    expect(globalThis.location.search).toBe("?foo=bar");
  });

  it("calls onCannotDownload when the user can't download", () => {
    setUrl("?autoDownload=true");
    renderHook(() =>
      useAutoDownloadUnit({
        isReady: true,
        canDownload: false,
        startDownload,
        onCannotDownload,
      }),
    );
    expect(startDownload).not.toHaveBeenCalled();
    expect(onCannotDownload).toHaveBeenCalledTimes(1);
    expect(globalThis.location.search).toBe("");
  });
});
