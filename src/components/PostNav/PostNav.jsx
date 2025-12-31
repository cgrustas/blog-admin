import { Link } from "react-router-dom";

export default function PostNav() {
  return (
    <nav>
      <Link to="/?filter=all">All Posts</Link>
      <Link to="/?filter=unpublished">Unpublished</Link>
      <Link to="/?filter=published">Published</Link>
      <Link to="/posts/new">Write</Link>
    </nav>
  );
}
