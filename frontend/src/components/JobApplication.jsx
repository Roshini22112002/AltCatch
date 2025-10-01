import React, { useState, useEffect } from "react";
import { Container, Typography, TextField, Button } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const JobApplication = () => {
  const { jobId } = useParams(); // get job ID from URL
  const navigate = useNavigate();
  const [job, setJob] = useState({});
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    address: "",
    phone: "",
    idNumber: "",
    bankAccount: ""
  });

  // fetch job details to display
  useEffect(() => {
    axios.get(`http://localhost:4000/api/jobApplications/${jobId}`)
      .then(res => setJob(res.data))
      .catch(err => console.log(err));
  }, [jobId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:4000/api/jobApplications", {
        jobId,
        jobTitle: job.title,
        ...form
      });
      alert("Application submitted successfully!");
      navigate("/jobs"); // go back to job listings
    } catch (err) {
      console.error(err);
      alert("Error submitting application");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 10 }}>
      <Typography variant="h5" gutterBottom>
        Apply for: {job.title}
      </Typography>

      {["name","age","gender","address","phone","idNumber","bankAccount"].map(field => (
        <TextField
          key={field}
          label={field.replace(/([A-Z])/g, ' $1')}
          name={field}
          fullWidth
          margin="normal"
          onChange={handleChange}
        />
      ))}

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
        onClick={handleSubmit}
      >
        Submit Application
      </Button>
    </Container>
  );
};

export default JobApplication;
