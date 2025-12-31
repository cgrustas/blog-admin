import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderAtRouteAuthenticated } from "./utils/testHelpers";
import { api } from "../src/api/index.js";
import userEvent from "@testing-library/user-event";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

describe("viewing posts", () => {
  test("view link redirects to post page", async () => {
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

    renderAtRouteAuthenticated("/");
    const user = userEvent.setup();
    const articles = await screen.findAllByRole("article");
    const article = articles.find((a) =>
      within(a).queryByRole("heading", { name: "title1" })
    );
    const viewLink = within(article).getByRole("link", {
      name: /view/i,
    });

    expect(screen.queryByText("content1")).not.toBeInTheDocument();

    await user.click(viewLink);

    expect(screen.getByText("content1")).toBeInTheDocument();
  });
});
