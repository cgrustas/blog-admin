import { test, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRouteAuthenticated } from "./utils/testHelpers";
import { api } from "../src/api/index.js";
import userEvent from "@testing-library/user-event";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

test("calls the create post API with the form data", async () => {
  const user = userEvent.setup();
  renderAtRouteAuthenticated("/posts/new");

  await user.type(screen.getByLabelText(/title/i), "test-title");
  await user.type(screen.getByLabelText(/content/i), "test-content");

  await user.click(screen.getByRole("button", { name: /save/i }));

  expect(api.posts.create).toHaveBeenCalledWith({
    title: "test-title",
    content: "test-content",
    isPublished: false,
  });
});

test("redirects to homepage on a successful submission", async () => {
  const user = userEvent.setup();
  api.posts.create.mockResolvedValue({});

  renderAtRouteAuthenticated("/posts/new");

  await user.type(screen.getByLabelText(/title/i), "test-title");
  await user.type(screen.getByLabelText(/content/i), "test-content");

  await user.click(screen.getByRole("button", { name: /save/i }));

  expect(screen.getByRole("heading", { name: /home/i })).toBeInTheDocument();
});
