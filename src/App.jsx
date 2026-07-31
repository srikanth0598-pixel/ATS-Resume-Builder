import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ResumeBuilder from "./components/ResumeBuilder";
import ResumeParser from "./components/ResumeParser";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/builder" element={<ResumeBuilder />} />
        <Route path="/parser" element={<ResumeParser />} />
      </Routes>
    </Router>
  );
}

export default App;
