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

test("edit button opens comment form and persists original content", async () => {
  const user = userEvent.setup();
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated("/posts/1");

  const commentText = await screen.findByText("comment-content1");
  const commentArticle = commentText.closest("article");
  const editButton = within(commentArticle).getByRole("button", {
    name: /edit/i,
  });

  await user.click(editButton);

  expect(screen.getByLabelText(/what are your thoughts/i)).toHaveValue(
    "comment-content1"
  );
});
