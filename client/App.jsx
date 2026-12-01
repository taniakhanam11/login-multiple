
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Main from "./pages/Main";

import Login1 from "./pages/login/Login1";
import Login2 from "./pages/login/Login2";
import Login3 from "./pages/login/Login3";

import Register from "./pages/register/Register";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Welcome Page */}
        <Route path="/" element={<Main />} />

        {/* Login Selection */}
        <Route path="/login" element={<Main />} />

        {/* Different Login Designs */}
        <Route path="/login1" element={<Login1 />} />
        <Route path="/login2" element={<Login2 />} />
        <Route path="/login3" element={<Login3 />} />

        {/* Registration */}
        <Route path="/register" element={<Register />} />

        {/* Invalid URL */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
