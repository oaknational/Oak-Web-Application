import { fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  LessonOverviewVideo,
  LessonOverviewVideoProps,
} from "./LessonOverviewVideo";

import renderWithProviders, {
  allProviders,
  getMockedProviders,
} from "@/__tests__/__helpers__/renderWithProviders";

jest.mock("@/components/SharedComponents/VideoPlayer/VideoPlayer", () => ({
  __esModule: true,
  default: () => <video data-testid="video-element" />,
}));

const render = renderWithProviders();

describe("LessonOverviewVideo", () => {
  it.each([
    ["an array", ["test sentence 1", "test sentence 2"]],
    ["a string", "test sentence 1"],
  ])("server-renders a hidden transcript from %s", (_, transcriptSentences) => {
    const Providers = getMockedProviders(allProviders);
    const html = renderToStaticMarkup(
      <Providers>
        <LessonOverviewVideo
          video={null}
          title="title"
          transcriptSentences={transcriptSentences}
          signLanguageVideo={null}
          isLegacy
        />
      </Providers>,
    );
    const container = document.createElement("div");
    container.innerHTML = html;

    const transcript = container.querySelector("#transcript-viewer");
    expect(transcript).toHaveTextContent("test sentence 1");
    expect(transcript?.parentElement).toHaveAttribute("hidden");
    expect(
      container.querySelector('[aria-controls="transcript-viewer"]'),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("Renders the video player", () => {
    const props: LessonOverviewVideoProps = {
      video: "video",
      title: "title",
      transcriptSentences: ["test sentence 1", "test sentence 2"],
      signLanguageVideo: "signLanguageVideo",
      isLegacy: true,
    };
    const { getByTestId } = render(<LessonOverviewVideo {...props} />);
    expect(getByTestId("video-element")).toBeInTheDocument();
  });

  it("Renders the video transcript toggle when there is a transcript available", () => {
    const props: LessonOverviewVideoProps = {
      video: "video",
      title: "title",
      transcriptSentences: ["test sentence 1", "test sentence 2"],
      signLanguageVideo: "signLanguageVideo",
      isLegacy: true,
    };
    const { getByText } = render(<LessonOverviewVideo {...props} />);
    expect(getByText("Show transcript")).toBeInTheDocument();
  });

  it("Does not render the video transcript toggle when there is no transcript available", () => {
    const props: LessonOverviewVideoProps = {
      video: "video",
      title: "title",
      signLanguageVideo: "signLanguageVideo",
      isLegacy: true,
    };
    const { getByText } = render(<LessonOverviewVideo {...props} />);
    expect(() => getByText("Show transcript")).toThrow();
  });

  it("shows and hides the transcript when the toggle is clicked", async () => {
    const props: LessonOverviewVideoProps = {
      video: "video",
      title: "title",
      transcriptSentences: ["test sentence 1", "test sentence 2"],
      signLanguageVideo: "signLanguageVideo",
      isLegacy: true,
    };
    const { getByText, getByRole } = render(<LessonOverviewVideo {...props} />);
    const transcript = getByText("test sentence 1");

    expect(transcript).not.toBeVisible();
    expect(getByRole("button", { name: "Show transcript" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );

    await fireEvent.click(getByText("Show transcript"));
    expect(transcript).toBeVisible();
    expect(getByRole("button", { name: "Hide transcript" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    await fireEvent.click(getByText("Hide transcript"));
    expect(transcript).not.toBeVisible();
  });

  it("Renders the signed video toggle when there is a signed video available", () => {
    const props: LessonOverviewVideoProps = {
      video: "video",
      title: "title",
      transcriptSentences: ["test sentence 1", "test sentence 2"],
      signLanguageVideo: "signLanguageVideo",
      isLegacy: true,
    };
    const { getByText } = render(<LessonOverviewVideo {...props} />);
    expect(getByText("Show sign language")).toBeInTheDocument();
  });

  it("does not render the signed video toggle when there is no signed video available", () => {
    const props: LessonOverviewVideoProps = {
      video: "video",
      title: "title",
      transcriptSentences: ["test sentence 1", "test sentence 2"],
      signLanguageVideo: null,
      isLegacy: true,
    };
    const { getByText } = render(<LessonOverviewVideo {...props} />);
    expect(() => getByText("Show sign language")).toThrow();
  });
});
