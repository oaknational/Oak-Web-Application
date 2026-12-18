"use client";

import { useMemo } from "react";

import MyLibrary from "@/components/TeacherViews/MyLibrary/MyLibrary";
import { buildCollectionData } from "@/node-lib/educator-api/helpers/saveUnits/buildCollectionData";
import { useGetEducatorData } from "@/node-lib/educator-api/helpers/useGetEducatorData";
import { UserlistContentApiResponse } from "@/node-lib/educator-api/queries/getUserListContent/getUserListContent.types";

export function MyLibraryView({
  savedUnits,
}: Readonly<{ savedUnits: UserlistContentApiResponse | null }>) {
  const { data, error } = useGetEducatorData<UserlistContentApiResponse>(
    "/api/educator/getSavedContentLists",
    { fallbackData: savedUnits ?? undefined },
  );

  if (!data && error) {
    // Throw to error boundary
    throw error;
  }

  const collectionData = useMemo(
    () => (data ? buildCollectionData(data) : null),
    [data],
  );

  return <MyLibrary collectionData={collectionData} />;
}
