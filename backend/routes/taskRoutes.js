const express = require("express");
const router = express.Router();

const {createtask } = require("../controller/taskController");
const authMiddleware = require("../midlleware/authmiddleware");

router.post("/", authMiddleware, createtask);

module.exports = router;