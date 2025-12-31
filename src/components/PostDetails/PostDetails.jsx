import { useParams } from "react-router-dom";
import { api } from "../../api";
import { useState, useEffect } from "react";
import Comment from "../Comment/Comment";
import CommentForm from "../CommentForm/CommentForm";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      setPost(await api.posts.getById(id));
    }

    fetchPost();
  }, [id]);

  if (!post) return <p>Loading...</p>;

  async function handleCreateComment(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const content = formData.get("content");

    const newComment = await api.comments.create(id, { content });
    const newPost = {
      ...post,
      comments: [...post.comments, newComment],
    };

    setPost(newPost);
  }

  return (
    <div>
      <section>
        <h1>{post.title}</h1>
        <div>
          <span>{post.author.username}</span>
          <time dateTime={post.createdAt.toISOString()}>
            {post.createdAt.toLocaleDateString()}
          </time>
          <span>{post.isPublished ? "Published" : "Unpublished"}</span>
        </div>
        <p>{post.content}</p>
      </section>
      <section>
        <CommentForm onSubmit={handleCreateComment} />
        {post.comments.map((comment) => (
          <Comment comment={comment} key={comment.id} />
        ))}
      </section>
    </div>
  );
}
