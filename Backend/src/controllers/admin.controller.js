
import * as adminService from "../services/admin.service.js";
import { db } from "../config/db.js";

// Dashboard
export const getDashboardStats = async (req, res) => {
  try {
    const stats = await adminService.fetchStats();
    res.status(200).json(stats);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Kaizens
export const getKaizens = async (req, res) => {
  try {
    const data = await adminService.fetchAllKaizens();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching kaizens" });
  }
};

// Tasks
export const getTasks = async (req, res) => {
  try {
    const tasks = await adminService.fetchAllTasks();
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching tasks" });
  }
};
export const getUsers = async (req, res) => {
  try {
    const tasks = await adminService.fetchAllUsers();
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching tasks" });
  }
};

export const createTaskController = async (req, res) => {
  try {
    const { expectedTime, kaizenId, userId } = req.body;

    // console.log("REQ BODY:", req.body);

    if (!kaizenId || !userId || !expectedTime) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const task = await adminService.createTaskWithId({
      expectedTime,
      kaizenId,
      userId,
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
};


// Approve Kaizen
export const approveKaizen = async (req, res) => {
  try {
    const { kaizenId } = req.params;
    // You can update approval_state in DB if you want
    res.status(200).json({ success: true, message: `Kaizen ${kaizenId} approved` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const rejectKaizenController = async (req, res) => {
  try {
    const { kaizenId } = req.params;
    await db.query(
      `UPDATE kaizens SET approval_state = 'Rejected' WHERE kaizen_id = ?`,
      [kaizenId]
    );

    res.status(200).json({ success: true, message: "Kaizen rejected" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to reject kaizen" });
  }
};


// Get all kaizen tasks (used for pending/completed)
export const getAllKaizenTasksController = async (req, res) => {
  try {
    const tasks = await adminService.fetchAllTasks(); // ✅ call service
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch Kaizen tasks" });
  }
};


export const createUserController = async (req, res) => {
  try {
    const { user_name, email, phone, role, department } = req.body;

    if (!user_name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    const newUser = await adminService.createUserWithId({
      user_name,
      email,
      phone,
      role,
      department,
    });

    res.status(201).json({ success: true, data: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to create user" });
  }
};
