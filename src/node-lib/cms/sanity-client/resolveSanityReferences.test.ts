import sanityGraphqlApi from "../../sanity-graphql";

import { resolveSanityReferences } from "./resolveSanityReferences";

jest.mock("../../sanity-graphql");

const mockSanityGraphqlApi = sanityGraphqlApi as jest.MockedObject<
  typeof sanityGraphqlApi
>;

const mockObjWithReferences = {
  foo: {
    bar: {
      post: { _type: "reference", _ref: "ref1", _key: "001" },
    },
  },
  baz: [
    {
      image: { _type: "reference", _ref: "ref2" },
    },
  ],
};

describe("resolveSanityReferences", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetModules();

    mockSanityGraphqlApi.portableTextReferences.mockResolvedValue({
      allDocument: [
        {
          contentType: "newsPost",
          _type: "newsPost",
          id: "ref2",
          slug: { current: "some-blog-post" },
        },
        {
          contentType: "sanity.imageAsset",
          _type: "sanity.imageAsset",
          id: "ref1",
          _id: "ref1",
          url: "https://example.com/foo.png",
        },
      ],
    });
  });

  it("merges each _ref object with the result of the query", async () => {
    const resolved = await resolveSanityReferences(mockObjWithReferences);
    expect(resolved.foo.bar.post).toMatchObject({
      contentType: "sanity.imageAsset",
      id: "ref1",
      url: "https://example.com/foo.png",
      _key: "001",
    });

    expect(resolved?.baz?.[0]?.image).toMatchObject({
      contentType: "newsPost",
      id: "ref2",
      slug: "some-blog-post",
    });
  });

  it("calls api.blogPortableTextReferences with each referenced ID", async () => {
    await resolveSanityReferences(mockObjWithReferences);

    expect(sanityGraphqlApi.portableTextReferences).toHaveBeenCalledWith({
      ids: ["ref1", "ref2"],
    });
  });
});

it("doesn't throw an error when it can't match refs to responses", async () => {
  const mockErrorCausingResponse = [
    {
      contentType: "homepage",
      _type: "homepage",
      id: "wont-be-found",
    },
  ];

  mockSanityGraphqlApi.portableTextReferences.mockResolvedValue({
    allDocument: mockErrorCausingResponse,
  });

  const output = await resolveSanityReferences(mockObjWithReferences);

  expect(output).toBeDefined();
});
