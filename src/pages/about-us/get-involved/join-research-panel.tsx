import { GetStaticProps, GetStaticPropsResult, NextPage } from "next";
import {
  OakFlex,
  OakHeading,
  OakPrimaryButton,
} from "@oaknational/oak-components";

import { getSeoProps } from "@/browser-lib/seo/getSeoProps";
import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import Layout from "@/components/AppComponents/AppLayout";
import { TopNavProps } from "@/components/AppComponents/TopNav/TopNav";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import CMSClient from "@/node-lib/cms";
import {
  JoinResearchPanelPage,
  JoinResearchPanelPageBlock,
  JoinResearchPanelPageBlockType,
} from "@/common-lib/cms-types";
import { AboutUsLayout } from "@/components/GenericPagesComponents/AboutUsLayout";
import JoinResearchPanelPageHeader from "@/components/GenericPagesComponents/JoinResearchPanelHeader";
import JoinResearchPanelPeople from "@/components/GenericPagesComponents/JoinResearchPanelPeople";
import ImageTextSplitSection from "@/components/GenericPagesComponents/ImageTextSplitSection";
import JoinResearchPanelJourney from "@/components/GenericPagesComponents/JoinResearchPanelJourney";
import FaqsSection from "@/components/GenericPagesComponents/FaqsSection";
import TrackScrolledTo from "@/components/SharedComponents/TrackScrolledTo";
import JoinResearchPanelCallout from "@/components/GenericPagesComponents/JoinResearchPanelCallout";
import { SerializedBlogPostPreview } from "@/common-lib/cms-types/blog";
import { BlogsPreview } from "@/components/GenericPagesComponents/BlogsPreview/BlogsPreview";
import { serializeDate } from "@/utils/serializeDate";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";
import { getLinkHref } from "@/utils/portableText/resolveInternalHref";
import getPageProps from "@/node-lib/getPageProps";

const pageComponents: {
  [K in JoinResearchPanelPageBlockType]: React.ComponentType<
    JoinResearchPanelPageBlock<K> & {
      blogs: SerializedBlogPostPreview[];
    }
  >;
} = {
  JoinResearchPanelPageHeader: JoinResearchPanelPageHeader,
  JoinResearchPanelPageCallout: JoinResearchPanelCallout,
  JoinResearchPanelPageInfo: ImageTextSplitSection,
  JoinResearchPanelPageJourney: JoinResearchPanelJourney,
  JoinResearchPanelPagePeople: JoinResearchPanelPeople,
  JoinResearchPanelPageBlogsPreview: ({ title, label, blogs }) => (
    <BlogsPreview
      title={title}
      label={label}
      blogs={blogs}
      blogPostCategorySlug="research-and-insights"
      backgroundColor="bg-decorative3-very-subdued"
    />
  ),
  JoinResearchPanelPageFaqs: (block) => (
    <>
      <TrackScrolledTo eventKey="join_research_panel_faqs" />
      <FaqsSection items={block.items} />
    </>
  ),
  JoinResearchPanelPageContactUs: (
    block: JoinResearchPanelPageBlock<"JoinResearchPanelPageContactUs">,
  ) => (
    <NewGutterMaxWidth>
      <OakFlex
        $flexDirection={"column"}
        $gap="spacing-32"
        $pb={["spacing-56", "spacing-80"]}
        $alignItems={"center"}
      >
        <OakHeading tag="h2" $font={["heading-5", "heading-4"]}>
          {block.title}
        </OakHeading>
        <OakPrimaryButton element="a" href={getLinkHref(block.button)}>
          {block.button.label}
        </OakPrimaryButton>
      </OakFlex>
    </NewGutterMaxWidth>
  ),
};

function renderBlock<K extends JoinResearchPanelPageBlockType>(
  block: JoinResearchPanelPageBlock<K>,
  blogs: SerializedBlogPostPreview[],
) {
  const Component: React.ComponentType<
    JoinResearchPanelPageBlock<K> & {
      blogs: SerializedBlogPostPreview[];
    }
  > = pageComponents[block.__typename];

  return <Component {...block} blogs={blogs} />;
}

export type AboutUsJoinResearchPanelPageProps = {
  pageData: Omit<JoinResearchPanelPage, "blogs"> & {
    blogs: SerializedBlogPostPreview[];
  };
  topNav: TopNavProps;
};

export const AboutUsJoinResearchPanel: NextPage<
  AboutUsJoinResearchPanelPageProps
> = ({ topNav, pageData }) => {
  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={null}
      accessLevel="homepage"
    >
      <Layout
        seoProps={getSeoProps({ title: "Join the research panel" })}
        $background={"bg-primary"}
        topNavProps={topNav}
      >
        <AboutUsLayout showNewsletter={false}>
          <OakFlex
            $flexDirection="column"
            $gap={["spacing-56", "spacing-80", "spacing-80"]}
          >
            {pageData.content.blocks.map((block, i) => {
              return (
                <div key={`${block.__typename}-${i}`}>
                  {renderBlock(block, pageData.blogs)}
                </div>
              );
            })}
          </OakFlex>
        </AboutUsLayout>
      </Layout>
    </TeacherBrowseAnalyticsStoreProvider>
  );
};

export const getStaticProps: GetStaticProps<
  AboutUsJoinResearchPanelPageProps
> = async (context) => {
  return getPageProps({
    page: "about-join-research-panel::getStaticProps",
    context,
    getProps: async () => {
      const isPreviewMode = context.preview === true;

      const pageData = await CMSClient.joinResearchPanelPage({
        previewMode: isPreviewMode,
        blogCategorySlug: "research-and-insights",
      });

      if (!pageData) {
        return { notFound: true };
      }

      const topNav = await curriculumApi2023.topNav();

      const results: GetStaticPropsResult<AboutUsJoinResearchPanelPageProps> = {
        props: {
          pageData: {
            ...pageData,
            blogs: pageData.blogs.map((blog) => serializeDate(blog)),
          },
          topNav,
        },
      };
      return results;
    },
  });
};

export default AboutUsJoinResearchPanel;
