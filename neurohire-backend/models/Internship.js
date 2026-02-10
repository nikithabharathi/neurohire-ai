const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    title: String,
    company: String,
    location: String,
    duration: String,
    stipend: String,
    spamScore: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model("Internship", internshipSchema);
