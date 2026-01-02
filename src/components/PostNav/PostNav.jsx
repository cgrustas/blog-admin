import { Link, useSearchParams, useLocation } from "react-router-dom";
import styles from "./PostNav.module.css";

export default function PostNav() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const currentFilter = searchParams.get("filter");
  const isOnHomePage = location.pathname === "/";

  return (
    <nav className={styles.nav}>
      <Link
        to="/?filter=all"
        className={`${styles.link} ${
          isOnHomePage && currentFilter === "all" ? styles.active : ""
        }`}
      >
        All Posts
      </Link>
      <Link
        to="/?filter=unpublished"
        className={`${styles.link} ${
          isOnHomePage && currentFilter === "unpublished" ? styles.active : ""
        }`}
      >
        Unpublished
      </Link>
      <Link
        to="/?filter=published"
        className={`${styles.link} ${
          isOnHomePage && currentFilter === "published" ? styles.active : ""
        }`}
      >
        Published
      </Link>
      <Link
        to="/posts/new"
        className={`${styles.link} ${
          location.pathname === "/posts/new" ? styles.active : ""
        }`}
      >
        Write
      </Link>
    </nav>
  );
}
