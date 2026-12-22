import {
  horizontalBlogsPreview,
  verticalBlogsPreview,
} from "./BlogsPreview.fixtures";
import { BlogsPreview } from "./BlogsPreview";

import { renderWithProvidersByName } from "@/__tests__/__helpers__/renderWithProviders";

const render = renderWithProvidersByName(["oakTheme"]);

describe("BlogsPreview", () => {
  it("should render the blogs preview", () => {
    const { baseElement, getAllByRole } = render(
      <BlogsPreview {...horizontalBlogsPreview} />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getAllByRole("listitem")).toHaveLength(3);
  });

  it("should render the vertical blogs preview", () => {
    const { baseElement, getAllByRole } = render(
      <BlogsPreview {...verticalBlogsPreview} />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getAllByRole("listitem")).toHaveLength(3);
  });
});
