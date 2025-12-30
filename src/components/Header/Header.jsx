import { useAuth } from "../../hooks/useAuth";

export default function Header() {
  const { token, logout } = useAuth();

  return <header> {token && <button onClick={logout}>Log Out</button>}</header>;
}
