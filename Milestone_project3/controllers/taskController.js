
const Task = require("../models/taskModel");

// 1. Create a new task
const createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 2. Get all tasks with filters, search and sorting
const getAllTasks = async (req, res) => {
    try {
        const filter = {};

        // Status filter
        if (req.query.status) {
            filter.status = req.query.status;
        }

        // Priority filter
        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        // Search by title
        if (req.query.search) {
            filter.title = {
                $regex: req.query.search,
                $options: "i"
            };
        }

        // Sorting
        let sort = {};

        if (req.query.sortBy === "createdAt") {
            sort.createdAt = req.query.order === "asc" ? 1 : -1;
        } else if (req.query.sortBy === "dueDate") {
            sort.dueDate = req.query.order === "asc" ? 1 : -1;
        } else {
            sort.createdAt = -1;
        }

        const tasks = await Task.find(filter).sort(sort);

        res.status(200).json({
            count: tasks.length,
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 3. Get a single task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({ task });
    } catch (error) {
        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};

// 4. Update an existing task
const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 5. Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};

// 6. Get task summary counts
const getTaskSummary = async (req, res) => {
    try {
        const totalTasks = await Task.countDocuments();

        const pendingTasks = await Task.countDocuments({
            status: "Pending"
        });

        const inProgressTasks = await Task.countDocuments({
            status: "In Progress"
        });

        const completedTasks = await Task.countDocuments({
            status: "Completed"
        });

        res.status(200).json({
            totalTasks,
            pendingTasks,
            inProgressTasks,
            completedTasks
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Export all functions
module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskSummary
};
