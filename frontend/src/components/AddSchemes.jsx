import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddSchemes = () => {
  const navigate=useNavigate();
  const [form, setForm] = useState({
    name: "",
    description:"",
    eligibility:"",
    lastDate:"",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token"); 
      await axios.post("http://localhost:4000/api/schemes", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Schemes added successfully!");
      setForm({ name: "",description: "",eligibility:"",lastDate:"",});
      navigate("/adminhome/manageschemes")
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Failed to add schemes");
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 5, p: 3, bgcolor: "#f0f0f0", borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>Add Scheme</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Scheme Name"
          margin="dense"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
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
        <TextField
          fullWidth
          label="Eligibility"
          margin="dense"
          value={form.eligibility}
          onChange={(e) => setForm({ ...form, eligibility: e.target.value })}
        />
        <TextField
          fullWidth
          label="LastDate"
          type="date"
          margin="dense"
          value={form.lastDate}
          onChange={(e) => setForm({ ...form, lastDate: e.target.value })}
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Add Schemes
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

export default AddSchemes;
