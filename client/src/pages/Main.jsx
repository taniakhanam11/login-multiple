
// import React from "react";
// import { Link } from "react-router-dom";
// import "./Main.css";

// export default function Main() {
//   return (
//     <div className="main-page">
//       <div className="main-card">
//         <div className="main-logo">✦</div>

//         <h1>Welcome to Our Platform</h1>

//         <p>
//           Sign in to your account or create a new account
//           to get started.
//         </p>

//         <div className="main-buttons">
//           <Link to="/login" className="main-login-btn">
//             Login
//           </Link>

//           <Link to="/register" className="main-register-btn">
//             Register
//           </Link>
//         </div>

//         <div className="main-divider">
//           <span>OR CHOOSE LOGIN DESIGN</span>
//         </div>

//         <div className="login-designs">
//           <Link to="/login1">Login Design 01</Link>
//           <Link to="/login2">Login Design 02</Link>
//           <Link to="/login3">Login Design 03</Link>
//         </div>
//       </div>
//     </div>
//   );
// }



import React from "react";
import { Link } from "react-router-dom";
import "./Main.css";

export default function Main() {
  return (
    <div className="landing-page">

      <nav className="navbar">
        <div className="brand">
          <span>✦</span>
        </div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#designs">Login Designs</a>
          <Link to="/register">Register</Link>
        </div>

        <Link to="/login1" className="nav-login">
          Sign In
        </Link>
      </nav>

      <section className="hero">

        <div className="hero-content">
          <span className="hero-tag">
            ✨ YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            Welcome to a
            <span> New Experience.</span>
          </h1>

          <p>
            Everything starts with one simple step.
            Sign in to continue or create your account
            and explore something amazing.
          </p>

          <div className="hero-buttons">
            <Link to="/login1" className="primary-btn">
              Get Started →
            </Link>

            <Link to="/register" className="secondary-btn">
              Create Account
            </Link>
          </div>

          <div className="hero-info">
            <span>✓ Easy Access</span>
            <span>✓ Simple Registration</span>
            <span>✓ Modern Experience</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="visual-card">
            <div className="visual-icon">✦</div>
            <h2>Welcome Back!</h2>
            <p>Your digital journey begins here.</p>

            <div className="visual-line"></div>
            <div className="visual-line short"></div>

            <div className="visual-action">
              <span>Explore More</span>
              <span>→</span>
            </div>
          </div>

          <div className="floating-icon icon-one">✧</div>
          <div className="floating-icon icon-two">✦</div>
        </div>

      </section>

      <section className="design-section" id="designs">
        <div className="section-heading">
          <span>CHOOSE YOUR STYLE</span>
          <h2>Explore Login Designs</h2>
          <p>Select the login experience you like most.</p>
        </div>

        <div className="design-grid">

          <Link to="/login1" className="design-card card-one">
            <div className="design-number">01</div>
            <div className="mini-preview preview-one">
              <div className="mini-box">
                <div className="mini-circle"></div>
                <div className="mini-line"></div>
                <div className="mini-input"></div>
                <div className="mini-input"></div>
                <div className="mini-button"></div>
              </div>
            </div>
            <h3>Classic Login</h3>
            <p>Simple and elegant design</p>
            <span className="design-link">Explore Design →</span>
          </Link>

          <Link to="/login2" className="design-card card-two">
            <div className="design-number">02</div>
            <div className="mini-preview preview-two">
              <div className="mini-box">
                <div className="mini-circle"></div>
                <div className="mini-line"></div>
                <div className="mini-input"></div>
                <div className="mini-input"></div>
                <div className="mini-button"></div>
              </div>
            </div>
            <h3>Modern Login</h3>
            <p>Beautiful modern experience</p>
            <span className="design-link">Explore Design →</span>
          </Link>

          <Link to="/login3" className="design-card card-three">
            <div className="design-number">03</div>
            <div className="mini-preview preview-three">
              <div className="mini-box">
                <div className="mini-circle"></div>
                <div className="mini-line"></div>
                <div className="mini-input"></div>
                <div className="mini-input"></div>
                <div className="mini-button"></div>
              </div>
            </div>
            <h3>Creative Login</h3>
            <p>Unique and stylish interface</p>
            <span className="design-link">Explore Design →</span>
          </Link>

        </div>
      </section>

      <footer className="landing-footer">
        <span>✦</span>
        <p>© 2026. All rights reserved.</p>
        <Link to="/register">Join Us →</Link>
      </footer>

    </div>
  );
}
