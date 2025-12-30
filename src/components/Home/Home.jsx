// import classes from "./Home.module.css";
import { api } from "../../api";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PostNav from "../PostNav/PostNav";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [searchParams] = useSearchParams();
  const filter = searchParams.get("filter"); // "all", "published", or "unpublished"

  useEffect(() => {
    async function fetchPosts() {
      setPosts(await api.posts.getAll());
    }

    fetchPosts();
  }, []);

  let filteredPosts;
  if (filter === "unpublished")
    filteredPosts = posts.filter((post) => !post.isPublished);
  else if (filter === "published")
    filteredPosts = posts.filter((post) => post.isPublished);
  else filteredPosts = posts;

  filteredPosts.sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div>
      <h1>Home</h1>
      <PostNav />
      <ul>
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => {
            return (
              <li key={post.id}>
                <article>
                  <h2>{post.title}</h2>
                  <time dateTime={post.createdAt.toISOString()}>
                    {post.createdAt.toLocaleDateString()}
                  </time>
                </article>
              </li>
            );
          })
        ) : (
          <p>Post list is empty</p>
        )}
      </ul>
    </div>
  );
}
