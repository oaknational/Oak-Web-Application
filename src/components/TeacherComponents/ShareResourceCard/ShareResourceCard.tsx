import { FC } from "react";
import { OakIconName, OakResourceCard } from "@oaknational/oak-components";
import styled from "styled-components";

import { CheckboxProps } from "@/components/SharedComponents/Checkbox/Checkbox";
import { getDownloadCardFieldErrorAriaProps } from "@/components/TeacherComponents/helpers/downloadAndShareHelpers/shareDownloadFormErrorIds";
import { LessonShareResourceData } from "@/node-lib/curriculum-api-2023/queries/lessonShare/lessonShare.schema";
import { getValidSubjectIconName } from "@/utils/getValidSubjectIconName";

export const CustomSizing = styled("div")<{
  $checked?: boolean;
  $useDownloadPageLayout?: boolean;
}>`
  input {
    border: ${(props) => (props.$checked ? "0" : "default")};
  }
`;

export type ResourceCardProps = Omit<CheckboxProps, "checked"> & {
  label: string;
  resourceType: LessonShareResourceData["type"];
  description: string;
  subjectIcon?: string;
  useDownloadPageLayout: boolean;
  asRadio?: boolean;
  checked?: boolean;
};

export const getActivityDownloadCardAriaLabel = (
  title: string,
  format: string,
) => `${title} ${format}`;

const RESOURCE_TYPE_ICON_MAP: Record<
  LessonShareResourceData["type"],
  OakIconName
> = {
  "starter-quiz": "quiz",
  "exit-quiz": "quiz",
  video: "video",
};

const ResourceCard: FC<ResourceCardProps> = (props) => {
  const {
    checked,
    onChange,
    id,
    name,
    label,
    description,
    onBlur,
    resourceType,
    subjectIcon,
    disabled,
    asRadio = false,
    useDownloadPageLayout = false,
    hasError = false,
  } = props;

  const iconName = subjectIcon
    ? getValidSubjectIconName(subjectIcon)
    : RESOURCE_TYPE_ICON_MAP[resourceType];

  return (
    <CustomSizing
      $checked={checked}
      $useDownloadPageLayout={useDownloadPageLayout}
    >
      <OakResourceCard
        id={id}
        data-testid="resourceCard"
        value={id}
        name={name}
        title={label}
        aria-label={getActivityDownloadCardAriaLabel(label, description)}
        {...getDownloadCardFieldErrorAriaProps(hasError)}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        onBlur={onBlur}
        isRadio={asRadio}
        description={description}
        iconName={iconName}
      />
    </CustomSizing>
  );
};

export default ResourceCard;
