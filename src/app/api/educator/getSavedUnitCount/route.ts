import { auth } from "@clerk/nextjs/server";

import { getAuthenticatedEducatorApi } from "@/node-lib/educator-api";
import errorReporter from "@/common-lib/error-reporter";
import { getUserListContentCountResponse } from "@/node-lib/educator-api/queries/getUserListContentCount/getUserListContentCount.types";
import OakError from "@/errors/OakError";

const reportError = errorReporter("educatorApi");

export async function GET() {
  const { userId, getToken } = await auth();

  if (!userId) {
    return Response.json(0, { status: 401 });
  }

  try {
    const educatorApi = await getAuthenticatedEducatorApi(getToken);
    const result = await educatorApi.getUserListContentCount({
      userId,
    });

    const parsedResponse = getUserListContentCountResponse.parse(result);

    return Response.json(
      parsedResponse.content_lists_aggregate.aggregate.count,
    );
  } catch (err) {
    const error = new OakError({
      code: "educator-api/failed-to-get-saved-units",
      meta: { userId, error: err },
    });
    void reportError(error);
    return Response.json({ error: JSON.stringify(err) }, { status: 500 });
  }
}
