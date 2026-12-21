import { StoryFn } from "@storybook/react";
import { SWRConfig, type Middleware } from "swr";

const savedUnitsMiddleware: Middleware =
  (useSWRNext) => (key, fetcher, config) =>
    useSWRNext(
      key,
      fetcher,
      typeof key === "string" && key.startsWith("/api/educator/getSavedUnits/")
        ? { ...config, isPaused: () => true }
        : config,
    );

const config = {
  provider: () => new Map(),
  use: [savedUnitsMiddleware],
};

export default function SavedUnitsDecorator(Story: StoryFn) {
  return (
    <SWRConfig value={config}>
      <Story />
    </SWRConfig>
  );
}
