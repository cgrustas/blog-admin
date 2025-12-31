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
    api.posts.edit.mockResolvedValue({
      title: "title1",
      isPublished: true,
      createdAt: new Date(),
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
    api.posts.edit.mockResolvedValue({
      title: "title3",
      isPublished: false,
      createdAt: new Date(),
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

describe("creating posts", () => {
  test("new post link redirects user to a post form page", async () => {
    renderAtRouteAuthenticated("/");
    const createPostLink = screen.getByRole("link", { name: /write/i });
    const user = userEvent.setup();

    await user.click(createPostLink);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/content/i)).toBeInTheDocument();
  });
});

describe("deleting posts", () => {
  test("delete button removes post from post list", async () => {
    api.posts.delete.mockResolvedValue({});
    const user = userEvent.setup();

    renderAtRouteAuthenticated("/");

    const articles = await screen.findAllByRole("article");
    const article = articles.find((a) =>
      within(a).queryByRole("heading", { name: "title1" })
    );
    const deleteButton = within(article).getByRole("button", {
      name: /delete/i,
    });

    await user.click(deleteButton);

    expect(
      screen.queryByRole("heading", { name: "title1" })
    ).not.toBeInTheDocument();
  });
});
