import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Alert,
} from "@mui/material";
import atslogo from './../../assets/atslogo.png'
import API from "../../utils/api";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage({ onRegister }) {
    const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    password2: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (form.password !== form.password2) {
      setError("Passwords do not match!");
      return;
    }

    const payload = {
      username: form.username,
      email: form.email,
      first_name: form.first_name,
      last_name: form.last_name,
      password: form.password,
      password2: form.password2,
    };

    try {
      setLoading(true);
      const response = await API.post("/api/register/", payload);
      setMessage("Registration successful.");
      onRegister?.(response.data);
    } catch (err) {
      const apiError = err.response?.data;
      const errorText =
        typeof apiError === "string"
          ? apiError
          : apiError
          ? Object.values(apiError).flat().join(" ")
          : "Registration failed. Please try again.";
      setError(errorText);
    } finally {
        navigate('/login')
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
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
           <img src={atslogo} width={100} />
          <Typography variant="h5" sx={{ mt: 2, fontWeight: "bold" }}>
            Create Account
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Sign up to start using AI Resume Tools
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username"
              margin="normal"
              variant="outlined"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              variant="outlined"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <TextField
              fullWidth
              label="First Name"
              margin="normal"
              variant="outlined"
              value={form.first_name}
              onChange={(e) => setForm({ ...form, first_name: e.target.value })}
              required
            />
            <TextField
              fullWidth
              label="Last Name"
              margin="normal"
              variant="outlined"
              value={form.last_name}
              onChange={(e) => setForm({ ...form, last_name: e.target.value })}
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              variant="outlined"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              margin="normal"
              variant="outlined"
              value={form.password2}
              onChange={(e) =>
                setForm({ ...form, password2: e.target.value })
              }
              required
            />
            {error && (
              <Alert severity="error" sx={{ mt: 2, textAlign: "left" }}>
                {error}
              </Alert>
            )}
            {message && (
              <Alert severity="success" sx={{ mt: 2, textAlign: "left" }}>
                {message}
              </Alert>
            )}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 3,
                mb: 2,
                py: 1.5,
                fontWeight: "bold",
                background: "linear-gradient(90deg, #43cea2, #185a9d)",
              }}
            >
              {loading ? "Registering..." : "Register"}
            </Button>
          </form>

          <Typography variant="body2" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <Button variant="text" size="small" component={Link}
    to="/login" >
              Login
            </Button>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
