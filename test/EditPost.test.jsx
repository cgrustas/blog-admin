import { test, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderAtRouteAuthenticated } from "./utils/testHelpers";
import { api } from "../src/api/index.js";
import userEvent from "@testing-library/user-event";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

test("calls the update post API with the form data", async () => {
  const user = userEvent.setup();
  renderAtRouteAuthenticated("/");

  const articles = await screen.findAllByRole("article");
  const article = articles.find((a) =>
    within(a).queryByRole("heading", { name: "title1" })
  );

  const viewLink = within(article).getByRole("link", {
    name: /view/i,
  });

  await user.click(viewLink);

  await user.type(screen.getByLabelText(/title/i), "-updated");
  await user.type(screen.getByLabelText(/content/i), "-updated");

  await user.click(screen.getByRole("button", { name: /save/i }));

  expect(api.posts.update).toHaveBeenCalledWith({
    title: "title1-updated",
    content: "content1-updated",
  });
});

test("redirects to homepage on a successful submission", async () => {
  const user = userEvent.setup();
  api.posts.update.mockResolvedValue({});

  renderAtRouteAuthenticated(`/posts/1`);

  await screen.findByLabelText(/title/i); // wait for form to load
  await user.type(screen.getByLabelText(/title/i), "-updated");
  await user.type(screen.getByLabelText(/content/i), "-updated");

  await user.click(screen.getByRole("button", { name: /save/i }));

  expect(screen.getByRole("heading", { name: /home/i })).toBeInTheDocument();
});
