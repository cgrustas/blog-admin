import { useNavigate } from "react-router-dom";
import { api } from "../../api";
import PostForm from "../PostForm/PostForm";
import { useState } from "react";
import styles from "./CreatePost.module.css";

export default function CreatePost() {
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleCreate(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const content = formData.get("content");

    try {
      await api.posts.create(title, content, false);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1 className={styles.title}>New Post</h1>
      {error && <p className={styles.error}>{error}</p>}
      <PostForm onSubmit={handleCreate} />
    </div>
  );
}
