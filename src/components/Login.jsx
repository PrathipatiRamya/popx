import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import "../styles/common.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/account"); 
  };

  return (
    <div className="mobile-container">
      <h2 className="page-title">Signin to your PopX account</h2>
      <p className="page-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <form onSubmit={handleLogin}>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="primary-btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
