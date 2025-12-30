import { test, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { api } from "../src/api/index.js";
import { renderAtRoute, fillAndSubmitLoginForm } from "./utils/testHelpers.jsx";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

test("login page renders a login form with a username and password", async () => {
  renderAtRoute("/login");

  expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});

test("valid form submission redirects user to homepage", async () => {
  renderAtRoute("/login");
  const user = userEvent.setup();
  api.auth.login.mockResolvedValue({ token: "fake-token" });
  await fillAndSubmitLoginForm(user);

  expect(screen.getByRole("heading", /home/i)).toBeInTheDocument();
});

test("form submission with invalid credentials displays an error message", async () => {
  renderAtRoute("/login");
  const user = userEvent.setup();
  api.auth.login.mockRejectedValue(new Error("error message"));
  await fillAndSubmitLoginForm(user);

  expect(screen.getByText(/error message/i)).toBeInTheDocument();
});
