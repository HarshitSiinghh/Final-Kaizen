import express from "express";
import { advanceTaskController } from "../controllers/task.controller.js";

const router = express.Router();

/**
 * PATCH /api/user/tasks/:taskId/advance
 * Moves a task forward in its status (Pending → In_Progress → Completed)
 */
router.patch("/:taskId/advance", advanceTaskController);

export default router;
