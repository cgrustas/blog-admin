import { useParams } from "react-router-dom";
import { api } from "../../api";
import { useState, useEffect } from "react";
import Comment from "../Comment/Comment";
import CommentForm from "../CommentForm/CommentForm";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [editingCommentId, setEditingCommentId] = useState(null);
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

  async function handleCreateComment(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const content = formData.get("content");

    try {
      const newComment = await api.comments.create(id, { content });
      const newPost = {
        ...post,
        comments: [...post.comments, newComment],
      };

      setPost(newPost);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEditComment(commentId) {
    setEditingCommentId(commentId);
  }

  async function handleEditSubmit(e, commentId) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const content = formData.get("content");

    try {
      const newComment = await api.comments.edit(id, commentId, { content });

      const newComments = post.comments.map((comment) =>
        comment.id === commentId ? newComment : comment
      );

      const newPost = {
        ...post,
        comments: newComments,
      };

      setPost(newPost);
      setEditingCommentId(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteComment(commentId) {
    try {
      await api.comments.delete(id, commentId);
      const newComments = post.comments.filter(
        (comment) => comment.id !== commentId
      );
      setPost({ ...post, comments: newComments });
    } catch (err) {
      setError(err.message);
    }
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
        <CommentForm onSubmit={(e) => handleCreateComment(e)} />
        {post.comments.map((comment) =>
          editingCommentId === comment.id ? (
            <CommentForm
              content={comment.content}
              key={comment.id}
              onSubmit={(e) => handleEditSubmit(e, comment.id)}
            />
          ) : (
            <Comment
              comment={comment}
              key={comment.id}
              onEditClick={handleEditComment}
              onDeleteClick={handleDeleteComment}
            />
          )
        )}
      </section>
    </div>
  );
}
