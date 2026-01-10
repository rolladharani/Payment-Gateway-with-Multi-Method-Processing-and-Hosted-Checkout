import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    // ✅ Simple check as per project instruction
    if (email === "test@example.com") {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <form data-test-id="login-form">
        <h2>Merchant Login</h2>

        <input
          data-test-id="email-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          data-test-id="password-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button
          data-test-id="login-button"
          type="button"
          onClick={handleLogin}
        >
          Login
        </button>
      </form>
    </div>
  );
}
