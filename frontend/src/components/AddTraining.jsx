import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddTraining = () => {
  const navigate=useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration:"",
    location:"",
    startDate:"",
    endDate:"",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token"); // Admin JWT token
      await axios.post("http://localhost:4000/api/trainings", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Training added successfully!");
      setForm({ title: "",description: "",duration:"",location:"",startdate:"",enddate:"",});
      navigate("/adminhome/managetrainings")
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Failed to add training");
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 5, p: 3, bgcolor: "#f0f0f0", borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>Add Training</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="TrainingTitle"
          margin="dense"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <TextField
          fullWidth
          label="Description"
          margin="dense"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <TextField
          fullWidth
          label="Duration"
          margin="dense"
          value={form.duration}
          onChange={(e) => setForm({ ...form, duration: e.target.value })}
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
          type="date"
          label="StartDate"
          margin="dense"
          value={form.startDate}
          onChange={(e) => setForm({ ...form, startDate: e.target.value })}
        />
        <TextField
          fullWidth
          type="date"
          label="EndDate"
          margin="dense"
          value={form.endDate}
          onChange={(e) => setForm({ ...form, endDate: e.target.value })}
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Add Training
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

export default AddTraining;
