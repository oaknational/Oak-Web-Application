import type { Meta, StoryObj } from "@storybook/nextjs";

import { webinarPageFixture } from "./[webinarSlug].fixture";

import WebinarSinglePage from "@/pages/webinars/[webinarSlug]";
import { LS_KEY_PAST_WEBINARS_UNLOCKED } from "@/config/localStorageKeys";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const { slug } = webinarPageFixture.webinar;

const meta = {
  component: WebinarSinglePage,
  title: "Full Pages/Webinars/Webinar",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/webinars/[webinarSlug]",
        asPath: `/webinars/${slug}`,
        query: { webinarSlug: slug },
      },
    },
  } satisfies FullPageParameters,
  // Past webinars are unlocked via localStorage once the registration form is
  // submitted. Clear it so the story always starts on the registration form.
  beforeEach: () => {
    window.localStorage.removeItem(LS_KEY_PAST_WEBINARS_UNLOCKED);
  },
  tags: ["!autodocs"],
} satisfies Meta<typeof WebinarSinglePage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: webinarPageFixture,
};
