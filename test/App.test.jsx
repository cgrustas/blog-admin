import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { RouterProvider } from "react-router-dom";
import { renderAtRoute } from "./utils/testHelpers";

vi.mock("../src/api/index.js");

beforeEach(() => {
  localStorage.clear();
});

describe("user authentication", () => {
  test("unauthenticated users are redirected to login page", async () => {
    renderAtRoute("/");

    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });
});
