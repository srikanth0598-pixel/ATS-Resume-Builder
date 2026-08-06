import React, { useContext, useEffect, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Avatar,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import API from "./../utils/api";
import atslogo from './../assets/atslogo.png'
import { Link, useNavigate } from "react-router-dom";
import { Authcontext } from "../context/authcontext";

export default function LoginPage({ onLogin }) {
    const {role, setRole} = useContext(Authcontext)
    useEffect(()=>{
        const savedrole = localStorage.getItem('role')
        setRole(savedrole)
        if(savedrole) navigate('/builder')

    }, [])
  const [form, setForm] = useState({ username: "", password: "" });
    const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Call backend login API here
    e.preventDefault();
    try {
      const res = await API.post("api/login/", form);
      // Save token + role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      navigate('/builder')
      setRole(res.data.user.role);
      onLoginSuccess(res.data);
    } catch (err) {
      setError("Invalid username or password");
    }
    
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
            backgroundColor: "rgba(255,255,255,0.85)",
          }}
        >
           <img src={atslogo} width={100} />
          <Typography variant="h5" sx={{ mt: 2, fontWeight: "bold" }}>
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Sign in to continue to AI Resume Tools
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username"
              type="text"
              margin="normal"
              variant="outlined"
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              variant="outlined"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
             
           
            <Button variant="text" size="small" component={Link}
    to="/forgotpassword"  >
            Forgot Password
            </Button>
           
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                py: 1.5,
                fontWeight: "bold",
                background: "linear-gradient(90deg, #667eea, #764ba2)",
              }}
            >
              Login
            </Button>
          </form>

          <Typography variant="body2" sx={{ mt: 2 }}>
            Don’t have an account?{" "}
            <Button variant="text" size="small" component={Link}
    to="/register"  >
              Sign Up
            </Button>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
