import React, {useContext, useState} from "react";

import { Link, useNavigate } from "react-router-dom";
import atslogo from './../assets/logowhite.png'
import { Authcontext } from "./../context/authcontext";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Button
} from "@mui/material";
export default function Navbar() {
  const { role, setRole } = useContext(Authcontext);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear token + role
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null);
    // Redirect to login
    navigate("/login");
  };
  const handleProfile = () => {
    handleMenuClose();
    navigate("/profile");
  };
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  return (
    <AppBar position="static" sx={{ background: "linear-gradient(90deg, #667eea, #764ba2)" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <img src={atslogo} width={50}/>
        </Typography>
        <Button color="inherit" component={Link} to="/builder">Resume Builder </Button>
        <Button color="inherit" component={Link} to="/parser">Resume Parser</Button>
       
         <IconButton onClick={handleMenuOpen} sx={{ ml: 2 }}>
              <Avatar sx={{ bgcolor: "secondary.main" }}>
                {role.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
             <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={handleProfile}>Profile</MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
       
      </Toolbar>
    </AppBar>
  );
}
