const express = require("express");
const router = express.Router();
const User = require("../Models/userData.js");
const Admin = require("../Models/adminData.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

router.post("/user/register", async (req, res) => {
    const { name, email, password, phone, location } = req.body;
  
    try {
      const existingUser = await User.findOne({ email });
      if (existingUser) return res.status(400).json({ message: "User already exists" });
  
      const newUser = new User({ name, email, password, phone, location });
      await newUser.save();
  
      const token = jwt.sign({ id: newUser._id, role: "user" }, "YOUR_SECRET_KEY", { expiresIn: "1d" });
  
      res.status(201).json({ message: "Registration successful", usertoken: token });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  });
router.post("/user/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: user._id, role: "user" }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ usertoken: token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/admin/login", async (req, res) => {
  
    const { email, password } = req.body;
    try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token=jwt.sign({id:admin._id,role:"admin"},process.env.JWT_SECRET,{expiresIn:"1d"})
    res.json({admintoken:token,message: " Admin login successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
