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

test("submitting edited comment calls API with updated content", async () => {
  const user = userEvent.setup();
  api.posts.getById.mockResolvedValue(mockPosts[0]);
  api.comments.edit.mockResolvedValue({
    content: "comment-content1-updated",
    ...mockPosts[0].comments[0],
  });

  renderAtRouteAuthenticated("/posts/1");

  const commentText = await screen.findByText("comment-content1");
  const commentArticle = commentText.closest("article");
  const editButton = within(commentArticle).getByRole("button", {
    name: /edit/i,
  });

  await user.click(editButton);

  const editTextarea = screen.getByDisplayValue("comment-content1");
  await user.type(editTextarea, "-updated");
  const editForm = editTextarea.closest("form");
  await user.click(within(editForm).getByRole("button", { name: /respond/i }));

  expect(api.comments.edit).toHaveBeenCalledWith("1", 1, {
    content: "comment-content1-updated",
  });
});
test("after submitting edit, comment form is replaced with comment display", async () => {
  const user = userEvent.setup();
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated("/posts/1");

  const commentText = await screen.findByText("comment-content1");
  const commentArticle = commentText.closest("article");
  const editButton = within(commentArticle).queryByRole("button", {
    name: /edit/i,
  });

  await user.click(editButton);

  const editTextarea = screen.getByDisplayValue("comment-content1");
  const editForm = editTextarea.closest("form");
  await user.click(within(editForm).getByRole("button", { name: /respond/i }));

  expect(
    screen.queryByDisplayValue("comment-content1")
  ).not.toBeInTheDocument();
  expect(screen.getByText("comment-content1")).toBeInTheDocument();
});
