import { vi } from "vitest";

export const api = {
  auth: {
    login: vi.fn(),
  },
  posts: {
    getAll: vi.fn().mockResolvedValue([]),
    update: vi.fn(),
  },
};
