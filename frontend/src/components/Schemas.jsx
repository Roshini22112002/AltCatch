import React, { useState, useEffect } from "react";
import { Container,Typography,Stack,Card,CardContent,CardActions,Button } from "@mui/material";
import axios from "axios";

const Schemas = () => {
  const [schemes, setSchemes] = useState([]);

  useEffect(()=>{
    fetchSchemes();
  },[])

  const fetchSchemes = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/schemes");
      setSchemes(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <Container maxWidth="md" sx={{ pt: 10, pb: 6 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 4 }}
      >
        Available Schemes
      </Typography>

      <Stack spacing={3}>
        {schemes.map((scheme) => (
          <Card key={scheme._id} elevation={3}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                <strong>{scheme.name}</strong>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {scheme.description}
              </Typography>
              <Typography variant="body1" sx={{ mt: 1 }}>
                <strong>Eligibility:</strong> {scheme.eligibility}
              </Typography>
              <Typography variant="body1">
                <strong>LastDate:</strong> {scheme.lastDate}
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

export default Schemas;

