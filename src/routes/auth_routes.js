const express = require("express");
const routes = express.Router();
const { login } = require("../controllers/auth");
const { userDetailByID } = require("../controllers/users");
const authenticateToken = require("../middleware/auth");

routes.post("/login", login);
routes.get("/:id", userDetailByID);

module.exports = routes;
