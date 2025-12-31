export default function PostForm({ onSubmit }) {
  return (
    <div>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input type="text" id="title" name="title" />
        </div>
        <div>
          <label htmlFor="content">Content:</label>
          <textarea name="content" id="content"></textarea>
        </div>
        <button>Save</button>
      </form>
    </div>
  );
}
