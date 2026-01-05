import express from "express";
import * as userCtrl from "../controllers/user.controller.js";

const router = express.Router();

// AUTH REMOVED: Passing userId as a parameter for now
router.get("/my-tasks/:userId", userCtrl.getMyTasks);
router.get("/my-kaizens/:userId", userCtrl.getMyKaizens);
router.patch("/tasks/:taskId/status", userCtrl.updateTaskStatus);
router.get("/stats/:userId", userCtrl.getUserDashboardStats);
router.post("/kaizens",userCtrl.createKaizenController);

export default router;