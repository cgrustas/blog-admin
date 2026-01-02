import { Link } from "react-router-dom";
import styles from "./ErrorPage.module.css";

export default function ErrorPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Oh no, this route doesn't exist!</h1>
      <Link to="/">Go back to the home page</Link>
    </div>
  );
}
