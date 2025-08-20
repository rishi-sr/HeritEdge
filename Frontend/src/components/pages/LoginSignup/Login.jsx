// login.jsx
import "./login.scss"; 
import React, { useState } from "react";
import Navbar from "../navbar/Navbar";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Validation for empty fields
    if (!identifier || !password) {
      alert("Please fill in both email/username and password.");
      return;
    }

    try {
      const res = await axios.post('http://localhost:8000/login', { identifier, password });
      alert(res.data.message || JSON.stringify(res.data));

      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate('/welcome');  // Redirect after login
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="body">
        <div className="wheelleft">
          <img src="/png/wheel.png" alt="Left Wheel" />
        </div>
        <div className="box">
          <div className="auth-container">
            <div className="tabs">
              <button className="active"><Link to="/login">Login</Link></button>
              <button><Link to="/signup">Register</Link></button>
            </div>

            <div className="form-wrapper">
              <p className="sign-in-with">Sign in with:</p>
              <div className="social-icons">
                <i className="fab fa-facebook-f" />
                <i className="fab fa-google" />
                <i className="fab fa-twitter" />
                <i className="fab fa-github" />
              </div>

              <p className="or-text">or:</p>

              <form onSubmit={handleLogin}>
                <input
                  type="text"
                  placeholder="Email or username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <div className="options">
                  <label>
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#">Forgot password?</a>
                </div>

                <button type="submit">Sign In</button>
              </form>

              <p className="switch-auth">
                Not a member? <Link to="/signup">Register</Link>
              </p>
            </div>
          </div>
        </div>
        <div className="wheelright">
          <img src="/png/wheel.png" alt="Right Wheel" />
        </div>
      </div>
    </>
  );
};

export default Login;
