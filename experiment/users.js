require("dotenv").config();

const users = [
  { role: "admin", email: process.env.ADMIN_USER, password: process.env.ADMIN_PASS },
  { role: "user", email: process.env.USER_USER, password: process.env.USER_PASS }
];

module.exports = users;
