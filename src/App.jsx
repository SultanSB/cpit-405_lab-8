import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import URLForm from "./components/URLForm";
import Result from "./components/Result";
import About from "./pages/About";
import "./index.css";

export default function App() {
  const [shortUrl, setShortUrl] = useState("");

  return (
    <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="container">
              <h1 style={{ textAlign: "center" }}>🔗 Link Shrinker</h1>
              <p style={{ textAlign: "center", color: "#6b7280" }}>
                Convert long URLs into short, shareable links.
              </p>

              <URLForm setShortUrl={setShortUrl} />
              <Result shortUrl={shortUrl} />
            </div>
          }
        />

        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}
