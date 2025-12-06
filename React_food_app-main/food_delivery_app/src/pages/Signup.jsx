import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // using same stylesheet

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (name.trim().length < 3) return setError("Name should be at least 3 characters");
    if (!email.includes("@") || !email.includes(".")) return setError("Invalid Email Format");
    if (pass.length < 8) return setError("Password must be minimum 8 characters");

    localStorage.setItem("registeredUser", JSON.stringify({ name, email, pass }));

    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="login-container">
      <div className="auth-box">
        <h2>Create Account ✨</h2>

        <input type="text" placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)} />

        {error && <p className="error">{error}</p>}

        <button className="auth-btn" onClick={handleSignup}>Sign Up</button>
        <p className="switch-text">
          Already have an account? <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
}
