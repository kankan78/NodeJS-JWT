const fs = require("fs-extra");
const path = require("path");

const USERS_FILE = path.join(__dirname, "../data/user.json");

// 📌 Helper: Read users
const getUsers = () => {
  const data = fs.readFileSync(USERS_FILE, "utf-8");
  return JSON.parse(data);
};

// 📌 Helper: Save users
const saveUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

module.exports = { saveUsers, getUsers };
