import React, { useState, useEffect } from "react";
import { Container,Typography,Stack,Card,CardContent,CardActions,Button } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Training = () => {
  const [trainings, setTrainings] = useState([]);
  const navigate=useNavigate();

  useEffect(()=>{
    fetchTrainings();
  },[])

  const fetchTrainings = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/trainings");
      setTrainings(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  const handleApply=(trainingId)=>{
    navigate(`/trainingapplication/${trainingId}`);
  }
  return (
    <Container maxWidth="md" sx={{ pt: 10, pb: 6 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 4 }}
      >
        Available Trainings
      </Typography>

      <Stack spacing={3}>
        {trainings.map((training) => (
          <Card key={training._id} elevation={3}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                {training.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {training.description}
              </Typography>
              <Typography variant="body1" sx={{ mt: 1 }}>
                <strong>Duration:</strong> {training.duration}
              </Typography>
              <Typography variant="body1">
                <strong>Location:</strong> {training.location}
              </Typography>
              <Typography variant="body1">
                <strong>StartDate:</strong>{training.startDate}
              </Typography>
              <Typography variant="body1">
                <strong>EndDate:</strong>{training.endDate}
              </Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" color="primary" onClick={() => handleApply(training._id)}>
                Apply
              </Button>
            </CardActions>
          </Card>
        ))}
      </Stack>
    </Container>
  );
};

export default Training;

