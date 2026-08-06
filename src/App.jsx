import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ResumeBuilder from "./components/ResumeBuilder";
import ResumeParser from "./components/ResumeParser";
import UnauthorizedPage from "./components/unauthorized";
import Login from "./components/login";
import ProtectedRoute from "./components/protectedRoutes";
import RegisterPage from "./pages/register/register";
import ForgotPassword from "./pages/forgotpassword/forgotpassword";
import ResetPassword from "./pages/forgotpassword/resetpassword";
import ProfilePage from "./pages/profile/profile";


function App() {
  return (
    <Router>
     
      <Routes>
        <Route path="/builder" element={<ProtectedRoute allowedrole={["user"]}><ResumeBuilder /></ProtectedRoute>} />
        <Route path="/parser" element={<ProtectedRoute allowedrole={["user"]}><ResumeParser /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedrole={["user"]}><ProfilePage /></ProtectedRoute>} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
}

export default App;
