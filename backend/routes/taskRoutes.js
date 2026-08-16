const express = require("express");

const router = express.Router();

const taskController = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");

// All task routes require authentication
router.use(authMiddleware);

// Create task
router.post("/", taskController.createTask);

// Get all logged-in user's tasks
router.get("/", taskController.getTasks);

// Get single task
router.get("/:id", taskController.getTask);

// Update task
router.put("/:id", taskController.updateTask);

// Delete task
router.delete("/:id", taskController.deleteTask);


module.exports = router;