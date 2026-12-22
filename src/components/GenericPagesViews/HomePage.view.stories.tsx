import type { Meta, StoryObj } from "@storybook/nextjs";
import { MemoryRouterProvider } from "next-router-mock/MemoryRouterProvider/next-13.5";
import { expect } from "storybook/test";

import { props as fixture } from "@/__tests__/pages/index.fixture";
import HomePageView from "@/components/GenericPagesViews/HomePage.view";
import AnalyticsDecorator from "@/storybook-decorators/AnalyticsDecorator";
import TeacherBrowseAnalyticsDecorator from "@/storybook-decorators/TeacherBrowseAnalyticsDecorator";
import NotificationsDecorator from "@/storybook-decorators/NotificationsDecorator";
import SaveCountDecorator from "@/storybook-decorators/SaveCountDecorator";
import CookieConsentDecorator from "@/storybook-decorators/CookieConsentDecorator";

const meta = {
  component: HomePageView,
  title: "Full Pages/Home Page",
  decorators: [
    AnalyticsDecorator,
    CookieConsentDecorator,
    NotificationsDecorator,
    SaveCountDecorator,
    (Story) => (
      <MemoryRouterProvider url="/">
        <Story />
      </MemoryRouterProvider>
    ),
    TeacherBrowseAnalyticsDecorator,
  ],
  parameters: {
    cookieConsent: {
      requiresInteraction: false,
    },
    nextjs: {
      appDirectory: true,
      router: { pathname: "/", asPath: "/" },
    },
    layout: "fullscreen",
  },
  tags: ["!autodocs"],
} satisfies Meta<typeof HomePageView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...fixture,
  },
  play: async ({ canvas, userEvent }) => {
    // Interact with the subject filter modal
    const subjectButton = canvas.getByRole("button", { name: /^Subject/ });
    await userEvent.click(subjectButton);
    await expect(
      await canvas.findByRole("radio", { name: "English" }),
    ).toBeVisible();
    const closeSubjectButton = canvas.getByTestId("close-modal-button");
    await userEvent.click(closeSubjectButton);

    // Interact with the school phase filter modal
    const phaseButton = canvas.getByRole("button", { name: /^School phase/ });
    await userEvent.click(phaseButton);
    await expect(
      await canvas.getByRole("radio", { name: /^Primary/ }),
    ).toBeVisible();
    await expect(
      await canvas.getByRole("radio", { name: /^Secondary/ }),
    ).toBeVisible();
    const closePhaseButton = canvas.getByTestId("close-modal-button");
    await userEvent.click(closePhaseButton);
  },
};
