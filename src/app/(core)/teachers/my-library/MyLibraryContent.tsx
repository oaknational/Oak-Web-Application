"use server";

import { MyLibraryView } from "./MyLibraryView";

import { GetToken } from "clerk";
import errorReporter from "@/common-lib/error-reporter";
import OakError from "@/errors/OakError";
import { getUserListContent } from "@/node-lib/educator-api/queries/getUserListContent/getUserListContent";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { UserlistContentApiResponse } from "@/node-lib/educator-api/queries/getUserListContent/getUserListContent.types";

const reportError = errorReporter("educatorApi");

interface MyLibraryContentProps {
  getToken: GetToken;
  userId: string;
}

export async function MyLibraryContent({
  getToken,
  userId,
}: Readonly<MyLibraryContentProps>) {
  let savedUnits: UserlistContentApiResponse | null = null;
  try {
    savedUnits = await getUserListContent(getToken, userId);
  } catch (err) {
    void reportError(
      new OakError({
        code: "educator-api/failed-to-get-saved-units",
        meta: { userId, error: err },
      }),
    );
  }

  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={null}
      accessLevel="my_library"
    >
      <MyLibraryView savedUnits={savedUnits} />
    </TeacherBrowseAnalyticsStoreProvider>
  );
}
