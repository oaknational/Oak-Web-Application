import { StoryFn } from "@storybook/react";
import { useMemo } from "react";

import { menuContext } from "@/context/Menu/MenuProvider";

export default function MenuDecorator(Story: StoryFn) {
  const value = useMemo(
    () => ({ open: false, openMenu: () => {}, closeMenu: () => {} }),
    [],
  );

  return (
    <menuContext.Provider value={value}>
      <Story />
    </menuContext.Provider>
  );
}
