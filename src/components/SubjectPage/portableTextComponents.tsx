import type { PortableTextComponents } from "@portabletext/react";
import { OakP } from "@oaknational/oak-components";

export const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <OakP $font={["body-2", "body-1"]}>{children}</OakP>
    ),
  },
};
