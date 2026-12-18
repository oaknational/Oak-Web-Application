import { auth } from "@clerk/nextjs/server";

import { getAuthenticatedEducatorApi } from "@/node-lib/educator-api";
import { getUserContentResponse } from "@/node-lib/educator-api/queries/getUserContent/getUserContent.types";
import errorReporter from "@/common-lib/error-reporter";
import OakError from "@/errors/OakError";

const reportError = errorReporter("educatorApi");

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ programmeSlug: string }> },
) {
  const { userId, getToken } = await auth();
  const { programmeSlug } = await params;

  if (!userId) {
    return Response.json([], { status: 401 });
  }
  if (!programmeSlug) {
    return new Response("Bad request", { status: 400 });
  }

  try {
    const educatorApi = await getAuthenticatedEducatorApi(getToken);
    const result = await educatorApi.getUserContent({
      userId,
      programmeSlug,
    });
    const parsedUnits = getUserContentResponse.parse(result);

    if (parsedUnits.users_content.length === 0) {
      return Response.json([]);
    }
    const units = parsedUnits.users_content
      .map((unit) => unit.users_content_lists?.content.unit_slug)
      .filter((unit) => !!unit);

    return Response.json(units);
  } catch (err) {
    const error = new OakError({
      code: "educator-api/failed-to-get-saved-units",
      meta: {
        userId,
        programmeSlug,
        error: err,
      },
    });
    void reportError(error);
    return Response.json({ error: JSON.stringify(err) }, { status: 500 });
  }
}
