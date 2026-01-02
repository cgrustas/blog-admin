import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api";
import PostForm from "../PostForm/PostForm";
import { useState, useEffect } from "react";
import styles from "./EditPost.module.css";

export default function EditPost() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [post, setPost] = useState();
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        setPost(await api.posts.getById(id));
      } catch (err) {
        setError(err.message);
      }
    }

    fetchPost();
  }, [id]);

  if (error) return <p className={styles.error}>{error}</p>;
  if (!post) return <p className={styles.loading}>Loading...</p>;

  async function handleUpdate(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const content = formData.get("content");

    try {
      await api.posts.edit(id, {
        title,
        content,
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1 className={styles.title}>Edit Post</h1>
      <PostForm
        title={post.title}
        content={post.content}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
