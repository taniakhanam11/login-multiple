
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("Registration is not connected to a backend yet.");
  };

  return (
    <main className="register-page">
      <section className="register-card">
        <div className="register-logo">✦</div>
        <h1>Create an account</h1>
        <p>Sign up to get started</p>

        {message && (
          <div className="register-message">{message}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="register-name">Name</label>
          <input
            id="register-name"
            name="name"
            autoComplete="name"
            required
          />

          <label htmlFor="register-email">Email Address</label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />

          <button type="submit">Create Account</button>
        </form>

        <div className="register-footer">
          Already have an account? <Link to="/login1">Sign in</Link>
        </div>
      </section>
    </main>
  );
}
