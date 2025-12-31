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
    update: async (id, updatedFields) => {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Post update failed");
      }

      return res.json();
    },
  },
};
