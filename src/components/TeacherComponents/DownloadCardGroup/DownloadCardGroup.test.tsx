import React from "react";
import { screen } from "@testing-library/react";
import { useForm } from "react-hook-form";

import DownloadCardGroup, { DownloadCardGroupProps } from "./DownloadCardGroup";

import type { ResourceFormValues } from "@/components/TeacherComponents/types/downloadAndShare.types";
import lessonDownloadsFixtures from "@/node-lib/curriculum-api-2023/fixtures/lessonDownloads.fixture";
import renderWithTheme from "@/__tests__/__helpers__/renderWithTheme";

const ComponentWrapper = (props: {
  downloads: DownloadCardGroupProps["downloads"];
  fileSizes?: DownloadCardGroupProps["fileSizes"];
  hasError?: boolean;
}) => {
  const { control, trigger } = useForm<ResourceFormValues>();

  return (
    <DownloadCardGroup {...props} control={control} triggerForm={trigger} />
  );
};

describe("DownloadCardGroup", () => {
  it("should render", () => {
    renderWithTheme(
      <ComponentWrapper downloads={lessonDownloadsFixtures().downloads} />,
    );

    expect(screen.getByText("Exit quiz questions")).toBeInTheDocument();
    expect(screen.getByText("Exit quiz answers")).toBeInTheDocument();
  });

  it("handles no downloads gracefully", () => {
    renderWithTheme(<ComponentWrapper downloads={[]} />);

    expect(screen.queryByText("Exit quiz questions")).not.toBeInTheDocument();
    expect(screen.queryByText("Exit quiz answers")).not.toBeInTheDocument();
    expect(screen.queryByText("Presentation")).not.toBeInTheDocument();
  });

  it("shows clip count and total size for media clips", () => {
    renderWithTheme(
      <ComponentWrapper
        downloads={[
          {
            type: "cycle-1",
            label: "Pronouncing vowels",
            ext: "mp3",
            exists: true,
            forbidden: null,
            clipCount: 12,
            size: 1153434,
          },
          {
            type: "intro",
            label: "Keywords",
            ext: "mp3",
            exists: true,
            forbidden: null,
            clipCount: 1,
            size: 60416,
          },
        ]}
      />,
    );

    expect(screen.getByText("12 clips, 1.1 MB")).toBeInTheDocument();
    expect(screen.getByText("1 clip, 59 KB")).toBeInTheDocument();
    expect(screen.getAllByText("MP3")).toHaveLength(2);
  });

  it("shows file sizes from the downloads API when the download has no size", () => {
    renderWithTheme(
      <ComponentWrapper
        downloads={[
          {
            type: "presentation",
            label: "Lesson slides",
            ext: "pptx",
            exists: true,
            forbidden: null,
          },
        ]}
        fileSizes={{ presentation: "836 KB" }}
      />,
    );

    expect(screen.getByText("836 KB")).toBeInTheDocument();
    expect(screen.getByText("PPTX")).toBeInTheDocument();
  });
});
