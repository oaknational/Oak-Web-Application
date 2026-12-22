import { Meta, StoryObj } from "@storybook/nextjs";

import { ProgrammeView } from "./ProgrammeView";

import {
  scienceAQAProps,
  chemistryKS4AQAProps,
  historyPrimaryProps,
} from "@/fixtures/teachers/programme/programme";
import TeacherBrowseAnalyticsDecorator from "@/storybook-decorators/TeacherBrowseAnalyticsDecorator";
import BrowseFiltersDecorator from "@/storybook-decorators/BrowseFiltersDecorator";
import ProgrammeNavigationDecorator from "@/storybook-decorators/ProgrammeNavigationDecorator";
import {
  fullPageDecorators,
  fullPageParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: ProgrammeView,
  title: "Full Pages/Programme Page",
  decorators: [
    ...fullPageDecorators,
    BrowseFiltersDecorator,
    ProgrammeNavigationDecorator,
    TeacherBrowseAnalyticsDecorator,
  ],
  parameters: {
    ...fullPageParameters,
    nextjs: {
      appDirectory: true,
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof ProgrammeView>;

export default meta;

type Story = StoryObj<typeof ProgrammeView>;

export const BiologySecondaryAQA: Story = {
  args: scienceAQAProps,
  parameters: {
    browseFilters: {
      filters: {
        childSubjects: ["biology"],
        subjectCategories: ["biology"],
        tiers: ["higher"],
        years: ["7", "8", "9", "10", "11"],
        threads: [],
        pathways: [],
        keystages: [],
      },
    },
  },
};

export const ChemistryKS4AQA: Story = {
  args: chemistryKS4AQAProps,
  parameters: {
    browseFilters: {
      filters: {
        childSubjects: ["chemistry"],
        subjectCategories: ["chemistry"],
        tiers: ["foundation"],
        years: ["10", "11"],
        threads: [],
        pathways: [],
        keystages: ["ks4"],
      },
    },
  } satisfies FullPageParameters,
};

export const HistoryPrimary: Story = {
  args: historyPrimaryProps,
  parameters: {
    browseFilters: {
      filters: {
        childSubjects: [],
        subjectCategories: [],
        tiers: [],
        years: ["1", "2", "3", "4", "5", "6"],
        threads: [],
        pathways: [],
        keystages: ["ks1", "ks2"],
      },
    },
  } satisfies FullPageParameters,
};
