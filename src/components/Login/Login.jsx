import styles from "./Login.module.css";
import { api } from "../../api/index.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get("username");
    const password = formData.get("password");

    try {
      const response = await api.auth.login(username, password);
      if (response) {
        login(response.token);
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} method="post" className={styles.form}>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.field}>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          required
          className={styles.input}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          required
          className={styles.input}
        />
      </div>
      <button type="submit" className={styles.button}>
        Log In
      </button>
    </form>
  );
}
