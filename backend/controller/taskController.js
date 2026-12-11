const Task = require("../model/task");
const User = require("../model/user");
const mongoose = require("mongoose");

// ! create a task 
const createTask = async (req, res) => {
    try {
        const { title, description, task: legacyTask, assignedBy: requestedAssignedBy } = req.body;
        const assignedBy = requestedAssignedBy || req.user?.id;
        const taskDescription = description || legacyTask;

        if (!title || !taskDescription || !assignedBy) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        if (!mongoose.Types.ObjectId.isValid(assignedBy)) {
            return res.status(400).json({
                success: false,
                message: "Invalid assignedBy user ID"
            });
        }
        const user = await User.findById(assignedBy);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        const task = await Task.create({
            title,
            description: taskDescription,
            assignedBy
        });
        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
    }catch (error) {
        res.status(500).json({
            success: false, 
            message: error.message
        });
    }}

    // ! get all task ( admin can access )
    const getAllTasks = async (req, res) => {
        try {
            const tasks = await Task.find().populate("assignedBy", "name email");
            return res.status(200).json({
                success: true,
                message: "Tasks retrieved successfully",
                data: tasks
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    //? get task by id 
    const getTaskById = async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid task ID"
                });
            }

            const task = await Task.findById(req.params.id).populate("assignedBy", "name email");
            if (!task) {
                return res.status(404).json({
                    success: false,
                    message: "Task not found"
                });
            }
            return res.status(200).json({
                success: true,
                message: "Task retrieved successfully",
                data: task
            });
        } catch(error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    // ! delete task 

    const deleteTask = async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid task ID"
                });
            }
            const task = await Task.findByIdAndDelete(req.params.id);
            if (!task) {
                return res.status(404).json({
                    success: false,
                    message: "Task not found"
                });
            }
            return res.status(200).json({
                success: true,
                message: "Task deleted successfully"
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    module.exports = {
        createTask,
        getAllTasks,
        getTaskById,
        deleteTask
    };