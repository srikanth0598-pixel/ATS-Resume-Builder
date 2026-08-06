import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Avatar,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import API from "./../../utils/api";
import Logo from "../../components/logo";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("api/forgot-password/", { email });
      setMessage(res.data.message || "Password reset link sent to your email.");
      setError("");
    } catch (err) {
      setError("Email not found or server error.");
      setMessage("");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3,
            textAlign: "center",
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255,255,255,0.9)",
          }}
        >
          <Logo white={true}></Logo>
          <Typography variant="h5" sx={{ mt: 2, fontWeight: "bold" }}>
            Forgot Password
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Enter your email to receive a reset link
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              variant="outlined"
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                py: 1.5,
                fontWeight: "bold",
                background: "linear-gradient(90deg, #ff9966, #ff5e62)",
              }}
            >
              Send Reset Link
            </Button>
          </form>

          {message && (
            <Typography color="success.main" sx={{ mt: 2 }}>
              {message}
            </Typography>
          )}
          {error && (
            <Typography color="error" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}

          <Typography variant="body2" sx={{ mt: 2 }}>
            Remembered your password?{" "}
            <Button variant="text" size="small" href="/login">
              Back to Login
            </Button>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
