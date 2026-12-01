
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login3.css";

const Login3 = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        formData
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login Successful!");

      navigate("/");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login3-wrapper">

      <div className="login3-background">
        <div className="login3-circle circle-one"></div>
        <div className="login3-circle circle-two"></div>
        <div className="login3-circle circle-three"></div>
      </div>

      <div className="login3-card">

        <div className="login3-left">

          <div className="login3-brand">
            <span>✦</span>
            <h2>MyBrand</h2>
          </div>

          <div className="login3-left-content">
            <h1>
              Hello,
              <br />
              Welcome Back!
            </h1>

            <p>
              Sign in to access your account and
              discover everything waiting for you.
            </p>

            <div className="login3-illustration">
              <div className="login3-illustration-circle">
                ✨
              </div>
            </div>
          </div>

          <div className="login3-copyright">
            © 2026 MyBrand. All rights reserved.
          </div>

        </div>

        <div className="login3-right">

          <div className="login3-form-header">
            <h2>Sign In</h2>
            <p>Welcome! Please enter your details.</p>
          </div>

          {error && (
            <div className="login3-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="login3-field">
              <label>Email Address</label>

              <div className="login3-input">
                <span>✉</span>

                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="login3-field">
              <label>Password</label>

              <div className="login3-input">
                <span>🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login3-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/register">
                Need help?
              </Link>
            </div>

            <button
              type="submit"
              className="login3-submit"
              disabled={loading}
            >
              {loading ? "Please wait..." : "Sign In"}
              <span>→</span>
            </button>

          </form>

          <div className="login3-register">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

          <div className="login3-designs">
            <Link to="/login1">01</Link>
            <Link to="/login2">02</Link>
            <Link to="/login3" className="active">03</Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Login3;
