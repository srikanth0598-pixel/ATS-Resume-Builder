import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

export default function UnauthorizedPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          borderRadius: 3,
          textAlign: "center",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255,255,255,0.85)",
          maxWidth: 400,
        }}
      >
        <LockIcon sx={{ fontSize: 60, color: "error.main", mb: 2 }} />
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
          Access Denied
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          You don’t have permission to view this page.  
          Please contact your administrator if you believe this is a mistake.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          href="/login"
          sx={{
            px: 4,
            py: 1.5,
            fontWeight: "bold",
            background: "linear-gradient(90deg, #667eea, #764ba2)",
          }}
        >
          Go to Login
        </Button>
      </Paper>
    </Box>
  );
}
