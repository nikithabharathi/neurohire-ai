// =========================
// CONFIRM SERVER IS RUNNING
// =========================
console.log("🔥 THIS server.js FILE IS RUNNING");

// =========================
// LOAD ENV
// =========================
require("dotenv").config();

// =========================
// IMPORTS
// =========================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// =========================
// MODELS
// =========================
const Student = require("./models/Student");
const Company = require("./models/Company");
const Internship = require("./models/Internship");

// =========================
// APP SETUP
// =========================
const app = express();
app.use(cors());
app.use(express.json());

// =========================
// BASIC ROUTE
// =========================
app.get("/", (req, res) => {
  res.send("NeuroHire backend running 🚀");
});

// =========================
// DB CONNECTION
// =========================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err.message));

// =========================
// ✅ SPAM RULE ENGINE (FIXED)
// =========================
const spamRules = {
  "registration fee": 40,
  "pay fee": 40,
  "deposit required": 40,
  "training fee": 35,

  "whatsapp": 30,
  "telegram": 30,
  "whatsapp-only": 30,

  "no interview": 30,
  "no skills": 25,
  "no skills required": 30,

  "100% placement": 25,
  "placement guarantee": 30,
  "guaranteed": 20,

  "earn ₹": 25,
  "earn rs": 25,
  "earn money": 25,
  "earn fast": 30,

  "limited seats": 20,
  "apply now": 15,
  "act fast": 15,
};

function calculateSpamScore(text = "") {
  let score = 0;
  const lower = text.toLowerCase();

  for (const rule in spamRules) {
    if (lower.includes(rule)) {
      score += spamRules[rule];
    }
  }

  return Math.min(score, 100);
}

// =========================
// STUDENT REGISTER
// =========================
app.post("/student/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const exists = await Student.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Student already exists" });

    const hashed = await bcrypt.hash(password, 10);
    await Student.create({ email, password: hashed, isVerified: true });

    res.json({ message: "Student registered successfully" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// =========================
// STUDENT LOGIN
// =========================
app.post("/student/login", async (req, res) => {
  const { email, password } = req.body;
  const student = await Student.findOne({ email });
  if (!student)
    return res.status(404).json({ message: "Student not found" });

  const ok = await bcrypt.compare(password, student.password);
  if (!ok)
    return res.status(401).json({ message: "Invalid password" });

  const token = jwt.sign(
    { id: student._id, role: "student" },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "7d" }
  );

  res.json({ message: "Login successful", token });
});

// =========================
// COMPANY REGISTER
// =========================
app.post("/company/register", async (req, res) => {
  try {
    const { companyName, email, password } = req.body;

    const domain = email.split("@")[1];
    const blocked = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];
    if (blocked.includes(domain))
      return res.status(400).json({ message: "Use company email" });

    const exists = await Company.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Company already exists" });

    const hashed = await bcrypt.hash(password, 10);
    await Company.create({
      companyName,
      email,
      domain,
      password: hashed,
      isVerified: true,
    });

    res.json({ message: "Company registered successfully" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// =========================
// COMPANY LOGIN
// =========================
app.post("/company/login", async (req, res) => {
  const { email, password } = req.body;
  const company = await Company.findOne({ email });
  if (!company)
    return res.status(404).json({ message: "Company not found" });

  const ok = await bcrypt.compare(password, company.password);
  if (!ok)
    return res.status(401).json({ message: "Invalid password" });

  const token = jwt.sign(
    { id: company._id, role: "company" },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "7d" }
  );

  res.json({
    message: "Company login successful",
    token,
    companyName: company.companyName,
  });
});

// =========================
// ✅ POST INTERNSHIP (SPAM WORKS)
// =========================
app.post("/company/internship", async (req, res) => {
  try {
    const { title, skills, duration, location, stipend, perks } = req.body;

    const combinedText = `
${title}
${skills || ""}
${perks || ""}
${duration}
${location}
${stipend}
`;

    const spamScore = calculateSpamScore(combinedText);

    if (spamScore >= 75) {
      return res.json({
        spamScore,
        message: "Internship blocked as spam",
      });
    }

    const internship = await Internship.create({
      title,
      skills,
      duration,
      location,
      stipend,
      perks,
      spamScore,
    });

    res.json({
      message: "Internship posted successfully",
      spamScore,
      internship,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", spamScore: 0 });
  }
});

// =========================
// GET INTERNSHIPS
// =========================
app.get("/internships", async (req, res) => {
  const internships = await Internship.find().sort({ createdAt: -1 });
  res.json(internships);
});

// =========================
// START SERVER
// =========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
