import { render, screen } from "@testing-library/react";
import { createMemoryRouter } from "react-router-dom";
import routes from "../../src/routes";
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "../../src/context/AuthProvider.jsx";

export function renderAtRoute(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
  return router;
}

export function renderAtRouteAuthenticated(path) {
  localStorage.setItem("token", "fake-token");
  return renderAtRoute(path);
}

export async function fillAndSubmitLoginForm(
  user,
  username = "testuser",
  password = "password123"
) {
  await user.type(screen.getByLabelText(/username/i), username);
  await user.type(screen.getByLabelText(/password/i), password);
  await user.click(screen.getByRole("button", { name: /log in/i }));
}
