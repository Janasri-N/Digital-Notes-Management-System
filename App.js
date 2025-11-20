import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NotesEditor from "./NotesEditor";
import Dashboard from "./Dashboard";
import Login from "./Login";
import Signup from "./Signup";
import "./App.css";

export default function App() {
  const loggedIn = localStorage.getItem("loggedIn");

  return (
    <Router>
      <div className="navbar">
        <Link to="/">Create Note</Link>
        <Link to="/dashboard">Dashboard</Link>

        {loggedIn ? (
          <button
            onClick={() => {
              localStorage.removeItem("loggedIn");
              window.location.reload();
            }}
          >
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>

      <Routes>
        <Route path="/" element={<NotesEditor />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}
