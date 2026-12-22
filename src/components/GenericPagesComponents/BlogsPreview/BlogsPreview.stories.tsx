import type { Meta, StoryObj } from "@storybook/react";

import type { BlogsPreviewProps } from "./BlogsPreview";
import {
  horizontalBlogsPreview,
  verticalBlogsPreview,
} from "./BlogsPreview.fixtures";

import { BlogsPreview } from ".";

const meta = {
  component: BlogsPreview,
  title: "GenericPagesComponents/BlogsPreview",
  tags: ["autodocs"],
} satisfies Meta<BlogsPreviewProps>;

export default meta;

export const Horizontal: StoryObj<BlogsPreviewProps> = {
  args: horizontalBlogsPreview,
};

export const Vertical: StoryObj<BlogsPreviewProps> = {
  args: verticalBlogsPreview,
};
