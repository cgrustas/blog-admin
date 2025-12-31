export default function Comment({ comment }) {
  return (
    <article>
      <div>
        <h2>{comment.author.username}</h2>
        <time dateTime={comment.createdAt.toISOString()}>
          {comment.createdAt.toLocaleDateString()}
        </time>
      </div>
      <p>{comment.content}</p>
    </article>
  );
}
