import { db } from "../config/db.js";

export const fetchUserStats = async (userId) => {
  const [rows] = await db.query(
    `
    SELECT 
      COUNT(*) as totalIdeas,
      SUM(approval_state = 'Approved') as approvedIdeas,
      SUM(approval_state = 'Pending') as pendingIdeas,
      SUM(approval_state = 'Rejected') as rejectedIdeas
    FROM kaizens
    WHERE submitted_by = ?
    `,
    [userId]
  );

  return rows[0];
};


export const getTasksByUserId = async (userId) => {
  const [rows] = await db.query(`
    SELECT 
      t.task_id,
      t.kaizen_id,
      k.title AS kaizen_title,   -- join to get Kaizen title
      k.description,
      t.assigned_to,
      t.assigned_on,
      t.completed_on,
      t.status,
      t.expected_time
    FROM tasks t
    JOIN kaizens k ON t.kaizen_id = k.kaizen_id
    WHERE t.assigned_to = ?
    ORDER BY t.assigned_on DESC
  `, [userId]);

  return rows;
};



export const getKaizensByUserId = async (userId) => {
  const [rows] = await db.query(`
    SELECT t.* 
    FROM kaizens t
    WHERE t.submitted_by = ?
    ORDER BY t.submitted_by DESC
  `, [userId]);

  return rows;
};

export const updateUserTaskStatus = async (taskId, userId, status) => {
  // Verify the task actually belongs to this user before updating
  const [task] = await db.query(`
    SELECT t.id FROM tasks t
    JOIN meddolic_user_details u ON t.assigned_to = u.name
    WHERE t.id = ? AND u.user_id = ?
  `, [taskId, userId]);

  if (task.length === 0) {
    throw new Error("Task not found or unauthorized");
  }

  await db.query(
    "UPDATE tasks SET status = ? WHERE id = ?",
    [status, taskId]
  );

  return { taskId, status };
};


export const createKaizenWithId = async ({ title, description, department, submitted_by }) =>{
  // 1️⃣ Get the last Kaizen ID
  const [rows] = await db.query(`
    SELECT kaizen_id
    FROM kaizens
    WHERE kaizen_id LIKE 'KZN-%'
    ORDER BY id DESC
    LIMIT 1
  `);

  let nextNumber = 1;
  if (Array.isArray(rows) && rows.length > 0 && rows[0].kaizen_id) {
    const match = rows[0].kaizen_id.match(/\d+/);
    if (match) nextNumber = parseInt(match[0], 10) + 1;
  }

  const kaizen_id = `KZN-${String(nextNumber).padStart(3, "0")}`;

  // 2️⃣ Insert into the kaizens table
  const [result] = await db.query(
    `
    INSERT INTO kaizens
    (kaizen_id, title, description, department, submitted_by, date_of_submission)
    VALUES (?, ?, ?, ?, ?, NOW())
    `,
    [kaizen_id, title, description, department, submitted_by]
  );

  // 3️⃣ Fetch the newly created Kaizen
  const [newKaizenRows] = await db.query(
    `SELECT * FROM kaizens WHERE kaizen_id = ?`,
    [kaizen_id]
  );

  return newKaizenRows[0];
}
