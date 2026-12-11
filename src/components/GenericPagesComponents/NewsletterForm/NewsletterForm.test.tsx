import userEvent from "@testing-library/user-event";
import { computeAccessibleDescription } from "dom-accessibility-api";

import NewsletterForm from "./NewsletterForm";

import renderWithProviders from "@/__tests__/__helpers__/renderWithProviders";
import OakError from "@/errors/OakError";
import waitForNextTick from "@/__tests__/__helpers__/waitForNextTick";

jest.setTimeout(10000);

const onSubmit = jest.fn();

const render = renderWithProviders();

describe("NewsletterForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  test("user can fill out and submit form with keyboard", async () => {
    render(<NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />);

    const user = userEvent.setup();

    // tab -> name
    await user.tab();
    await user.keyboard("a name");
    // tab -> email
    await user.tab();
    await user.keyboard("email@example.com");
    // tab => dropdown select
    await user.tab();
    const roleSelect = document.getElementById(
      "1-newsletter-signup-userrole",
    ) as HTMLSelectElement;
    await user.selectOptions(roleSelect, "Trainee teacher");

    await user.tab();
    await user.keyboard("{Enter}");

    // Hack
    await waitForNextTick(100);

    expect(onSubmit).toHaveBeenCalledWith({
      name: "a name",
      email: "email@example.com",
      userRole: "Trainee Teacher",
    });
  });
  test("role select has an accessible name", () => {
    const { getByRole } = render(<NewsletterForm id="1" onSubmit={onSubmit} />);

    expect(getByRole("combobox", { name: "Role" })).toBeInTheDocument();
  });
  test("form should have accessible name", () => {
    const { getByRole } = render(<NewsletterForm id="1" onSubmit={onSubmit} />);
    expect(
      getByRole("form", { name: "Newsletter signup" }),
    ).toBeInTheDocument();
  });

  test("should display error hint on submit if no name is entered", async () => {
    const { getByPlaceholderText, getByRole } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const input = getByPlaceholderText("Anna Smith");
    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    const user = userEvent.setup();
    await user.click(submit);

    // HACK: wait for next tick
    await waitForNextTick();

    const description = computeAccessibleDescription(input);
    expect(description).toBe("Error Enter a name");
  });
  test("should display error hint on submit if name more than 60 chars", async () => {
    const { getByPlaceholderText, getByRole } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const input = getByPlaceholderText("Anna Smith");
    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    const user = userEvent.setup();
    await user.click(input);
    await user.keyboard(
      "iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii",
    );
    await user.click(submit);

    // HACK: wait for next tick
    await waitForNextTick();

    const description = computeAccessibleDescription(input);
    expect(description).toBe(
      "Error Name must contain fewer than 60 characters",
    );
  });
  test("should display error hint on submit if no email is entered", async () => {
    const { getByPlaceholderText, getByRole } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const input = getByPlaceholderText("anna@amail.com");
    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    const user = userEvent.setup();
    await user.click(submit);

    // HACK: wait for next tick
    await waitForNextTick();

    const description = computeAccessibleDescription(input);
    expect(description).toBe("Error Enter an email");
  });
  test("should display error hint on submit email not formatted correctly", async () => {
    const { getByPlaceholderText, getByRole } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const input = getByPlaceholderText("anna@amail.com");
    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    const user = userEvent.setup();
    await user.click(input);
    await user.keyboard("not an email");
    await user.click(submit);

    // HACK: wait for next tick
    await waitForNextTick();

    const description = computeAccessibleDescription(input);
    expect(description).toBe("Error Enter a valid email");
  });
  test("form cannot be submitted if not complete", async () => {
    const onSubmit = jest.fn();
    const { getByRole, getByPlaceholderText } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const user = userEvent.setup();
    const email = getByPlaceholderText("anna@amail.com");

    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    await user.type(email, "joebloggs@example.com");

    await user.click(submit);

    expect(onSubmit).toHaveBeenCalledTimes(0);
  });
  test("onSubmit() should not be called if form invalid", async () => {
    const { getByRole } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    const user = userEvent.setup();
    await user.click(submit);

    expect(onSubmit).not.toHaveBeenCalled();
  });
  test("should display correct message if OakError thrown from onSubmit()", async () => {
    const onSubmit = () =>
      Promise.reject(new OakError({ code: "hubspot/invalid-email" }));
    const { getByRole, getByPlaceholderText } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const user = userEvent.setup();
    const name = getByPlaceholderText("Anna Smith");
    await user.type(name, "joe bloggs");
    const email = getByPlaceholderText("anna@amail.com");
    await user.type(email, "joebloggs@example.com");
    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    await user.click(submit);

    // HACK: wait for next tick
    await waitForNextTick();

    const error = getByRole("alert");
    expect(error).toHaveTextContent(
      "Thank you, that's been received, but please check as your email doesn't look quite right.",
    );
  });
  test("should display default message if no OakError", async () => {
    const onSubmit = () => Promise.reject();
    const { getByRole, getByPlaceholderText } = render(
      <NewsletterForm descriptionId="id1" id={"1"} onSubmit={onSubmit} />,
    );

    const user = userEvent.setup();
    const name = getByPlaceholderText("Anna Smith");
    await user.type(name, "joe bloggs");
    const email = getByPlaceholderText("anna@amail.com");
    await user.type(email, "joebloggs@example.com");
    const submit = getByRole("button", { name: "Sign up to the newsletter" });
    await user.click(submit);

    // HACK: wait for next tick
    await waitForNextTick();

    const error = getByRole("alert");
    expect(error).toHaveTextContent("An unknown error occurred");
  });
});
