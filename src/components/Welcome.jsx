import { useNavigate } from "react-router-dom";
import "../styles/welcome.css";
import "../styles/common.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="welcome-container">
        <div>
          <h2 className="welcome-title">Welcome to PopX</h2>
          <p className="welcome-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="welcome-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
