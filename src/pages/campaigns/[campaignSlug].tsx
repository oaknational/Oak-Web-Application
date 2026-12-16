import {
  GetStaticPathsResult,
  GetStaticProps,
  GetStaticPropsResult,
  NextPage,
} from "next";
import { OakFlex } from "@oaknational/oak-components";

import { getSeoProps } from "@/browser-lib/seo/getSeoProps";
import {
  CampaignContentType,
  CampaignPage,
} from "@/common-lib/cms-types/campaignPage";
import CMSClient from "@/node-lib/cms";
import getPageProps from "@/node-lib/getPageProps";
import curriculumApi2023, {
  KeyStagesData,
} from "@/node-lib/curriculum-api-2023";
import { CampaignPageHeader } from "@/components/GenericPagesComponents/CampaignPageHeader/CampaignPageHeader";
import { CampaignPageIntro } from "@/components/GenericPagesComponents/CampaignPageIntro/CampaignPageIntro";
import { CampaignPromoBanner } from "@/components/GenericPagesComponents/CampaignPromoBanner/CampaignPromoBanner";
import { CampaignVideoBanner } from "@/components/GenericPagesComponents/CampaignVideoBanner/CampaignVideoBanner";
import CampaignNewsletterSignup from "@/components/GenericPagesComponents/CampaignNewsletterSignup/CampaignNewsletterSignup";
import {
  shouldSkipInitialBuild,
  getFallbackBlockingConfig,
} from "@/node-lib/isr";
import { TopNavProps } from "@/components/AppComponents/TopNav/TopNav";
import AppLayout from "@/components/AppComponents/AppLayout";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { campaignTextStyles } from "@/components/GenericPagesComponents/CampaignTextStyles/campaignTextStyles";

export type CampaignSinglePageProps = {
  campaign: CampaignPage;
  keyStages: KeyStagesData;
  topNav: TopNavProps;
};

const CampaignSinglePage: NextPage<CampaignSinglePageProps> = (props) => {
  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={null}
      accessLevel="homepage"
    >
      <AppLayout
        topNavProps={props.topNav}
        seoProps={{
          ...getSeoProps({
            ...props.campaign.seo,
            title: props.campaign.seo?.title || props.campaign.title,
            description: props.campaign.seo?.description,
          }),
        }}
      >
        <OakFlex
          $alignItems="center"
          $flexDirection="column"
          $width="100%"
          $pv={"spacing-32"}
          $ph={["spacing-20", "spacing-20", "spacing-56"]}
        >
          <CampaignPageHeader campaignHeader={props.campaign.header} />
          {props.campaign.content.map((section: CampaignContentType) => {
            if (section.type === "CampaignIntro") {
              return (
                <CampaignPageIntro
                  textStyles={campaignTextStyles}
                  heading={section.headingPortableTextWithPromo}
                  body={section.bodyPortableTextWithPromo}
                  key={section.type}
                />
              );
            }
            if (section.type === "NewsletterSignUp") {
              return (
                <CampaignNewsletterSignup
                  textStyles={campaignTextStyles}
                  {...section}
                  key={section.type}
                />
              );
            }
            if (section.type === "CampaignPromoBanner") {
              const media = section.media[0];
              if (media)
                return (
                  <CampaignPromoBanner
                    textStyles={campaignTextStyles}
                    heading={section.headingPortableTextWithPromo}
                    body={section.bodyPortableTextWithPromo}
                    media={media}
                    key={section.type}
                    buttonCta={section.buttonCta}
                    buttonUrl={section.buttonUrl}
                  />
                );
            }
            if (section.type === "CampaignVideoBanner") {
              if (section.video) {
                return (
                  <CampaignVideoBanner
                    key={section.type}
                    textStyles={campaignTextStyles}
                    heading={section.headingPortableTextWithPromo}
                    subheading={section.subheadingPortableTextWithPromo}
                    video={section.video}
                  />
                );
              }
            }
          })}
        </OakFlex>
      </AppLayout>
    </TeacherBrowseAnalyticsStoreProvider>
  );
};

type URLParams = { campaignSlug: string };

export const getStaticPaths = async () => {
  if (shouldSkipInitialBuild) {
    return getFallbackBlockingConfig();
  }

  const campaignPages = await CMSClient.campaigns();

  const paths = campaignPages.map((campaign) => ({
    params: { campaignSlug: campaign.slug },
  }));

  const config: GetStaticPathsResult<URLParams> = {
    fallback: "blocking",
    paths,
  };
  return config;
};

export const getStaticProps: GetStaticProps<
  CampaignSinglePageProps,
  URLParams
> = async (context) => {
  return getPageProps({
    page: "campaign-single::getStaticProps",
    context,
    getProps: async () => {
      const campaignSlug = context.params?.campaignSlug as string;
      const isPreviewMode = context.preview === true;

      const campaignPageResult = await CMSClient.campaignPageBySlug(
        campaignSlug,
        {
          previewMode: isPreviewMode,
        },
      );

      const keyStages = await curriculumApi2023.keyStages();

      if (!campaignPageResult || !keyStages) {
        return {
          notFound: true,
        };
      }
      const topNav = await curriculumApi2023.topNav();
      const results: GetStaticPropsResult<CampaignSinglePageProps> = {
        props: {
          campaign: campaignPageResult,
          keyStages,
          topNav,
        },
      };
      return results;
    },
  });
};

export default CampaignSinglePage;
