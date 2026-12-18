import { unstable_rethrow } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

import {
  getOakGoogleClassroomAddon,
  createClassroomErrorReporter,
  isOakGoogleClassroomException,
} from "@/node-lib/google-classroom";

const reportError = createClassroomErrorReporter("verify");

export async function GET(request: NextRequest) {
  try {
    const oakClassroomClient = getOakGoogleClassroomAddon(request);
    const accessToken = request.headers.get("Authorization");
    const session = request.headers.get("X-Oakgc-Session");

    if (!session || !accessToken) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const verifiedSession: {
      session: string;
      token: string;
      userProfilePicUrl?: string;
      loginHint?: string;
    } | null = await oakClassroomClient.verifyAuthSession(session, accessToken);

    const authenticated = !!verifiedSession;

    return NextResponse.json(
      {
        authenticated,
        session: verifiedSession?.session,
        token: verifiedSession?.token,
        userProfilePicUrl: verifiedSession?.userProfilePicUrl,
        loginHint: verifiedSession?.loginHint,
      },
      { status: authenticated ? 200 : 401 },
    );
  } catch (error) {
    // Next signals prerendering bail-outs (e.g. reading request.url) by throwing.
    // They are not failures, so pass them through without reporting.
    unstable_rethrow(error);
    if (isOakGoogleClassroomException(error)) {
      const errorObject = error.toObject();
      reportError(errorObject);
      return NextResponse.json(errorObject, { status: 401 });
    }

    reportError(error, {
      severity: "error",
    });

    return NextResponse.json(
      {
        authenticated: false,
        error: "Session verification failed",
      },
      { status: 401 },
    );
  }
}
