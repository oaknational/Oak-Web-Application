import { auth } from "@clerk/nextjs/server";

import { getAuthenticatedEducatorApi } from "@/node-lib/educator-api";
import errorReporter from "@/common-lib/error-reporter";
import OakError from "@/errors/OakError";

const reportError = errorReporter("educatorApi");

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ programmeSlug: string; unitSlug: string }> },
) {
  const { userId, getToken, sessionClaims } = await auth();

  const { programmeSlug, unitSlug } = await params;
  const listTitle = "Saved content"; // default title TODO: customisable list titles

  if (!userId) {
    return new Response(null, { status: 401 });
  }

  if (!programmeSlug || !unitSlug) {
    return new Response("Bad request", { status: 400 });
  }

  try {
    const educatorApi = await getAuthenticatedEducatorApi(getToken);
    const { user } = await educatorApi.getUser({ userId });
    if (user.length === 0) {
      const sourceApp = sessionClaims?.sourceApp;
      await educatorApi.createUser({
        userId,
        sourceApp,
      });
    }
    await educatorApi.createUserListContent({
      userId,
      unitSlug,
      programmeSlug,
      listTitle,
    });

    return new Response(null, { status: 200 });
  } catch (err) {
    const error = new OakError({
      code: "educator-api/failed-to-save-unit",
      originalError: err,
      meta: {
        userId,
        unitSlug,
        programmeSlug,
      },
    });
    void reportError(error);
    return Response.json({ error: err }, { status: 500 });
  }
}
