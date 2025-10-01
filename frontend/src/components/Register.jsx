import React, { useState } from "react";
import { Box, Paper, Typography, TextField, Button, Grid } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar"; // include Navbar here

const Signup = ({ setIsAuthenticated,setRole }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    location: "",
  });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // ✅ Frontend validation
    if (!form.name || !form.email || !form.password || !form.phone || !form.location) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/auth/user/register", form);

      alert(res.data.message);

      if (res.data.usertoken) {
        localStorage.setItem("token", res.data.usertoken);
        localStorage.setItem("role","user");
        setIsAuthenticated(true);
        setRole("user")
        navigate("/userhome");
      }
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      <Navbar />
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: "url('/images/Home.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
          pt: 10,
        }}
      >
        <Paper
          sx={{
            maxWidth: 400,
            width: "100%",
            p: 3,
            bgcolor: "rgba(0,0,0,0.4)",
            color: "white",
            borderRadius: 3,
            backdropFilter: "blur(6px)",
            boxShadow: 6,
          }}
        >
          <Typography variant="h4" align="center" gutterBottom>
            Sign Up
          </Typography>

          <TextField
            fullWidth
            label="Username"
            margin="dense"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />
          <TextField
            fullWidth
            label="Email"
            margin="dense"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />
          <TextField
            fullWidth
            label="Password"
            margin="dense"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />
          <TextField
            fullWidth
            label="Phone"
            margin="dense"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />
          <TextField
            fullWidth
            label="Location"
            margin="dense"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2, mb: 1 }}
            onClick={handleRegister}
          >
            Sign Up
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={{
              color: "white",
              borderColor: "white",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)", borderColor: "white" },
              mb: 1,
            }}
          >
            Continue with Google
          </Button>

          <Grid container justifyContent="center">
            <Typography variant="body2">
              Already have an account?{" "}
              <Button component={Link} to="/login" sx={{ color: "#90caf9" }}>
                Login
              </Button>
            </Typography>
          </Grid>
        </Paper>
      </Box>
    </>
  );
};

export default Signup;
