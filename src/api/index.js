const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export const api = {
  auth: {
    login: async (username, password) => {
      const res = await fetch(`${API_BASE}/tokens`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Login failed");
      }

      return res.json();
    },
  },
  posts: {
    getAll: async () => {
      const res = await fetch(`${API_BASE}/posts`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Post retrieval failed");
      }

      return res.json();
    },
    getById: async (id) => {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Post retrieval failed");
      }

      return res.json();
    },
    edit: async (id, editFields) => {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFields),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Post edit failed");
      }

      return res.json();
    },
    delete: async (id) => {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to delete post");
      }

      return res.json();
    },
  },
  comments: {
    create: async (postId, content) => {
      const res = await fetch(`${API_BASE}/posts/${postId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { content },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create comment");
      }

      return res.json();
    },
    edit: async (postId, commentId, content) => {
      const res = await fetch(`${API_BASE}/posts/${postId}/${commentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: { content },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to update comment");
      }

      return res.json();
    },
    delete: async (postId, commentId) => {
      const res = await fetch(`${API_BASE}/posts/${postId}/${commentId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to delete comment");
      }

      return res.json();
    },
  },
};
