import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddJob = () => {
  const navigate=useNavigate();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token"); // Admin JWT token
      await axios.post("http://localhost:4000/api/jobs", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Job added successfully!");
      setForm({ title: "", company: "", location: "", salary: "", description: "" });
      navigate("/adminhome/managejobs")
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Failed to add job");
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 5, p: 3, bgcolor: "#f0f0f0", borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>Add Job</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Job Title"
          margin="dense"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <TextField
          fullWidth
          label="Company"
          margin="dense"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />
        <TextField
          fullWidth
          label="Location"
          margin="dense"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <TextField
          fullWidth
          label="Salary"
          margin="dense"
          value={form.salary}
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
        />
        <TextField
          fullWidth
          label="Description"
          margin="dense"
          multiline
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Add Job
        </Button>
        <Button
            type="button"
            variant="outlined"
            color="secondary"
            onClick={() => navigate("/adminhome")}
          >
            Go Back Home
          </Button>
      </form>
    </Box>
  );
};

export default AddJob;
