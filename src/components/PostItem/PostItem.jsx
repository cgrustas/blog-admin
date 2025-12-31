export default function PostItem({ post }) {
  return (
    <li>
      <article>
        <h2>{post.title}</h2>
        <time dateTime={post.createdAt.toISOString()}>
          {post.createdAt.toLocaleDateString()}
        </time>
      </article>
    </li>
  );
}
