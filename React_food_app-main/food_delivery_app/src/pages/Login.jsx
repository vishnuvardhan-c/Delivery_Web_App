import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!savedUser) {
      setError("No account found. Please sign up first.");
      return;
    }

    if (savedUser.email !== email || savedUser.pass !== pass) {
      setError("Invalid Email or Password");
      return;
    }

    localStorage.setItem("user", JSON.stringify(savedUser)); // Create session
    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="auth-box">
        <h2>Welcome Back 👋</h2>

        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)} />

        {error && <p className="error">{error}</p>}

        <button className="auth-btn" onClick={handleLogin}>Login</button>
        <p className="switch-text">
          Don't have an account? <span onClick={() => navigate("/signup")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}
