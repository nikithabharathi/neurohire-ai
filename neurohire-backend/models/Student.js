const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  email: String,
  password: String,
  isVerified: Boolean
});

module.exports = mongoose.model("Student", studentSchema);
