const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  companyName: String,
  email: String,
  domain: String,
  password: String,
  isVerified: Boolean
});

module.exports = mongoose.model("Company", companySchema);
