import type { Meta, StoryObj } from "@storybook/nextjs";

import { contactUsPageFixture } from "./contact-us.fixture";

import ContactUs from "@/pages/contact-us";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: ContactUs,
  title: "Full Pages/Contact us",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: { pathname: "/contact-us", asPath: "/contact-us" },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof ContactUs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: contactUsPageFixture,
};
