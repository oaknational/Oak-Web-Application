import { StoryFn, Meta, StoryObj } from "@storybook/nextjs";
import { expect } from "storybook/test";
import { OakGrid, OakGridArea } from "@oaknational/oak-components";

import Component from ".";

const meta = {
  component: Component,
  argTypes: {},
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
} satisfies Meta<typeof Component>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template: StoryFn<typeof Component> = (args) => (
  <OakGrid>
    <OakGridArea $colSpan={[12, 6]}>
      <Component {...args} />
    </OakGridArea>
  </OakGrid>
);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const NewsletterForm: Story = {
  render: Template,
  args: {
    id: "newsletter-form",
    descriptionId: "newsletter-form-description",
    onSubmit: async () => {
      await sleep(2000);
    },
  },
};

export const WithError: Story = {
  render: Template,

  parameters: {
    docs: {
      description: {
        story:
          "Fill out this form correctly and press submit to see the submission error.",
      },
    },
  },
  args: {
    id: "newsletter-form",
    descriptionId: "newsletter-form-description",
    onSubmit: async (data: { email: string }) => {
      await sleep(2000);
      if (data.email.includes("fishy")) {
        throw new Error(
          "Thank you, that's been received, but please check as your email doesn't look quite right.",
        );
      }
      throw new Error(
        "Sorry, we couldn't sign you up just now, try again later.",
      );
    },
  },
  play: async ({ canvas, userEvent }) => {
    const signupButton = canvas.getByRole("button", {
      name: /^sign up to the newsletter/i,
    });
    await userEvent.click(signupButton);
    await expect(await canvas.findByText(/^Enter a name/)).toBeVisible();
    await expect(await canvas.findByText(/^Enter an email/)).toBeVisible();
  },
};
