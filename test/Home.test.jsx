import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderAtRouteAuthenticated } from "./utils/testHelpers";
import { api } from "../src/api/index.js";
import userEvent from "@testing-library/user-event";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();

  api.posts.getAll.mockResolvedValue([
    {
      id: 1,
      title: "title1",
      content: "content1",
      isPublished: false,
      createdAt: new Date(2001, 1, 1),
      comments: [],
      author: "author1",
      authorId: 1,
    },
    {
      id: 2,
      title: "title2",
      content: "content2",
      isPublished: false,
      createdAt: new Date(2002, 2, 2),
      comments: [],
      author: "author2",
      authorId: 2,
    },
    {
      id: 3,
      title: "title3",
      content: "content3",
      isPublished: true,
      createdAt: new Date(2003, 3, 3),
      comments: [],
      author: "author3",
      authorId: 3,
    },
  ]);
});

describe("viewing post lists", () => {
  test("posts are listed from newest to oldest", async () => {
    renderAtRouteAuthenticated("/");
    const user = userEvent.setup();
    await user.click(screen.getByRole("link", { name: /all posts/i }));

    const articles = screen.getAllByRole("article");
    expect(within(articles[0]).getByText("title3")).toBeInTheDocument();
    expect(within(articles[1]).getByText("title2")).toBeInTheDocument();
    expect(within(articles[2]).getByText("title1")).toBeInTheDocument();
  });
  test("'all posts' link displays all posts", async () => {
    renderAtRouteAuthenticated("/");
    const user = userEvent.setup();
    await user.click(screen.getByRole("link", { name: /all posts/i }));
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });
  test("unpublished link displays only unpublished posts", async () => {
    renderAtRouteAuthenticated("/");
    const user = userEvent.setup();
    await user.click(screen.getByRole("link", { name: /unpublished/i }));
    const articles = screen.getAllByRole("article");

    expect(articles).toHaveLength(2);
    expect(
      within(articles[0]).getByRole("heading", { name: "title2" })
    ).toBeInTheDocument();
    expect(
      within(articles[1]).getByRole("heading", { name: "title1" })
    ).toBeInTheDocument();
  });
  test("published link displays only published posts", async () => {
    renderAtRouteAuthenticated("/");
    const user = userEvent.setup();
    await user.click(screen.getByRole("link", { name: /^published/i }));
    const articles = screen.getAllByRole("article");

    expect(articles).toHaveLength(1);
    expect(
      within(articles[0]).getByRole("heading", { name: "title3" })
    ).toBeInTheDocument();
  });
});

describe("publishing/unpublishing posts", () => {
  test("publish button publishes posts", async () => {
    api.posts.update.mockResolvedValue({
      id: 1,
      title: "title1",
      content: "content1",
      isPublished: true,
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
    const publishButton = within(article).getByRole("button", {
      name: /publish/i,
    });

    await user.click(publishButton);

    await user.click(screen.getByRole("link", { name: /^published/i }));
    expect(screen.getByRole("heading", { name: "title1" })).toBeInTheDocument();
  });
  test("unpublish button unpublishes posts", async () => {
    api.posts.update.mockResolvedValue({
      id: 3,
      title: "title3",
      content: "content3",
      isPublished: false,
      createdAt: new Date(2003, 3, 3),
      comments: [],
      author: "author3",
      authorId: 3,
    });

    renderAtRouteAuthenticated("/");
    const user = userEvent.setup();
    const articles = await screen.findAllByRole("article");
    const article = articles.find((a) =>
      within(a).queryByRole("heading", { name: "title3" })
    );
    const unpublishButton = within(article).getByRole("button", {
      name: /unpublish/i,
    });

    await user.click(unpublishButton);

    await user.click(screen.getByRole("link", { name: /unpublished/i }));
    expect(screen.getByRole("heading", { name: "title3" })).toBeInTheDocument();
  });
});
