import React, { useState, useEffect } from "react";
import { Container,Typography,Stack,Card,CardContent,CardActions,Button } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const navigate=useNavigate();

  useEffect(()=>{
    fetchJobs();
  },[])

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  const handleApply=(jobId)=>{
    navigate(`/jobapplication/${jobId}`);
  };
  return (
    <Container maxWidth="md" sx={{ pt: 10, pb: 6 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 4 }}
      >
        Available Jobs
      </Typography>

      <Stack spacing={3}>
        {jobs.map((job) => (
          <Card key={job._id} elevation={3}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                {job.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {job.description}
              </Typography>
              <Typography variant="body1" sx={{ mt: 1 }}>
                <strong>Company:</strong> {job.company}
              </Typography>
              <Typography variant="body1">
                <strong>Location:</strong> {job.location}
              </Typography>
              <Typography variant="body1">
                <strong>Salary:</strong> ₹{job.salary}
              </Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" color="primary" onClick={() => handleApply(job._id)}>
                Apply
              </Button>
            </CardActions>
          </Card>
        ))}
      </Stack>
    </Container>
  );
};

export default Jobs;

