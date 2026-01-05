import { db } from "../config/db.js";

export const fetchAllUsers = async () => {
    const [rows] = await db.query(`
        SELECT * FROM users ORDER BY id DESC
        `);
        return rows;
}

export const fetchStats = async () => {
  const [rows] = await db.query(`
    SELECT 
      (SELECT COUNT(*) FROM kaizens) as totalIdeas,
      (SELECT COUNT(*) FROM kaizens WHERE approval_state = 'Approved') as approvedIdeas,
      (SELECT COUNT(*) FROM kaizens WHERE approval_state = 'Pending') as pendingIdeas,
      (SELECT COUNT(*) FROM kaizens WHERE approval_state = 'Rejected') as rejectedIdeas
  `);
  return rows[0];
};

export const fetchAllKaizens = async () => {
  const [rows] = await db.query(`
    SELECT kaizen_id, title, description, department, submitted_by, approval_state, date_of_submission
    FROM kaizens ORDER BY kaizen_id DESC
  `);
  return rows;
};

export const fetchAllTasks = async () => {
  const [rows] = await db.query(`
    SELECT 
      t.id,
      k.title,
      u.user_name AS assignedTo,
      t.assigned_on AS assignedOn,
      t.status,
      k.department,
      t.completed_on,
      t.expected_time AS expectedTime,
      k.before_media AS beforeText,
      k.after_media AS afterText
    FROM tasks t
    LEFT JOIN kaizens k ON t.kaizen_id = k.kaizen_id
    LEFT JOIN users u ON t.assigned_to = u.user_id
    ORDER BY t.id DESC
  `);
  return rows;
};

export const createTaskWithId = async ({ kaizenId, userId, expectedTime }) => {
  // 1️⃣ Get last valid task_id only
  const [rows] = await db.query(`
    SELECT task_id
    FROM tasks
    WHERE task_id LIKE 'TASK-%'
    ORDER BY id DESC
    LIMIT 1
  `);

  let nextNumber = 1;

  if (rows.length > 0 && rows[0].task_id) {
    const match = rows[0].task_id.match(/\d+/);
    if (match) {
      nextNumber = parseInt(match[0], 10) + 1;
    }
  }

  const task_id = `TASK-${String(nextNumber).padStart(3, "0")}`;

  // 2️⃣ Calculate expected duration in hours
  const assignedOn = new Date(); // NOW
  const expectedDate = new Date(expectedTime);

  let durationHours = Math.ceil(
    (expectedDate.getTime() - assignedOn.getTime()) / (1000 * 60 * 60)
  );

  if (durationHours < 0) durationHours = 0; // prevent negative values

  // 3️⃣ Insert task
  const [result] = await db.query(
    `
    INSERT INTO tasks
    (task_id, kaizen_id, assigned_to, assigned_on, status, expected_time)
    VALUES (?, ?, ?, NOW(), 'Pending', ?)
    `,
    [task_id, kaizenId, userId, durationHours]
  );

  // 4️⃣ Update kaizen approval_state → Approved
  await db.query(
    `UPDATE kaizens SET approval_state = 'Approved' WHERE kaizen_id = ?`,
    [kaizenId]
  );

  return {
    id: result.insertId,
    task_id,
    kaizenId,
    userId,
    status: "Pending",
    expectedTime: durationHours,
  };
};





export const createUserWithId = async ({
  user_name,
  email,
  phone,
  role,
  department,
}) => {
  // 1 Get last user_id
  const [lastUser] = await db.query(`
    SELECT user_id
    FROM users
    ORDER BY id DESC
    LIMIT 1
  `);

  let newIdNumber = 1;

  if (lastUser.length > 0) {
    const lastIdNum = parseInt(
      lastUser[0].user_id.replace("USR", ""),
      10
    );
    newIdNumber = lastIdNum + 1;
  }

  const user_id = "USR" + String(newIdNumber).padStart(3, "0");

  // 2 Insert user
  const [result] = await db.query(
    `INSERT INTO users 
     (user_id, user_name, email, phone, role, department, created_at)
     VALUES (?, ?, ?, ?, ?, ?, NOW())`,
    [user_id, user_name, email, phone, role, department]
  );

  // 3 Return created user
  return {
    id: result.insertId,
    user_id,
    user_name,
    email,
    phone,
    role,
    department,
  };
};

