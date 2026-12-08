import React, { ChangeEvent, FC } from "react";
import { Control, Controller } from "react-hook-form";
import {
  OakBox,
  OakFieldset,
  OakFlex,
  OakGrid,
  OakHeading,
  OakPromoTag,
} from "@oaknational/oak-components";

import type { ResourceFormValues } from "@/components/TeacherComponents/types/downloadAndShare.types";
import ResourceCard from "@/components/TeacherComponents/ResourceCard";
import { LessonDownloadsPageData } from "@/node-lib/curriculum-api-2023/queries/lessonDownloads/lessonDownloads.schema";
import { formatBytes } from "@/utils/formatBytes";
import { groupDownloadResources } from "@/components/TeacherComponents/helpers/downloadAndShareHelpers/groupResources";
import type { LessonDownloadFileSizes } from "@/components/TeacherComponents/hooks/downloadAndShareHooks/useLessonDownloadExistenceCheck";

type Download = LessonDownloadsPageData["downloads"][number];
type AdditionalFile = LessonDownloadsPageData["additionalFiles"][number];

export const getDownloadCardSubheading = (
  download: Download | AdditionalFile,
  fallbackFileSize?: string,
): string | undefined => {
  const fileSize = download.size
    ? formatBytes(download.size)
    : fallbackFileSize;
  const clipCount = "clipCount" in download ? download.clipCount : undefined;
  const clipLabel = clipCount === 1 ? "clip" : "clips";
  const clips = clipCount ? `${clipCount} ${clipLabel}` : undefined;

  return [clips, fileSize].filter(Boolean).join(", ") || undefined;
};

type DownloadCardProps = {
  control: Control<ResourceFormValues>;
  download: Download | AdditionalFile;
  downloadType: string;
  fileSize?: string;
  triggerForm: () => void;
  hasError: boolean;
};
const DownloadCard: FC<DownloadCardProps> = ({
  control,
  download,
  downloadType,
  fileSize,
  triggerForm,
  hasError,
}) => {
  return (
    <Controller
      control={control}
      name="resources"
      defaultValue={[]}
      render={({ field: { value: fieldValue, onChange, name, onBlur } }) => {
        const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
          if (e.target.checked) {
            onChange([...fieldValue, downloadType]);
          } else {
            onChange(fieldValue.filter((val) => val !== downloadType));
          }
          // Trigger the form to reevaluate errors
          triggerForm();
        };

        const description = download.ext.toUpperCase();
        const isEditable = ["docx", "pptx", "ppt", "doc"].includes(
          download.ext.toLowerCase(),
        );
        return (
          <ResourceCard
            id={downloadType}
            name={name}
            label={download.label}
            description={description}
            subheading={getDownloadCardSubheading(download, fileSize)}
            resourceType={download.type}
            onChange={onChangeHandler}
            checked={fieldValue.includes(downloadType)}
            onBlur={onBlur}
            hasError={hasError}
            data-testid={`download-card-${downloadType}`}
            useDownloadPageLayout
            isEditable={isEditable}
          />
        );
      }}
    />
  );
};

export type DownloadCardGroupProps = {
  downloads?: LessonDownloadsPageData["downloads"];
  additionalFiles?: LessonDownloadsPageData["additionalFiles"];
  fileSizes?: LessonDownloadFileSizes;
  control: Control<ResourceFormValues>;
  hasError?: boolean;
  triggerForm: () => void;
};
const DownloadCardGroup: FC<DownloadCardGroupProps> = ({
  downloads,
  additionalFiles,
  fileSizes,
  control,
  hasError = false,
  triggerForm,
}) => {
  const groupedDownloads = groupDownloadResources(downloads, additionalFiles);

  return Object.entries(groupedDownloads).map(([groupTitle, groupItems]) => {
    const filteredItems = groupItems.filter(
      (item) => item.exists && !item.forbidden,
    );

    return (
      <OakBox key={groupTitle} $mb={"spacing-24"}>
        <OakFieldset>
          <OakHeading
            as={"legend"}
            tag={"h3"}
            $font={"body-3"}
            $mb={"spacing-16"}
            $mt={"spacing-12"}
          >
            <OakFlex $gap={"spacing-12"}>
              {groupTitle} {groupTitle === "Audio clips" && <OakPromoTag />}
            </OakFlex>
          </OakHeading>
          <OakBox>
            <OakGrid
              $position="relative"
              $width="max-content"
              $gridTemplateColumns={["1fr", "1fr 1fr"]}
              $cg={"spacing-16"}
              $rg={"spacing-16"}
            >
              {filteredItems.map((download) => {
                const downloadType =
                  download.type === "additional-files"
                    ? `${download.type}-${download.assetId}`
                    : download.type;
                return (
                  <DownloadCard
                    key={downloadType}
                    control={control}
                    download={download}
                    downloadType={downloadType}
                    fileSize={fileSizes?.[download.type]}
                    triggerForm={triggerForm}
                    hasError={hasError}
                  />
                );
              })}
            </OakGrid>
          </OakBox>
        </OakFieldset>
      </OakBox>
    );
  });
};

export default DownloadCardGroup;
