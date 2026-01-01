import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderAtRoute, renderAtRouteAuthenticated } from "./utils/testHelpers";
import { api, mockPosts } from "../src/api";

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

vi.mock("../src/api/index.js");

describe("user authentication", () => {
  test("unauthenticated users are redirected to login page", async () => {
    renderAtRoute("/");

    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });
});

test("edit button is visible for comments by other users", async () => {
  // mockPosts[0].comments[0] has authorId: 5, different from logged-in user's id of 1
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated("/posts/1");

  const commentText = await screen.findByText("comment-content1");
  const commentArticle = commentText.closest("article");
  const editButton = within(commentArticle).getByRole("button", {
    name: /edit/i,
  });

  expect(editButton).toBeInTheDocument();
});

test("delete button is visible for comments by other users", async () => {
  // mockPosts[0].comments[0] has authorId: 5, different from logged-in user's id of 1
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated("/posts/1");

  const commentText = await screen.findByText("comment-content1");
  const commentArticle = commentText.closest("article");
  const deleteButton = within(commentArticle).getByRole("button", {
    name: /delete/i,
  });

  expect(deleteButton).toBeInTheDocument();
});
