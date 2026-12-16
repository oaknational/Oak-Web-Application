import { auth } from "@clerk/nextjs/server";

import errorReporter from "@/common-lib/error-reporter";
import { getUserListContent } from "@/node-lib/educator-api/queries/getUserListContent/getUserListContent";
import OakError from "@/errors/OakError";

const reportError = errorReporter("educatorApi");

export async function GET() {
  const { userId, getToken } = await auth();

  if (!userId) {
    return Response.json({}, { status: 401 });
  }

  try {
    const myLibraryData = await getUserListContent(getToken, userId);

    return Response.json(myLibraryData);
  } catch (err) {
    const error = new OakError({
      code: "educator-api/failed-to-get-saved-units",
      meta: {
        userId,
        error: err,
      },
    });
    void reportError(error);

    return Response.json({ error: JSON.stringify(err) }, { status: 500 });
  }
}
