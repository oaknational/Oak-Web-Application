import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";

import SearchFilters from "./SearchFilters";
import { searchFilters } from "./test-helpers";

import { trackSearchModified } from "@/app/(core)/teachers/search/helpers/index";
import renderWithTheme from "@/__tests__/__helpers__/renderWithTheme";

jest.mock("next/dist/client/router", () => require("next-router-mock"));

const props = searchFilters;
const mockSearchTerm = "macbeth";
const searchFilterModifiedMock = jest.fn();

describe("SearchFilters", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders all the key stage, year group, subject filters and search type filters", async () => {
    const { getAllByRole } = renderWithTheme(
      <SearchFilters
        contentTypeFilters={props.contentTypeFilters}
        subjectFilters={props.subjectFilters}
        keyStageFilters={props.keyStageFilters}
        examBoardFilters={props.examBoardFilters}
        yearGroupFilters={props.yearGroupFilters}
        trackSearchModified={trackSearchModified(
          mockSearchTerm,
          searchFilterModifiedMock,
        )}
      />,
    );
    const user = userEvent.setup();

    const subjectFilters = screen.getByRole("heading", { name: "Subjects" });
    await user.click(subjectFilters);
    const keystageFilters = screen.getByRole("heading", { name: "Key stages" });
    await user.click(keystageFilters);
    const examboardFilters = screen.getByRole("heading", {
      name: "Exam boards",
    });
    await user.click(examboardFilters);
    const yearFilters = screen.getByRole("heading", { name: "Years" });
    await user.click(yearFilters);

    const searchFilters = getAllByRole("checkbox");
    expect(searchFilters).toHaveLength(
      props.keyStageFilters.length +
        props.subjectFilters.length +
        props.examBoardFilters.length +
        props.yearGroupFilters.length,
    );
  });
  test("have correct a11y label", async () => {
    const { getByRole } = renderWithTheme(
      <SearchFilters
        contentTypeFilters={props.contentTypeFilters}
        subjectFilters={props.subjectFilters}
        keyStageFilters={props.keyStageFilters}
        examBoardFilters={props.examBoardFilters}
        yearGroupFilters={props.yearGroupFilters}
        trackSearchModified={trackSearchModified(
          mockSearchTerm,
          searchFilterModifiedMock,
        )}
      />,
    );
    const user = userEvent.setup();

    const subjectFilters = screen.getByRole("heading", { name: "Subjects" });
    await user.click(subjectFilters);
    const keystageFilters = screen.getByRole("heading", { name: "Key stages" });
    await user.click(keystageFilters);
    const examboardFilters = screen.getByRole("heading", {
      name: "Exam boards",
    });
    await user.click(examboardFilters);
    const yearFilters = screen.getByRole("heading", { name: "Years" });
    await user.click(yearFilters);

    const ks2Filter = getByRole("checkbox", {
      name: "Key stage 2 filter",
    });
    const mathsFilter = getByRole("checkbox", {
      name: "Maths filter",
    });
    const ocrFilter = getByRole("checkbox", {
      name: "OCR filter",
    });
    const yearGroup = getByRole("checkbox", {
      name: "Year 10 filter",
    });
    expect(mathsFilter).toBeInTheDocument();
    expect(ks2Filter).toBeInTheDocument();
    expect(ocrFilter).toBeInTheDocument();
    expect(yearGroup).toBeInTheDocument();
  });
  test("respect 'checked' attribute when filter active", async () => {
    const { getByRole } = renderWithTheme(
      <SearchFilters
        contentTypeFilters={props.contentTypeFilters.map((filter) => ({
          ...filter,
          checked: true,
        }))}
        keyStageFilters={props.keyStageFilters.map((filter) => ({
          ...filter,
          checked: true,
        }))}
        subjectFilters={props.subjectFilters.map((filter) => ({
          ...filter,
          checked: true,
        }))}
        examBoardFilters={props.examBoardFilters.map((filter) => ({
          ...filter,
          checked: true,
        }))}
        yearGroupFilters={props.yearGroupFilters.map((filter) => ({
          ...filter,
          checked: true,
        }))}
        trackSearchModified={trackSearchModified(
          mockSearchTerm,
          searchFilterModifiedMock,
        )}
      />,
    );

    const user = userEvent.setup();
    const subjectFilters = screen.getByRole("heading", { name: "Subjects" });
    await user.click(subjectFilters);
    const keystageFilters = screen.getByRole("heading", { name: "Key stages" });
    await user.click(keystageFilters);
    const examboardFilters = screen.getByRole("heading", {
      name: "Exam boards",
    });
    await user.click(examboardFilters);
    const yearFilters = screen.getByRole("heading", { name: "Years" });
    await user.click(yearFilters);

    const ks2Filter = getByRole("checkbox", {
      name: "Key stage 2 filter",
    });
    const mathsFilter = getByRole("checkbox", {
      name: "Maths filter",
    });
    const examBoardFilter = getByRole("checkbox", {
      name: "OCR filter",
    });
    const yearGroup = getByRole("checkbox", {
      name: "Year 10 filter",
    });
    expect(ks2Filter).toHaveAttribute("checked");
    expect(mathsFilter).toHaveAttribute("checked");
    expect(examBoardFilter).toHaveAttribute("checked");
    expect(yearGroup).toHaveAttribute("checked");
  });
  test("respect 'checked' attribute when filter not active", async () => {
    const { getByRole } = renderWithTheme(
      <SearchFilters
        contentTypeFilters={props.contentTypeFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        keyStageFilters={props.keyStageFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        subjectFilters={props.subjectFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        examBoardFilters={props.examBoardFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        yearGroupFilters={props.yearGroupFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        trackSearchModified={trackSearchModified(
          mockSearchTerm,
          searchFilterModifiedMock,
        )}
      />,
    );

    const user = userEvent.setup();
    const subjectFilters = screen.getByRole("heading", { name: "Subjects" });
    await user.click(subjectFilters);
    const keystageFilters = screen.getByRole("heading", { name: "Key stages" });
    await user.click(keystageFilters);
    const examboardFilters = screen.getByRole("heading", {
      name: "Exam boards",
    });
    await user.click(examboardFilters);
    const yearFilters = screen.getByRole("heading", { name: "Years" });
    await user.click(yearFilters);

    const ks2Filter = getByRole("checkbox", {
      name: "Key stage 2 filter",
    });
    const mathsFilter = getByRole("checkbox", {
      name: "Maths filter",
    });
    const examBoardFilter = getByRole("checkbox", {
      name: "OCR filter",
    });
    const yearGroupFilter = getByRole("checkbox", {
      name: "Year 11 filter",
    });

    expect(ks2Filter).not.toHaveAttribute("checked");
    expect(mathsFilter).not.toHaveAttribute("checked");
    expect(examBoardFilter).not.toHaveAttribute("checked");
    expect(yearGroupFilter).not.toHaveAttribute("checked");
  });
  test("onChange on click", async () => {
    const { getByRole } = renderWithTheme(
      <SearchFilters
        contentTypeFilters={props.contentTypeFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        keyStageFilters={props.keyStageFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        subjectFilters={props.subjectFilters.map((filter) => ({
          ...filter,
          checked: true,
        }))}
        examBoardFilters={props.examBoardFilters.map((filter) => ({
          ...filter,
          checked: false,
        }))}
        yearGroupFilters={props.yearGroupFilters.map((filter) => ({
          ...filter,
          checked: true,
        }))}
        trackSearchModified={trackSearchModified(
          mockSearchTerm,
          searchFilterModifiedMock,
        )}
      />,
    );

    const user = userEvent.setup();
    const subjectFilters = screen.getByRole("heading", { name: "Subjects" });
    await user.click(subjectFilters);
    const keystageFilters = screen.getByRole("heading", { name: "Key stages" });
    await user.click(keystageFilters);
    const examboardFilters = screen.getByRole("heading", {
      name: "Exam boards",
    });
    await user.click(examboardFilters);
    const yearFilters = screen.getByRole("heading", { name: "Years" });
    await user.click(yearFilters);

    const ks2Filter = getByRole("checkbox", {
      name: "Key stage 2 filter",
    });
    const mathsFilter = getByRole("checkbox", {
      name: "Maths filter",
    });
    const examBoardFilter = getByRole("checkbox", {
      name: "OCR filter",
    });
    const yearGroupFilter = getByRole("checkbox", {
      name: "Year 10 filter",
    });

    examBoardFilter.click();
    ks2Filter.click();
    mathsFilter.click();
    yearGroupFilter.click();

    expect(searchFilterModifiedMock).toHaveBeenCalledTimes(4);
  });
});
