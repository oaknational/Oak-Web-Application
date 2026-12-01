import MediaClipDownloadCard from "./MediaClipDownloadCard";

import renderWithProviders from "@/__tests__/__helpers__/renderWithProviders";

const lessonResourceDownloadStarted = jest.fn();

jest.mock("@/context/Analytics/useAnalytics", () => ({
  __esModule: true,
  default: () => ({
    getSessionId: jest.fn(),
    track: {
      lessonResourceDownloadStarted: (...args: unknown[]) =>
        lessonResourceDownloadStarted(...args),
    },
  }),
}));

const render = renderWithProviders();
const lessonSlug = "therapiehunde-nouns-and-adjectives-with-prepositions";
const programmeSlug = "german-secondary-ks4";
const unitSlug = "people-and-lifestyle-das-schulleben";

describe("MediaClipDownloadCard", () => {
  it("should render correctly", () => {
    const { getByTestId, getByText } = render(
      <MediaClipDownloadCard
        lessonSlug={lessonSlug}
        programmeSlug={programmeSlug}
        unitSlug={unitSlug}
      />,
    );
    const card = getByTestId("media-clip-download-card");
    const button = getByText("Download audio clips (MP3)");
    const helpLink = getByText("How to embed audio clips");

    expect(card).toBeInTheDocument();
    expect(button).toBeInTheDocument();
    expect(helpLink).toBeInTheDocument();
  });

  it("should link to a help article", () => {
    const { getByText } = render(
      <MediaClipDownloadCard
        lessonSlug={lessonSlug}
        programmeSlug={programmeSlug}
        unitSlug={unitSlug}
      />,
    );
    const helpLink = getByText("How to embed audio clips");
    expect(helpLink).toBeInTheDocument();

    expect(helpLink.closest("a")).toHaveAttribute(
      "href",
      "https://support.thenational.academy/video-and-audio-clips",
    );
  });

  it("should link to the download page", () => {
    const { getByText } = render(
      <MediaClipDownloadCard
        lessonSlug={lessonSlug}
        programmeSlug={programmeSlug}
        unitSlug={unitSlug}
      />,
    );
    const downloadButton = getByText("Download audio clips (MP3)");
    expect(downloadButton.closest("a")).toHaveAttribute(
      "href",
      `/teachers/programmes/${programmeSlug}/units/${unitSlug}/lessons/${lessonSlug}/downloads?preselected=all`,
    );
  });

  it("should call lesson resource download started when download button is pressed", () => {
    const { getByText } = render(
      <MediaClipDownloadCard
        lessonSlug={lessonSlug}
        programmeSlug={programmeSlug}
        unitSlug={unitSlug}
      />,
    );
    const downloadButton = getByText("Download audio clips (MP3)");
    downloadButton.click();
    expect(lessonResourceDownloadStarted).toHaveBeenCalled();
  });
});
