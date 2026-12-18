import { auth } from "@clerk/nextjs/server";

import { getAuthenticatedEducatorApi } from "@/node-lib/educator-api";
import errorReporter from "@/common-lib/error-reporter";
import OakError from "@/errors/OakError";

const reportError = errorReporter("educatorApi");

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ programmeSlug: string; unitSlug: string }> },
) {
  const { userId, getToken } = await auth();
  const { programmeSlug, unitSlug } = await params;

  if (!userId) {
    return new Response(null, { status: 401 });
  }

  if (!programmeSlug || !unitSlug) {
    return new Response("Bad request", { status: 400 });
  }

  try {
    const educatorApi = await getAuthenticatedEducatorApi(getToken);
    await educatorApi.deleteUserListContent({
      userId,
      programmeSlug,
      unitSlug,
    });

    return new Response(null, { status: 200 });
  } catch (err) {
    const error = new OakError({
      code: "educator-api/failed-to-unsave-unit",
      originalError: err,
      meta: {
        userId,
        programmeSlug,
        unitSlug,
      },
    });
    void reportError(error);
    return Response.json({ error: err }, { status: 500 });
  }
}
