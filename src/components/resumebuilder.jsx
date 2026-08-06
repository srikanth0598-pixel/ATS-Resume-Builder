import React, { useState } from "react";
import { Container, TextField, Button, Typography, Paper } from "@mui/material";
import API from "../utils/api";

export default function ResumeBuilder() {
  const [form, setForm] = useState({ name: "", skills: "", experience: "" });
  const [resume, setResume] = useState("");

  const handleSubmit = async () => {
    const res = await API.post("api/resume/", form);
    setResume(res.data.ai_resume);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>AI Resume Builder</Typography>
        <TextField fullWidth label="Name" margin="normal"
          onChange={e => setForm({ ...form, name: e.target.value })}/>
        <TextField fullWidth label="Skills" margin="normal"
          onChange={e => setForm({ ...form, skills: e.target.value })}/>
        <TextField fullWidth label="Experience" margin="normal"
          onChange={e => setForm({ ...form, experience: e.target.value })}/>
        <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleSubmit}>
          Generate Resume
        </Button>
        {resume && (
          <Paper sx={{ mt: 3, p: 2 }}>
            <Typography variant="h6">Generated Resume</Typography>
            <Typography variant="body1" sx={{ whiteSpace: "pre-line" }}>{resume}</Typography>
          </Paper>
        )}
      </Paper>
    </Container>
  );
}
