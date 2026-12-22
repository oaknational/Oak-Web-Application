import type { Meta, StoryObj } from "@storybook/nextjs";

import {
  howToDesignAUnitOfStudyFixture,
  evolutionOfOakFixture,
  childrensMentalHealthWeekAssembly2022Fixture,
} from "./[blogSlug].fixture";

import BlogSinglePage, { BlogSinglePageProps } from "@/pages/blog/[blogSlug]";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: BlogSinglePage,
  title: "Full Pages/Blog/Blog post",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof BlogSinglePage>;

export default meta;

type Story = StoryObj<typeof meta>;

const routerFor = ({ blog }: BlogSinglePageProps): FullPageParameters => ({
  nextjs: {
    appDirectory: false,
    router: {
      pathname: "/blog/[blogSlug]",
      asPath: `/blog/${blog.slug}`,
      query: { blogSlug: blog.slug },
    },
  },
});

/** /blog/how-to-design-a-unit-of-study */
export const HowToDesignAUnitOfStudy: Story = {
  args: howToDesignAUnitOfStudyFixture,
  parameters: routerFor(howToDesignAUnitOfStudyFixture),
};

/** /blog/evolution-of-oak */
export const EvolutionOfOak: Story = {
  args: evolutionOfOakFixture,
  parameters: routerFor(evolutionOfOakFixture),
};

/** /blog/join-the-childrens-mental-health-week-assembly-2022 */
export const ChildrensMentalHealthWeekAssembly2022: Story = {
  args: childrensMentalHealthWeekAssembly2022Fixture,
  parameters: routerFor(childrensMentalHealthWeekAssembly2022Fixture),
};
