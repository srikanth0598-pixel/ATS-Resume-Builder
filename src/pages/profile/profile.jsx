import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Avatar,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import API from "./../../utils/api";

export default function ProfilePage() {
  const [form, setForm] = useState({
    first_name: "",
    last_name:"",
    username:"",
    email: "",
    phone: "",
    role: "",
  });
  const [message, setMessage] = useState("");

  // Fetch user profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("api/profile/", {
          headers: { Authorization: `Token ${localStorage.getItem("token")}` },
        });
        setForm(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put("api/profile/update/", form, {
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      });
      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage("Error updating profile.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        
      }}
    >
      <Container maxWidth="sm">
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
          <Avatar sx={{ m: "auto", bgcolor: "primary.main" }}>
            <PersonIcon />
          </Avatar>
          <Typography variant="h5" sx={{ mt: 2, fontWeight: "bold" }}>
            My Profile
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            View and edit your personal details
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="First Name"
              margin="normal"
              variant="outlined"
              value={form.first_name}
              onChange={(e) => setForm({ ...form, first_name: e.target.value })}
            />
            <TextField
              fullWidth
              label="Last Name"
              margin="normal"
              variant="outlined"
              value={form.last_name}
              onChange={(e) => setForm({ ...form, last_name: e.target.value })}
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              variant="outlined"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <TextField
              fullWidth
              label="Username"
              type="tel"
              margin="normal"
              variant="outlined"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <TextField
              fullWidth
              label="Phone"
              type="tel"
              margin="normal"
              variant="outlined"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <TextField
              fullWidth
              label="Role"
              margin="normal"
              variant="outlined"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              disabled // usually role is fixed, not editable
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                py: 1.5,
                fontWeight: "bold",
                background: "linear-gradient(90deg, #6a11cb, #2575fc)",
              }}
            >
              Save Changes
            </Button>
          </form>

          {message && (
            <Typography color="success.main" sx={{ mt: 2 }}>
              {message}
            </Typography>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
