import { SubjectPageHeader } from ".";

import renderWithProviders from "@/__tests__/__helpers__/renderWithProviders";
import { portableTextFromString } from "@/__tests__/__helpers__/cms";

const render = renderWithProviders();

describe("SubjectPageHeader", () => {
  test("renders correctly", () => {
    const { container, getByRole } = render(
      <SubjectPageHeader
        title={"Maths"}
        bodyRaw={portableTextFromString("TEST_BODY")}
        video={{
          title: "TEST",
          transcript: [],
          video: {
            asset: {
              assetId: "1I9BoBJnlvgYlaLUv438EzLAEcyvsR01wnAyaGhhFmhA",
              playbackId: "H7bRJNoM1QuCn6LPM2UYlwAkc00yd02x9NCtsGyJ9i8Jc",
              thumbTime: null,
            },
          },
        }}
        videoDescription={"TEST_VIDEO_DESCRIPTION"}
        keyStages={"Key stages 1-4"}
      />,
    );
    expect(container).toMatchSnapshot();
    expect(getByRole("heading", { level: 1 })).toHaveTextContent("Maths");
    expect(container).toHaveTextContent(/TEST_BODY/);
    expect(container).toHaveTextContent(/Key stages 1-4/);
    expect(container).toHaveTextContent(/TEST_VIDEO_DESCRIPTION/);
  });
});
