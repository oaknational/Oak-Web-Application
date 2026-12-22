import { Meta, StoryFn, StoryObj } from "@storybook/nextjs";

import SignInOrUpPage from "./page";

import {
  fullPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

/**
 * Clerk is aliased to src/storybook-mocks/clerk.tsx, whose <SignIn> renders
 * nothing, so the Clerk sign-in widget itself is not in these snapshots.
 * Everything Oak renders around it (layout, aside, banner, terms) is.
 */

const ClerkFormRenderedDecorator = (Story: StoryFn) => (
  <>
    <div hidden>
      <span className="cl-formButtonPrimary" />
    </div>
    <Story />
  </>
);

const meta = {
  component: SignInOrUpPage,
  title: "Full Pages/Sign in",
  decorators: fullPageDecorators,
  parameters: {
    ...appRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: true,
      navigation: { pathname: "/sign-in" },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof SignInOrUpPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [ClerkFormRenderedDecorator],
};

export const NoClerkForm: Story = {};
