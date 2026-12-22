import { leadershipTeamFixture } from "../meet-the-team.fixture";

import type { AboutUsMeetTheTeamPersonPageProps } from "@/pages/about-us/meet-the-team/[slug]";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import { portableTextFromString } from "@/__tests__/__helpers__/cms";

/*
 * Mirrors the live leadership profile page (first leadership team member, with
 * the operations director as both previous (board) and next (leadership)).
 * The person is named "Team Member" with a placeholder bio: never use real staff in fixtures.
 */
const [member, next] = leadershipTeamFixture;

export const meetTheTeamPersonPageFixture: AboutUsMeetTheTeamPersonPageProps = {
  topNav: topNavFixture,
  category: "Our leadership",
  navigation: {
    prevHref: `/about-us/meet-the-team/${next!.slug!.current}?section=board`,
    prevName: next!.name,
    nextHref: `/about-us/meet-the-team/${next!.slug!.current}?section=leadership`,
    nextName: next!.name,
  },
  pageData: {
    ...member!,
    bioPortableText: portableTextFromString(
      "Team Member is our Interim Chief Executive. Before joining Oak, they taught in secondary schools and went on to lead digital projects for a number of education organisations and charities.",
    ),
  },
};
