const express = require("express");
// const mongoose = require("mongoose");
const cors = require("cors");
const authMiddleware = require("./middleware/auth");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB connected"));

app.use("/api/auth", require("./routes/auth"));

app.get("/api/verify", authMiddleware, (req, res) => {
  res.json("Welcome to protected dashboard");
});

app.get("/", (req, res) => {
  res.send("Hello CodeSandbox!");
});

app.listen(3000, () => console.log("Server running"));
