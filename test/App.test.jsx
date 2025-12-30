import { describe, test, expect, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";

beforeEach(() => {
  localStorage.clear();
});

describe("user authentication", () => {
  test("unauthenticated users are redirected to login page", async () => {
    renderAtRoute("/");

    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });
});
