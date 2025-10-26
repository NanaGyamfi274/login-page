import React, { useState } from "react";
import "./LoginSignup.css";

import user_icon from "../assets/person.png";
import email_icon from "../assets/email.png";
import password_icon from "../assets/password.png";

function LoginSignup() {
  const [action, setAction] = useState("Login");

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {/* Show username only for Sign Up */}
        {action === "Login" ? null : (
          <div className="input">
            <img src={user_icon} alt="User" />
            <input placeholder="Name" type="text" />
          </div>
        )}

        <div className="input">
          <img src={email_icon} alt="Email" />
          <input placeholder="Email Id" type="email" />
        </div>

        <div className="input">
          <img src={password_icon} alt="Password" />
          <input placeholder="Password" type="password" />
        </div>
      </div>

      {/* Forgot password visible only on Login */}
      {action === "Sign Up" ? null : (
        <div className="forgot-password">
          Lost Password? <span>Click Here!</span>
        </div>
      )}

      <div className="submit-container">
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </div>
        <div
          className={action === "Sign Up" ? "submit gray" : "submit"}
          onClick={() => setAction("Login")}
        >
          Login
        </div>
      </div>
    </div>
  );
}

export default LoginSignup;
