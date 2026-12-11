const express = require("express");
const router = express.Router();

const authMiddleware = require("../midlleware/authmiddleware");
const authorizeRole = require("../midlleware/rolemiddleware");

const {
    createTask,
    getAllTasks,
    getTaskById,
    deleteTask
} = require("../controller/taskController");

router.post("/", authMiddleware, authorizeRole("admin"), createTask);
router.post("/createtask", authMiddleware, authorizeRole("admin"), createTask);
router.get("/gettask", authMiddleware, authorizeRole("admin"), getAllTasks);
router.get("/gettask/:id", authMiddleware, authorizeRole("admin"), getTaskById);
router.delete("/deletetask/:id", authMiddleware, authorizeRole("admin"), deleteTask);

module.exports = router;