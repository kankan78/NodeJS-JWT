const jwt = require("jsonwebtoken");

const SECRET = "secret123";
const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) return res.status(401).json({ Error: "No token" });

  try {
    const verified = jwt.verify(token, SECRET);
    req.user = verified;
    next();
  } catch {
    res.status(400).json({ Error: "Invalid token" });
  }
};

module.exports = authMiddleware;
