import React, { useState } from "react";
import { Container, Button, Typography, Paper } from "@mui/material";
import API from "../utils/api";

export default function ResumeParser() {
  const [parsed, setParsed] = useState(null);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("resume", file);

    const res = await API.post("parser/parse/", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    setParsed(res.data);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Resume Parser</Typography>
        <Button variant="contained" component="label">
          Upload Resume
          <input type="file" hidden onChange={handleUpload}/>
        </Button>
        {parsed && (
          <Paper sx={{ mt: 3, p: 2 }}>
            <Typography variant="h6">Parsed Resume</Typography>
            <Typography>Name: {parsed.name}</Typography>
            <Typography>Email: {parsed.email}</Typography>
            <Typography>Skills: {parsed.skills}</Typography>
            <Typography>Experience: {parsed.experience}</Typography>
          </Paper>
        )}
      </Paper>
    </Container>
  );
}
