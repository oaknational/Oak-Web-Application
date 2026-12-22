import { useState, type ReactNode } from "react";
import { Meta, StoryObj } from "@storybook/nextjs";

import { UnitView } from "./UnitView";

import {
  artPrimaryUnitProps,
  combinedScienceTogglesUnitProps,
  historyOptionalityUnitProps,
  musicCopyrightUnitProps,
  spanishNullLessonsUnitProps,
  type UnitPageProps,
} from "@/fixtures/teachers/unit/unit";
import { NavigatedFrom } from "@/browser-lib/avo/Avo";
import { TeacherBrowseAnalyticsStoreContext } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { createTeacherBrowseAnalyticsStore } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsStore";
import { getProgrammeStateForUnit } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";
import { noopTrackingFns } from "@/storybook-decorators/AnalyticsDecorator";
import {
  coreLayoutPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const UnitAnalyticsStore = ({
  data,
  children,
}: {
  data: UnitPageProps;
  children: ReactNode;
}) => {
  const [store] = useState(() =>
    createTeacherBrowseAnalyticsStore({
      programmeState: getProgrammeStateForUnit(data),
      avo: { ...noopTrackingFns, NavigatedFrom },
      journeyId: null,
      accessLevel: "unit",
      posthogDistinctId: null,
    }),
  );
  return (
    <TeacherBrowseAnalyticsStoreContext.Provider value={store}>
      {children}
    </TeacherBrowseAnalyticsStoreContext.Provider>
  );
};

const unitNavigation = (props: UnitPageProps) => {
  const pathname = `/teachers/programmes/${props.programmeSlug}/units/${props.unitSlug}/lessons`;
  return {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname,
        segments: [
          ["slug", props.programmeSlug],
          ["unitSlug", props.unitSlug],
        ],
      },
    },
  } satisfies FullPageParameters;
};

const meta = {
  component: UnitView,
  title: "Full Pages/Unit Page",
  decorators: [
    (Story, { args }) => (
      <UnitAnalyticsStore key={args.programmeSlug + args.unitSlug} data={args}>
        <Story />
      </UnitAnalyticsStore>
    ),
    ...coreLayoutPageDecorators,
  ],
  parameters: {
    ...appRouterParameters,
    nextjs: { appDirectory: true },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof UnitView>;

export default meta;

type Story = StoryObj<typeof UnitView>;

export const PrimaryArt: Story = {
  args: artPrimaryUnitProps,
  parameters: unitNavigation(artPrimaryUnitProps),
};

export const TierAndSubjectToggles: Story = {
  args: combinedScienceTogglesUnitProps,
  parameters: unitNavigation(combinedScienceTogglesUnitProps),
};

export const UnitvariantUsesNullLessons: Story = {
  args: spanishNullLessonsUnitProps,
  parameters: unitNavigation(spanishNullLessonsUnitProps),
};

export const OptionalityUnit: Story = {
  args: historyOptionalityUnitProps,
  parameters: unitNavigation(historyOptionalityUnitProps),
};

export const CopyrightedContent: Story = {
  args: musicCopyrightUnitProps,
  parameters: {
    ...unitNavigation(musicCopyrightUnitProps),
    auth: { isSignedIn: false },
  } satisfies FullPageParameters,
};
