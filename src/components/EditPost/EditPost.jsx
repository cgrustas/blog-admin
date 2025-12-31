import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api";
import PostForm from "../PostForm/PostForm";
import { useState, useEffect } from "react";

export default function EditPost() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [post, setPost] = useState();

  useEffect(() => {
    async function fetchPost() {
      setPost(await api.posts.getById(id));
    }

    fetchPost();
  }, [id]);

  if (!post) return <p>Loading...</p>;

  async function handleUpdate(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const content = formData.get("content");

    await api.posts.edit(id, {
      title,
      content,
    });
    navigate("/");
  }

  return (
    <PostForm
      title={post.title}
      content={post.content}
      onSubmit={handleUpdate}
    />
  );
}
