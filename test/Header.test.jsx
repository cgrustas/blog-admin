import { describe, test, expect, vi, beforeEach } from "vitest";
import { userEvent } from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { renderAtRoute, fillAndSubmitLoginForm } from "./utils/testHelpers.jsx";
import { api } from "../src/api/index";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

describe("user authentication", () => {
  test("logout button redirects to login page", async () => {
    renderAtRoute("/login");
    api.auth.login.mockResolvedValue({ token: "fake-token" });
    const user = userEvent.setup();
    await fillAndSubmitLoginForm(user);
    await user.click(screen.getByRole("button", { name: /log out/i }));

    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });
});
