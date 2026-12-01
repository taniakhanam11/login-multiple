
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login2.css";

const Login2 = () => {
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
    <div className="login2-wrapper">

      <div className="login2-shape login2-shape-one"></div>
      <div className="login2-shape login2-shape-two"></div>

      <div className="login2-container">

        <div className="login2-header">
          <div className="login2-icon">✦</div>

          <h2>Welcome Back!</h2>

          <p>Sign in to continue your journey</p>
        </div>

        {error && (
          <div className="login2-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="login2-field">
            <label>Email Address</label>

            <div className="login2-input-box">
              <span>✉</span>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="login2-field">
            <label>Password</label>

            <div className="login2-input-box">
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
                className="login2-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login2-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="login2-button"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        <div className="login2-divider">
          <span>OR</span>
        </div>

        <div className="login2-register">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </div>

        <div className="login2-design-links">
          <Link to="/login1">01</Link>
          <Link to="/login2" className="active">02</Link>
          <Link to="/login3">03</Link>
        </div>

      </div>
    </div>
  );
};

export default Login2;
