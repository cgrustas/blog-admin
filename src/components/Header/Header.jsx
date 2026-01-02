import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import PostNav from "../PostNav/PostNav";
import styles from "./Header.module.css";

export default function Header() {
  const { token, logout } = useAuth();

  return (
    <header className={styles.header}>
      {token && (
        <Link to="/" className={styles.link}>
          Home
        </Link>
      )}
      {token && <PostNav />}
      {token && (
        <button onClick={logout} className={styles.logout}>
          Log Out
        </button>
      )}
    </header>
  );
}
