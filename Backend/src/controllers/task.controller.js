import { advanceTaskStatus } from "../services/task.service.js";

/**
 * PATCH /tasks/:taskId/advance
 */
export const advanceTaskController = async (req, res) => {
  try {
    const { taskId } = req.params;

    if (!taskId) {
      return res.status(400).json({ success: false, message: "Task ID required" });
    }

    const updatedTask = await advanceTaskStatus(taskId);

    res.json({ success: true, data: updatedTask });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
