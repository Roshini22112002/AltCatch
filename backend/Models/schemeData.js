const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  eligibility: { 
    type: String 
  },
  lastDate: { 
    type: Date 
  } 
}, { timestamps: true });

module.exports = mongoose.model("schemes", schemeSchema);
