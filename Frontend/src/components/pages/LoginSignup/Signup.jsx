import Navbar from "../navbar/Navbar";
import "./signup.scss";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";

const Signup = ({ switchToLogin }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8000/signup", {
        fullName,
        email,
        username,
        password,
      });     
      alert(res.data);
      navigate('/login'); 
    } catch (err) {
      console.error("Registration error:", err);
      alert(
        err.response?.data?.message || 
        JSON.stringify(err.response?.data) || 
        "Registration failed"
      );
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
              <button onClick={switchToLogin}><Link to="/login">Login</Link></button>
              <button className="active">Register</button>
            </div>

            <div className="form-wrapper">
              <div className="sign-in-with">Sign up with:</div>
              <div className="social-icons">
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-google"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-github"></i>
              </div>

              <div className="or-text">or:</div>

              <form onSubmit={handleRegister}>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <button type="submit">Register</button>
              </form>

              <div className="switch-auth">
                Already a member?{" "}
                <Link to="/png/login" onClick={switchToLogin}>Login</Link>
                
              </div>
            </div>
          </div>
        </div>

        <div className="wheelright">
          <img src="/wheel.png" alt="Right Wheel" />
        </div>
      </div>
    </>
  );
};

export default Signup;
