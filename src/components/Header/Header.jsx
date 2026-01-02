import { Link } from "react-router";
import { useAuth } from "../../hooks/useAuth";

export default function Header() {
  const { token, logout } = useAuth();

  return (
    <header>
      {" "}
      {token && <Link to="/">Home</Link>}
      {token && <button onClick={logout}>Log Out</button>}
    </header>
  );
}
