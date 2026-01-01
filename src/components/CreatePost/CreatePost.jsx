import { useNavigate } from "react-router-dom";
import { api } from "../../api";
import PostForm from "../PostForm/PostForm";
import { useState } from "react";
export default function CreatePost() {
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  async function handleCreate(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const content = formData.get("content");

    try {
      await api.posts.create({
        title,
        content,
        isPublished: false,
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <p>Error: {error}</p>;
  return <PostForm onSubmit={handleCreate} />;
}
