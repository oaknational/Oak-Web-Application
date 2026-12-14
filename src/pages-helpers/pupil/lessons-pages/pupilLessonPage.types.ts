import { LessonSection } from "@/components/PupilComponents/lessonSections";
import {
  AdditionalFile,
  LessonBrowseData,
  LessonContent,
} from "@/node-lib/curriculum-api-2023/queries/pupilLesson/pupilLesson.schema";
import type { PupilLessonSdkLesson } from "@/node-lib/curriculum-api-2023/queries/pupilLesson/pupilLessonSdkLesson";
import { LessonShareVariant } from "@/pages-helpers/pupil";

export type WorksheetInfo = {
  item: string;
  exists: boolean;
  fileSize: string | undefined;
  ext: string | undefined;
}[];

export type PupilLessonPageType = "preview" | "canonical" | "browse";

export type PupilLessonPageProps = {
  browseData: LessonBrowseData;
  lessonContent: LessonContent;
  /**
   * The lesson in the internal curriculum SDK's shape. Components that have
   * moved to it read from here and fall back to `lessonContent` when it is
   * null (SDK not configured, lesson missing there, or preview pages).
   */
  sdkLesson?: PupilLessonSdkLesson | null;
  hasWorksheet: boolean;
  backUrl?: string | null;
  initialSection: LessonSection;
  pageType: PupilLessonPageType;
  hasAdditionalFiles: boolean;
  additionalFiles: AdditionalFile[] | null;
  worksheetInfo: WorksheetInfo | null;
  variant: LessonShareVariant | null;
};
