const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export const api = {
  auth: {
    login: async (username, password) => {
      const res = await fetch(`${API_BASE}/tokens`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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
    create: async (title, content, isPublished) => {
      const res = await fetch(`${API_BASE}/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ title, content, isPublished }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create post");
      }

      return res.json();
    },
    getAll: async () => {
      const res = await fetch(`${API_BASE}/posts`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Post retrieval failed");
      }

      const data = await res.json();
      return data.posts.map((post) => ({
        ...post,
        createdAt: new Date(post.createdAt),
      }));
    },
    getById: async (id) => {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Post retrieval failed");
      }

      const data = await res.json();
      return {
        ...data.post,
        createdAt: new Date(data.post.createdAt),
        comments: data.post.comments.map((comment) => ({
          ...comment,
          createdAt: new Date(comment.createdAt),
        })),
      };
    },
    edit: async (id, editFields) => {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(editFields),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Post edit failed");
      }

      const data = await res.json();
      return {
        ...data.post,
        createdAt: new Date(data.post.createdAt),
      };
    },
    delete: async (id) => {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to delete post");
      }

      return;
    },
  },
  comments: {
    create: async (postId, content) => {
      const res = await fetch(`${API_BASE}/posts/${postId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(content),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create comment");
      }

      const data = await res.json();
      return {
        ...data.comment,
        createdAt: new Date(data.comment.createdAt),
      };
    },
    edit: async (postId, commentId, content) => {
      const res = await fetch(
        `${API_BASE}/posts/${postId}/comments/${commentId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(content),
        }
      );

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to update comment");
      }

      const data = await res.json();
      return {
        ...data.comment,
        createdAt: new Date(data.comment.createdAt),
      };
    },
    delete: async (postId, commentId) => {
      const res = await fetch(
        `${API_BASE}/posts/${postId}/comments/${commentId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to delete comment");
      }

      return;
    },
  },
};
