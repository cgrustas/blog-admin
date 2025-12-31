import { test, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderAtRouteAuthenticated } from "./utils/testHelpers";
import { api, mockPosts } from "../src/api/index.js";
import userEvent from "@testing-library/user-event";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

test("calls the edit post API with the form data", async () => {
  const user = userEvent.setup();
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated("/");

  const articles = await screen.findAllByRole("article");
  const article = articles.find((a) =>
    within(a).queryByRole("heading", { name: "title1" })
  );

  const viewLink = within(article).getByRole("link", {
    name: /edit/i,
  });

  await user.click(viewLink);

  await user.type(screen.getByLabelText(/title/i), "-edited");
  await user.type(screen.getByLabelText(/content/i), "-edited");

  await user.click(screen.getByRole("button", { name: /save/i }));

  expect(api.posts.edit).toHaveBeenCalledWith("1", {
    title: "title1-edited",
    content: "content1-edited",
  });
});

test("redirects to homepage on a successful submission", async () => {
  const user = userEvent.setup();
  api.posts.edit.mockResolvedValue({});
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated(`/posts/1/edit`);

  await screen.findByLabelText(/title/i); // wait for form to load
  await user.type(screen.getByLabelText(/title/i), "-edited");
  await user.type(screen.getByLabelText(/content/i), "-edited");

  await user.click(screen.getByRole("button", { name: /save/i }));

  expect(screen.getByRole("heading", { name: /home/i })).toBeInTheDocument();
});
