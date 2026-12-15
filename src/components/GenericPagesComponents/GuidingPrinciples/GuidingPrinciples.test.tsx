import { GuidingPrinciples } from "./";

import { renderWithProvidersByName } from "@/__tests__/__helpers__/renderWithProviders";

jest.mock("@/image-data", () => ({
  ...jest.requireActual("@/image-data"),
  getIllustrationAsset: (slug: string) =>
    slug === "curriculum-approach"
      ? {
          _id: "image-73a0714b6438ec67c40c0898e6d22db4ee3909cb-447x412-svg",
          url: "https://cdn.sanity.io/images/cuvjke51/feat-national-curriculum-insights/73a0714b6438ec67c40c0898e6d22db4ee3909cb-447x412.svg",
        }
      : jest.requireActual("@/image-data").getIllustrationAsset(slug),
}));

const render = renderWithProvidersByName(["oakTheme"]);

const testPrinciples = [
  { heading: "Principle 1", text: "Description 1" },
  { heading: "Principle 2", text: "Description 2" },
  { heading: "Principle 3", text: "Description 3" },
];

describe("GuidingPrinciples", () => {
  it("renders correctly", () => {
    const { baseElement, getByRole, getAllByRole } = render(
      <GuidingPrinciples
        $background="bg-primary"
        accentColor="bg-decorative4-subdued"
        principles={testPrinciples}
        title="TEST_TITLE"
        text="TEST_TEXT"
      />,
    );
    expect(baseElement).toMatchSnapshot();

    expect(getByRole("heading", { level: 2 })).toHaveTextContent("TEST_TITLE");

    const headingEls = getAllByRole("heading", { level: 3 });
    expect(headingEls).toHaveLength(3);
  });

  it("renders nothing when principles is an empty array", () => {
    const { container } = render(
      <GuidingPrinciples
        $background="bg-primary"
        accentColor="bg-decorative4-subdued"
        principles={[]}
        title="TEST_TITLE"
        text="TEST_TEXT"
      />,
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders OakImage when imageUrl is provided from CMS", () => {
    const { baseElement } = render(
      <GuidingPrinciples
        $background="bg-primary"
        accentColor="bg-decorative4-subdued"
        principles={testPrinciples}
        imageUrl="https://cdn.sanity.io/images/test.png"
        imageAlt="CMS image"
        title="TEST_TITLE"
        text="TEST_TEXT"
      />,
    );
    const img = baseElement.querySelector("img");
    expect(img).toHaveAttribute(
      "src",
      expect.stringContaining("cdn.sanity.io"),
    );
    expect(img).toHaveAttribute("alt", "CMS image");
  });
});
