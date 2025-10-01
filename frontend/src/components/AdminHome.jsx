import React from "react";
import { Container, Typography, Stack, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminHome = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ pt: 10, pb: 6 }}>
      {/* Page Title */}
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", color: "primary.main", mb: 5 }}
      >
        Admin Home
      </Typography>

      {/* Center Buttons */}
      <Stack direction="row" spacing={4} justifyContent="center">
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={() => navigate("/adminhome/addjob")}
        >
          Add Job
        </Button>

        <Button
          variant="contained"
          color="secondary"
          size="large"
          onClick={() => navigate("/adminhome/addtraining")}
        >
          Add Training
        </Button>

        <Button
          variant="contained"
          color="success"
          size="large"
          onClick={() => navigate("/adminhome/addscheme")}
        >
          Add Scheme
        </Button>
      </Stack>
    </Container>
  );
};

export default AdminHome;
