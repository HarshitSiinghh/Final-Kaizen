import express from "express";
import cors from "cors";
import adminRoutes from "./routes/admin.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js"; // You can keep this for testing later
import taskRoutes from "./routes/task.routes.js"

const app = express();
app.use(cors());
app.use(express.json());

// All routes are now "open" for testing
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/task", taskRoutes);

export default app;