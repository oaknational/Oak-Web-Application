import AppLayout from "../AppComponents/AppLayout";
import TeachersTab from "../GenericPagesComponents/TeachersTab";

import { HomePageLowerView } from "./HomePageLower/HomePageLower.view";

import TopBanner from "@/components/SharedComponents/TopBanner";
import { HomePageProps } from "@/pages";

export default function HomePageView({
  curriculumPhaseOptions,
  posts,
  topNav,
  pageData,
}: HomePageProps) {
  const {
    displayTopBanner,
    topBanner,
    campaignPromoBanner,
    testimonials,
    intro,
  } = pageData;
  return (
    <AppLayout
      seoProps={{
        title: "Free, time-saving teacher resources | Oak National Academy",
        description:
          "Explore our free, time-saving teacher resources from Oak National Academy. Browse and download worksheets, quizzes and slides from KS1 to KS4. ",
      }}
      $background={"bg-primary"}
      topNavProps={topNav}
    >
      {displayTopBanner && <TopBanner {...topBanner} />}
      <TeachersTab
        curriculumPhaseOptions={curriculumPhaseOptions}
        aria-current="page"
      />
      <HomePageLowerView
        campaignPromoBanner={campaignPromoBanner}
        posts={posts}
        testimonials={testimonials}
        introVideo={intro}
      />
    </AppLayout>
  );
}
