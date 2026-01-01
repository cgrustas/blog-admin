export default function Comment({ comment, onEditClick, onDeleteClick }) {
  return (
    <article>
      <div>
        <h2>{comment.author.username}</h2>
        <time dateTime={comment.createdAt.toISOString()}>
          {comment.createdAt.toLocaleDateString()}
        </time>
      </div>
      <div>
        <button onClick={() => onEditClick(comment.id)}>Edit</button>
        <button onClick={() => onDeleteClick(comment.id)}>Delete</button>
      </div>
      <p>{comment.content}</p>
    </article>
  );
}
