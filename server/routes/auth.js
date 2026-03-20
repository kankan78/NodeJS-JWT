const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getUsers, saveUsers } = require("../helper");

const SECRET = "secret123";

//Register
router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  const users = getUsers();

  const existing = users.find((u) => u.email === email);
  if (existing) return res.status(400).json("User already exists");

  const newUser = {
    id: Date.now().toString(),
    email,
    password: hashed,
  };

  users.push(newUser);

  saveUsers(users);

  res.json("User registered");
});

//Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const users = getUsers();
  const hashed = await bcrypt.hash(password, 10);

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(400).json("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json("Wrong password");

  const accessToken = jwt.sign({ id: user.id }, SECRET, {
    expiresIn: "5m"
  });

  const refreshToken = jwt.sign({ id: user.id }, SECRET, {
    expiresIn: "1h"
  });

  res.json({ accessToken, refreshToken });
});

// Refresh token, access token genrate
router.post("/api/auth/refresh", (req, res) => {
  const { token } = req.body;

  if (!token) return res.status(401).json("No refresh token");

  try {
    const user = jwt.verify(token, SECRET);

    const newAccessToken = jwt.sign({ id: user.id }, SECRET, {
      expiresIn: "5m"
    });

    res.json({ accessToken: newAccessToken });
  } catch {
    res.status(403).json("Expired refresh token");
  }
});

// logout
router.post("/api/auth/logout", (req, res) => {
  const { token } = req.body;

  refreshTokens = refreshTokens.filter(t => t !== token);

  res.json("Logged out");
});

module.exports = router;
