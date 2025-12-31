import { useNavigate } from "react-router-dom";
import { api } from "../../api";
import PostForm from "../PostForm/PostForm";

export default function CreatePost() {
  const navigate = useNavigate();

  async function handleCreate(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const content = formData.get("content");

    await api.posts.create({
      title,
      content,
      isPublished: false,
    });
    navigate("/");
  }

  return <PostForm onSubmit={handleCreate} />;
}
