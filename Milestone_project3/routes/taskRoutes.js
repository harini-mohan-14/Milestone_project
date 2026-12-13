
const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskSummary
} = require("../controllers/taskController");

// Task Summary Route
router.get("/summary", getTaskSummary);

// CRUD Routes
router.post("/", createTask);
router.get("/", getAllTasks);
router.get("/:id", getTaskById);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
