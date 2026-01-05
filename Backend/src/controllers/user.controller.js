import * as userService from "../services/user.service.js";

export const getUserDashboardStats = async (req, res) => {
   try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const stats = await userService.fetchUserStats(userId);

    return res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("Error fetching user kaizen stats:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getMyTasks = async (req, res) => {
  try {
    const { userId } = req.params; 
    const tasks = await userService.getTasksByUserId(userId);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
    console.log(error);
  }
};
export const getMyKaizens = async (req, res) => {
  try {
    const { userId } = req.params; 
    const tasks = await userService.getKaizensByUserId(userId);
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
    console.log(error);
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;
    // For simple mode, we skip userId verification
    const result = await userService.updateUserTaskStatus(taskId, null, status);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createKaizenController = async(req, res) =>{
  try {
    const { title, description, department, submitted_by } = req.body;

    if (!title || !description || !department || !submitted_by) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const kaizen = await userService.createKaizenWithId({ title, description, department, submitted_by });

    res.status(201).json({
      success: true,
      kaizen,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to create Kaizen",
    });
  }
}