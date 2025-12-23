import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/signup.css";
import "../styles/common.css";

function Signup() {
  const navigate = useNavigate();
  const [agency, setAgency] = useState("yes");

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div className="mobile-container">
      <h2 className="page-title">Create your PopX account</h2>

      <form onSubmit={handleSignup}>
        <label>Full Name*</label>
        <input type="text" placeholder="Name" required />

        <label>Phone number*</label>
        <input type="text" placeholder="Number" required />

        <label>Email address*</label>
        <input type="email" placeholder="Email Address" required />

        <label>Password*</label>
        <input type="password" placeholder="Password" required />

        <label>Company name</label>
        <input type="text" placeholder="Company" />

        <label>Are you an Agency?*</label>
        <div className="radio-group">
          <label className="radio">
            <input
              type="radio"
              value="yes"
              checked={agency === "yes"}
              onChange={() => setAgency("yes")}
            />
            Yes
          </label>

          <label className="radio">
            <input
              type="radio"
              value="no"
              checked={agency === "no"}
              onChange={() => setAgency("no")}
            />
            No
          </label>
        </div>

        <button className="primary-btn" type="submit">
          Create Account
        </button>
      </form>
    </div>
  );
}

export default Signup;
