import { db } from "../config/db.js";

/**
 * Move task status forward
 * Pending → In_Progress → Completed
 */
export async function advanceTaskStatus(taskId) {
  // 1️⃣ Get current status
  const [rows] = await db.query(
    `SELECT status FROM tasks WHERE task_id = ?`,
    [taskId]
  );

  if (!rows || rows.length === 0) throw new Error("Task not found");

  const currentStatus = rows[0].status;

  let nextStatus;
  if (currentStatus === "Pending") nextStatus = "In_Progress";
  else if (currentStatus === "In_Progress") nextStatus = "Completed";
  else if (currentStatus === "Completed") nextStatus = "Completed"; // cannot move further
  else throw new Error("Invalid task status");

  // 2️⃣ Update status (set completed_on if completed)
  await db.query(
    `UPDATE tasks 
     SET status = ?, 
         completed_on = CASE WHEN ? = 'Completed' THEN NOW() ELSE completed_on END 
     WHERE task_id = ?`,
    [nextStatus, nextStatus, taskId]
  );

  // 3️⃣ Return updated task
  const [updatedRows] = await db.query(
    `SELECT * FROM tasks WHERE task_id = ?`,
    [taskId]
  );

  return updatedRows[0];
}
