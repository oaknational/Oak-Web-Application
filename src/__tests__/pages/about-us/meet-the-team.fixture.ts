import type { AboutUsMeetTheTeamPageProps } from "@/pages/about-us/meet-the-team";
import type { TeamMember } from "@/common-lib/cms-types/teamMember";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import {
  portableTextFromString,
  mockImageAsset,
} from "@/__tests__/__helpers__/cms";

export const exampleSocials: TeamMember["socials"] = {
  linkedinUrl: "https://www.linkedin.com/in/example",
  twitterUsername: "example",
};

export const teamMember = (
  slug: string,
  name: string,
  role: string,
  bio: string,
  socials: TeamMember["socials"] = null,
): TeamMember => ({
  id: `team-member-${slug}`,
  name,
  role,
  slug: { current: slug },
  // Sanity image ids cannot contain hyphens.
  image: mockImageAsset(slug.replace(/-/g, "")),
  bioPortableText: portableTextFromString(bio),
  socials,
});

export const leadershipTeamFixture: TeamMember[] = [
  teamMember(
    "team-member",
    "Team Member",
    "Interim Chief Executive",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    exampleSocials,
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Operations Director",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Education Director",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "School Support and External Relations Director",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    exampleSocials,
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Product Director",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Interim Engineering Director",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Chief of Staff",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of Curriculum Design",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of School Support",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of External Relations",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of Planning",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of People and Planning",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of Operations",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of Finance",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of Engineering",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of Product (Schools and Teachers)",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Head of Product (Ecosystem)",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "team-member",
    "Team Member",
    "Interim Head of Curriculum",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
];

export const boardMembersFixture: TeamMember[] = [
  teamMember(
    "board-member",
    "Board Member",
    "Chair",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Board member",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Board member",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Board member",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Board member",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Board member",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Board member",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Interim Chief Executive",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
  teamMember(
    "board-member",
    "Board Member",
    "Operations Director",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ),
];

export const meetTheTeamPageFixture: AboutUsMeetTheTeamPageProps = {
  topNav: topNavFixture,
  pageData: {
    header: {
      introText:
        "Learn more about the experts from across education, technology, school support and operations who make up our leadership team and board.",
      image: {
        ...mockImageAsset("image"),
        altText: null,
        isPresentational: true,
      },
    },
    ourLeadership: {
      textRaw: portableTextFromString(
        "Our leadership team brings together experts to deliver the best support to teachers and value for money for the public. Learn more about them below. ",
      ),
      leadershipTeam: leadershipTeamFixture,
    },
    ourBoard: {
      textRaw: portableTextFromString(
        "Our Board oversees all of our work at Oak National Academy. They provide strategic direction, enable us to deliver on our plans, scrutinise our work and safeguard our independence.",
      ),
      boardMembers: boardMembersFixture,
    },
    documents2: {
      files: [
        {
          title: "Impact evaluation of Oak: 2025/26",
          file: {
            asset: {
              extension: "pdf",
              size: 3574625,
              url: "https://cdn.sanity.io/files/p/d/impact-evaluation-of-oak-2025-26.pdf",
            },
          },
        },
        {
          title: "Board meeting minutes 11 June 2026",
          file: {
            asset: {
              extension: "pdf",
              size: 201832,
              url: "https://cdn.sanity.io/files/p/d/board-meeting-minutes-11-june-2026.pdf",
            },
          },
        },
        {
          title: "Board meeting minutes 19 February 2026",
          file: {
            asset: {
              extension: "pdf",
              size: 145205,
              url: "https://cdn.sanity.io/files/p/d/board-meeting-minutes-19-february-2026.pdf",
            },
          },
        },
        {
          title: "Board strategy meeting minutes 19 February 2026",
          file: {
            asset: {
              extension: "pdf",
              size: 122514,
              url: "https://cdn.sanity.io/files/p/d/board-strategy-meeting-minutes-19-february-2026.pdf",
            },
          },
        },
        {
          title: "Impact evaluation of Oak: 2024/25",
          file: {
            asset: {
              extension: "pdf",
              size: 1064639,
              url: "https://cdn.sanity.io/files/p/d/impact-evaluation-of-oak-2024-25.pdf",
            },
          },
        },
        {
          title: "Board meeting minutes 23 October 2025",
          file: {
            asset: {
              extension: "pdf",
              size: 132520,
              url: "https://cdn.sanity.io/files/p/d/board-meeting-minutes-23-october-2025.pdf",
            },
          },
        },
        {
          title: "Board minutes: 19 June 2025",
          file: {
            asset: {
              extension: "pdf",
              size: 168179,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-19-june-2025.pdf",
            },
          },
        },
        {
          title: "Board strategy day minutes: 18 March 2025",
          file: {
            asset: {
              extension: "pdf",
              size: 111146,
              url: "https://cdn.sanity.io/files/p/d/board-strategy-day-minutes-18-march-2025.pdf",
            },
          },
        },
        {
          title: "Board minutes: 27 February 2025",
          file: {
            asset: {
              extension: "pdf",
              size: 124028,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-27-february-2025.pdf",
            },
          },
        },
        {
          title: "Impact evaluation of Oak: 2023/24",
          file: {
            asset: {
              extension: "pdf",
              size: 1625001,
              url: "https://cdn.sanity.io/files/p/d/impact-evaluation-of-oak-2023-24.pdf",
            },
          },
        },
        {
          title: "Additional board minutes: 27 September 2024",
          file: {
            asset: {
              extension: "pdf",
              size: 84010,
              url: "https://cdn.sanity.io/files/p/d/additional-board-minutes-27-september-2024.pdf",
            },
          },
        },
        {
          title: "Board minutes: 17 October 2024",
          file: {
            asset: {
              extension: "pdf",
              size: 156541,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-17-october-2024.pdf",
            },
          },
        },
        {
          title: "Oak's annual plan: 2024/25",
          file: {
            asset: {
              extension: "pdf",
              size: 1403610,
              url: "https://cdn.sanity.io/files/p/d/oak-s-annual-plan-2024-25.pdf",
            },
          },
        },
        {
          title: "Board minutes: 6 June 2024",
          file: {
            asset: {
              extension: "pdf",
              size: 138466,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-6-june-2024.pdf",
            },
          },
        },
        {
          title: "Chair's letter: 2024/25",
          file: {
            asset: {
              extension: "pdf",
              size: 157505,
              url: "https://cdn.sanity.io/files/p/d/chair-s-letter-2024-25.pdf",
            },
          },
        },
        {
          title: "Oak's 2022-2025 strategy: April 2024 update",
          file: {
            asset: {
              extension: "pdf",
              size: 4920857,
              url: "https://cdn.sanity.io/files/p/d/oak-s-2022-2025-strategy-april-2024-update.pdf",
            },
          },
        },
        {
          title: "Board strategy day minutes: 29 February 2024",
          file: {
            asset: {
              extension: "pdf",
              size: 78773,
              url: "https://cdn.sanity.io/files/p/d/board-strategy-day-minutes-29-february-2024.pdf",
            },
          },
        },
        {
          title: "Board minutes: 29 February 2024",
          file: {
            asset: {
              extension: "pdf",
              size: 78773,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-29-february-2024.pdf",
            },
          },
        },
        {
          title: "Board minutes: 12 October 2023",
          file: {
            asset: {
              extension: "pdf",
              size: 99501,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-12-october-2023.pdf",
            },
          },
        },
        {
          title: "Board minutes: 8 June 2023",
          file: {
            asset: {
              extension: "pdf",
              size: 72297,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-8-june-2023.pdf",
            },
          },
        },
        {
          title: "Oak's annual plan: 2023/24",
          file: {
            asset: {
              extension: "pdf",
              size: 762936,
              url: "https://cdn.sanity.io/files/p/d/oak-s-annual-plan-2023-24.pdf",
            },
          },
        },
        {
          title: "Oak's 2022-2025 strategy: April 2023 update",
          file: {
            asset: {
              extension: "pdf",
              size: 6936754,
              url: "https://cdn.sanity.io/files/p/d/oak-s-2022-2025-strategy-april-2023-update.pdf",
            },
          },
        },
        {
          title: "Board strategy meeting minutes: 23 February 2023",
          file: {
            asset: {
              extension: "pdf",
              size: 63027,
              url: "https://cdn.sanity.io/files/p/d/board-strategy-meeting-minutes-23-february-2023.pdf",
            },
          },
        },
        {
          title: "Board minutes: 23 February 2023",
          file: {
            asset: {
              extension: "pdf",
              size: 63101,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-23-february-2023.pdf",
            },
          },
        },
        {
          title: "Impact evaluation of Oak: 2022/23",
          file: {
            asset: {
              extension: "pdf",
              size: 1071170,
              url: "https://cdn.sanity.io/files/p/d/impact-evaluation-of-oak-2022-23.pdf",
            },
          },
        },
        {
          title: "Board minutes: 1 November 2022",
          file: {
            asset: {
              extension: "pdf",
              size: 71840,
              url: "https://cdn.sanity.io/files/p/d/board-minutes-1-november-2022.pdf",
            },
          },
        },
        {
          title: "Chair's letter: 2022/24",
          file: {
            asset: {
              extension: "pdf",
              size: 189909,
              url: "https://cdn.sanity.io/files/p/d/chair-s-letter-2022-24.pdf",
            },
          },
        },
        {
          title: "Oak's Articles of Association",
          file: {
            asset: {
              extension: "pdf",
              size: 140929,
              url: "https://cdn.sanity.io/files/p/d/oak-s-articles-of-association.pdf",
            },
          },
        },
        {
          title: "Oak's framework agreement",
          file: {
            asset: {
              extension: "pdf",
              size: 284382,
              url: "https://cdn.sanity.io/files/p/d/oak-s-framework-agreement.pdf",
            },
          },
        },
        {
          title: "Impact evaluation of Oak: 2021/22",
          file: {
            asset: {
              extension: "pdf",
              size: 1120993,
              url: "https://cdn.sanity.io/files/p/d/impact-evaluation-of-oak-2021-22.pdf",
            },
          },
        },
        {
          title: "Impact evaluation of Oak: 2020/21",
          file: {
            asset: {
              extension: "pdf",
              size: 1032196,
              url: "https://cdn.sanity.io/files/p/d/impact-evaluation-of-oak-2020-21.pdf",
            },
          },
        },
      ],
    },
    governance2: {
      textRaw: portableTextFromString(
        "Oak National Academy is a limited company incorporated under the Companies Act 2006 in September 2022 and whose sole shareholder is the Secretary of State for Education. It is a non-departmental public body (NDPB) which was established to work with schools, teachers and the wider education system and has a framework agreement with the Department for Education.",
      ),
    },
    seo: null,
  },
};
