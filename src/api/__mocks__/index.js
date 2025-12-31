import { vi } from "vitest";

export const mockPosts = [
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
];

export const api = {
  auth: {
    login: vi.fn(),
  },
  posts: {
    create: vi.fn(),
    getAll: vi.fn(() => Promise.resolve(mockPosts)),
    getById: vi.fn(),
    edit: vi.fn(),
    delete: vi.fn(),
  },
  comments: {
    getAllByPostId: vi.fn(),
  },
};
