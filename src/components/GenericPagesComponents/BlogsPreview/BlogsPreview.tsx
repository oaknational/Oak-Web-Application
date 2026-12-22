import {
  OakCard,
  OakFlex,
  OakGrid,
  OakGridArea,
  OakHeading,
  OakLink,
} from "@oaknational/oak-components";
import type { ComponentProps } from "react";

import { NewGutterMaxWidth } from "../NewGutterMaxWidth";

import { OakUiColorToken } from "@/__tests__/__helpers__/getOakUiColor";
import { BlogPostPreview } from "@/common-lib/cms-types/blog";
import { resolveOakHref } from "@/common-lib/urls";
import getProxiedSanityAssetUrl from "@/common-lib/urls/getProxiedSanityAssetUrl";
import formatDate from "@/utils/formatDate";

export type BlogsPreviewProps = {
  title: string;
  label: string;
  blogs: (Omit<BlogPostPreview, "date"> & { date: Date | string })[];
  blogPostCategorySlug?: string;
  backgroundColor?: OakUiColorToken;
  layout?: "horizontal" | "vertical";
};

type LayoutConfig = {
  colSpan: ComponentProps<typeof OakGridArea>["$colSpan"];
  colStart: ComponentProps<typeof OakGridArea>["$colStart"];
  flexDirection: ComponentProps<typeof OakFlex>["$flexDirection"];
  cardOrientation: ComponentProps<typeof OakCard>["cardOrientation"];
};

const layoutConfig = {
  vertical: {
    colSpan: [12, 10, 8],
    colStart: [1, 2, 3],
    flexDirection: "column",
    cardOrientation: ["column", "row", "row"],
  },
  horizontal: {
    colSpan: 12,
    colStart: 1,
    flexDirection: ["column", "row", "row"],
    cardOrientation: "column",
  },
} satisfies Record<NonNullable<BlogsPreviewProps["layout"]>, LayoutConfig>;

export function BlogsPreview({
  title,
  label,
  blogs,
  blogPostCategorySlug,
  backgroundColor,
  layout = "horizontal",
}: Readonly<BlogsPreviewProps>) {
  return (
    <NewGutterMaxWidth>
      <OakGrid>
        <OakGridArea
          $colSpan={layoutConfig[layout].colSpan}
          $colStart={layoutConfig[layout].colStart}
          $pa={"spacing-16"}
          $gap={"spacing-16"}
          $background={backgroundColor}
          $borderRadius={"border-radius-m2"}
        >
          <OakFlex
            $alignItems={["flex-start", "center"]}
            $justifyContent={"space-between"}
            $pt="spacing-16"
            $flexDirection={["column", "row"]}
            $gap="spacing-24"
          >
            <OakHeading tag="h2" $font={["heading-5", "heading-4"]}>
              {title}
            </OakHeading>
            <OakLink
              variant="secondary"
              href={resolveOakHref({
                page: "blog-index",
                categorySlug: blogPostCategorySlug,
              })}
              $font="heading-7"
              iconName="chevron-right"
              isTrailingIcon
            >
              {label}
            </OakLink>
          </OakFlex>
          <OakFlex
            as="ul"
            $flexDirection={layoutConfig[layout].flexDirection}
            $gap="spacing-16"
            $pa="spacing-0"
            $mt="spacing-8"
            $mb="spacing-0"
          >
            {blogs.map((blog) => (
              <OakFlex
                as="li"
                key={blog.slug}
                $flexDirection="column"
                $flexGrow="1"
                $flexBasis="spacing-0"
              >
                <OakCard
                  heading={blog.title}
                  subCopy={formatDate(blog.date)}
                  href={resolveOakHref({
                    page: "blog-single",
                    blogSlug: blog.slug,
                  })}
                  imageSrc={getProxiedSanityAssetUrl(
                    blog.mainImage?.asset?.url ?? "",
                  )}
                  aspectRatio="4/3"
                  cardOrientation={layoutConfig[layout].cardOrientation}
                />
              </OakFlex>
            ))}
          </OakFlex>
        </OakGridArea>
      </OakGrid>
    </NewGutterMaxWidth>
  );
}
