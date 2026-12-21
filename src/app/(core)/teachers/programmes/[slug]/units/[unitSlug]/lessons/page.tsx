import { UnitView } from "./Components/UnitView";
import {
  getCachedUnitData,
  getUnitDownloadExistence,
  redirectUnitPageIfNeeded,
} from "./getCachedUnitData";

import withPageErrorHandling, {
  AppPageProps,
} from "@/hocs/withPageErrorHandling";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { getProgrammeStateForUnit } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";
import { getUnitDownloadFileId } from "@/utils/getUnitDownloadFileId";
import { RecordLastVisited } from "@/components/TeacherComponents/LastVisited/RecordLastVisited";

type LessonsPageParams = { slug: string; unitSlug: string };

export const dynamic = "force-static";

export { generateMetadata } from "./generateMetadata";

const InnerUnitPage = async (props: AppPageProps<LessonsPageParams>) => {
  const { slug: programmeSlug, unitSlug } = await props.params;

  await redirectUnitPageIfNeeded({ programmeSlug, unitSlug });

  const data = await getCachedUnitData(programmeSlug, unitSlug);

  const programmeState = getProgrammeStateForUnit(data);
  const unitDownloadExistence = await getUnitDownloadExistence(
    getUnitDownloadFileId(data.unitTitle, data.unitvariantId),
  );

  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={programmeState}
      accessLevel="unit"
    >
      <RecordLastVisited
        item={{
          type: "unit",
          programmeSlug: data.programmeSlug,
          unitSlug: data.unitSlug,
          unitTitle: data.unitTitle,
          subjectTitle: data.subjectTitle,
          keyStageTitle: data.keyStageTitle,
        }}
      />
      <UnitView {...data} unitDownloadExistence={unitDownloadExistence} />
    </TeacherBrowseAnalyticsStoreProvider>
  );
};

const UnitPage = withPageErrorHandling(InnerUnitPage, "unit-page::app");

export default UnitPage;
