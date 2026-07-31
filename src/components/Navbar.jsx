import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          AI Resume Tools
        </Typography>
        <Button color="inherit" component={Link} to="/builder">Resume Builder </Button>
        <Button color="inherit" component={Link} to="/parser">Resume Parser</Button>
      </Toolbar>
    </AppBar>
  );
}
