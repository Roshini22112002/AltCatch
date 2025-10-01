import React, { useState } from "react";
import { Container, TextField, Button, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function loadScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

const TrainingApplication = ({ trainingId, trainingName }) => {
    const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: 100,
    paymentStatus: "Pending", // default
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Apply without paying
  const handleApply = async () => {
    try {
      await axios.post("http://localhost:4000/api/trainingApplications", {
        trainingId,
        trainingName,
        ...form,
      });
      alert("Application submitted! Payment is optional.");
      navigate("/training"); 
    } catch (err) {
      console.error(err);
      alert("Error submitting application");
    }
  };

  const handlePay = async () => {
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const options = {
      key: "rzp_test_ROHSR3AUljEmeH", // Replace with your Test Key ID
      amount: form.amount * 100, // amount in paise
      currency: "INR",
      name: "AltCatch Training",
      description: `Training: ${trainingName}`,
      handler: async function (response) {
        // On payment success, save application with Paid status
        try {
          await axios.post("http://localhost:4000/api/trainingApplications", {
            trainingId,
            trainingName,
            ...form,
            paymentStatus: "Paid",
          });
          alert("Payment successful and application submitted!");
        } catch (err) {
          console.error(err);
          alert("Failed to save application after payment");
        }
      },
      prefill: {
        name: form.name,
        email: form.email,
        contact: form.phone,
      },
      theme: {
        color: "#3399cc",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };
  

  return (
    <Container sx={{ pt: 10 }}>
      <Typography variant="h5">Apply for: {trainingName}</Typography>

      {["name", "email", "phone"].map((field) => (
        <TextField
          key={field}
          label={field}
          name={field}
          fullWidth
          margin="normal"
          onChange={handleChange}
        />
      ))}

      <Typography sx={{ mt: 2 }}>
        Payment (advnc-booking confirm): ₹{form.amount}
      </Typography>

      <Button
        variant="contained"
        color="success"
        sx={{ mt: 2, mr: 2 }}
        onClick={handlePay}
      >
        Pay & Apply
      </Button>

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
        onClick={handleApply}
      >
        Apply Without Payment
      </Button>
    </Container>
  );
};

export default TrainingApplication;
