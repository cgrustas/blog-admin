import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderAtRouteAuthenticated } from "./utils/testHelpers";
import { api, mockPosts } from "../src/api/index.js";
import userEvent from "@testing-library/user-event";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

test("post detail page displays comment username and content", async () => {
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated("/posts/1");
  const articles = await screen.findAllByRole("article");

  expect(
    await within(articles[0]).findByText("commenter1")
  ).toBeInTheDocument();
  expect(
    await within(articles[0]).findByText("comment-content1")
  ).toBeInTheDocument();
});

describe("creating comments", () => {
  test("add comment form adds a comment to post page", async () => {
    api.posts.getById.mockResolvedValue({
      id: 1,
      title: "title1",
      content: "content1",
      isPublished: false,
      createdAt: new Date(2001, 1, 1),
      comments: [],
      author: "author1",
      authorId: 1,
    });
    const user = userEvent.setup();

    renderAtRouteAuthenticated("/posts/1");

    await user.type(
      await screen.findByLabelText(/what are your thoughts/i),
      "my-thoughts"
    );

    const respondButton = screen.getByRole("button", { name: /respond/i });
    await user.click(respondButton);

    expect(api.comments.create).toHaveBeenCalledWith("1", {
      content: "my-thoughts",
    });
  });
});

test("delete button click removes comment from the list", async () => {
  const user = userEvent.setup();
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRouteAuthenticated("/posts/1");

  const commentText = await screen.findByText("comment-content1");
  const commentArticle = commentText.closest("article");
  const deleteButton = within(commentArticle).getByRole("button", {
    name: /delete/i,
  });

  await user.click(deleteButton);

  expect(screen.queryByText("comment-content1")).not.toBeInTheDocument();
});
