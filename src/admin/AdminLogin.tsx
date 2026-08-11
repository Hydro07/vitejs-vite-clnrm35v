import { useState } from "react";
import { useNavigate } from "react-router";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();

    if (username === "admin" && password === "1234") {
      navigate("/admin/dashboard");
    } else {
      alert("Incorrect username or password");
    }
  };

  return (
    <div className="adminLoginPage">
      <form className="adminLoginForm" onSubmit={handleLogin}>
        <h1>Admin Login</h1>

        <p>Login to manage the Nepal Tourism website.</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;