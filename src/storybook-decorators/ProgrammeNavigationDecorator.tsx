import { StoryFn } from "@storybook/react";
import { useMemo } from "react";

import { ProgrammeNavigationContext } from "@/app/(core)/teachers/programmes/ProgrammeNavigationProvider";

export default function ProgrammeNavigationDecorator(Story: StoryFn) {
  const value = useMemo(() => {
    return {
      setNavigationIntent: () => {},
      consumeNavigationIntent: () => null,
    };
  }, []);
  return (
    <ProgrammeNavigationContext.Provider value={value}>
      <Story />
    </ProgrammeNavigationContext.Provider>
  );
}
