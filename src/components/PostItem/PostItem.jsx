import { Link } from "react-router-dom";

export default function PostItem({
  post,
  onPublishToggleClick,
  onDeleteClick,
}) {
  return (
    <li>
      <article>
        <h2>{post.title}</h2>
        <time dateTime={post.createdAt.toISOString()}>
          {post.createdAt.toLocaleDateString()}
        </time>
        <div>
          <button onClick={() => onPublishToggleClick(post.id)}>
            {post.isPublished ? "Unpublish" : "Publish"}
          </button>
          <Link to={`/posts/${post.id}`}>View</Link>
          <Link to={`/posts/${post.id}/edit`}>edit</Link>
          <button onClick={() => onDeleteClick(post.id)}>Delete</button>
        </div>
      </article>
    </li>
  );
}
