export default function PostItem({ post, onPublishToggleClick }) {
  return (
    <li>
      <article>
        <h2>{post.title}</h2>
        <time dateTime={post.createdAt.toISOString()}>
          {post.createdAt.toLocaleDateString()}
        </time>
        <div>
          {post.isPublished ? (
            <button onClick={() => onPublishToggleClick(post.id)}>
              Unpublish
            </button>
          ) : (
            <button onClick={() => onPublishToggleClick(post.id)}>
              Publish
            </button>
          )}
        </div>
      </article>
    </li>
  );
}
