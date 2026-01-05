import express from "express";
import * as adminCtrl from "../controllers/admin.controller.js";

const router = express.Router();

// Dashboard
router.get("/dashboard/stats", adminCtrl.getDashboardStats);

// Users
router.get("/users",adminCtrl.getUsers);
router.post("/users", adminCtrl.createUserController);

// Kaizens
router.get("/kaizens", adminCtrl.getKaizens);
router.post("/kaizens/:kaizenId/", adminCtrl.rejectKaizenController);

// Tasks 
router.get("/tasks", adminCtrl.getTasks);
router.post("/tasks", adminCtrl.createTaskController);

// Work
router.get("/work", adminCtrl.getAllKaizenTasksController);

export default router;
