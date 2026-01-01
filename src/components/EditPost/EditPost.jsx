import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api";
import PostForm from "../PostForm/PostForm";
import { useState, useEffect } from "react";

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

  if (error) return <p>Error: {error}</p>;
  if (!post) return <p>Loading...</p>;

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
    <PostForm
      title={post.title}
      content={post.content}
      onSubmit={handleUpdate}
    />
  );
}
