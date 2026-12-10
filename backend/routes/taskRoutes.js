const express = require("express");
const router = express.Router();

const {createtask } = require("../controller/taskController");
const authMiddleware = require("../midlleware/authmiddleware");

router.post("/task",authMiddleware,createtask);

module.exports = router;