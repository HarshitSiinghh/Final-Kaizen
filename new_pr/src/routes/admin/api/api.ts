import axios from "axios";

/**
 * You will change this baseURL later
 */
const API_BASE_URL = "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

/* ================= DASHBOARD ================= */

export type DashboardStats = {
  totalIdeas: number;
  approvedIdeas: number;
  pendingIdeas: number;
  rejectedIdeas: number;
};


export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await api.get("/admin/dashboard/stats");
  return data;
};
export const getUserDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await api.get("/user/dashboard/stats");
  return data;
};

export type RecentActivityItem = {
  id: string;
  title: string;
  type: "created" | "approved" | "rejected";
  createdAt: string;
};

export const getRecentActivity = async (): Promise<RecentActivityItem[]> => {
  const { data } = await api.get("/admin/dashboard/recent-activity");
  return data;
};



/* ================= KAIZENS ================= */

export type Kaizen = {
  date_of_submission: any;
  description: string;
  kaizen_id: any;
  approval_state: any;
  submitted_by: any;
  id: string;
  title: string;
  department: string;
  status: "Pending" | "Approved" | "Rejected";
  submittedBy: string;
  submittedAt: string; // ISO string
};

export const getKaizens = async (): Promise<Kaizen[]> => {
  const { data } = await api.get("/admin/kaizens");
  return data;
};

export const approveKaizen = async (kaizenId: string): Promise<Kaizen> => {
  const { data } = await api.post(`/admin/kaizens/${kaizenId}/approve`);
  return data;
};

export const rejectKaizen = async (kaizenId: string): Promise<Kaizen> => {
  const { data } = await api.post(`/admin/kaizens/${kaizenId}`);
  return data;
};


export const assignKaizenTask = async (payload: {
  kaizenId: string;
  userId: string;
  expectedTime: string;
}) => {
  const { data } = await api.post("/admin/tasks", payload);
  return data;
};


/* ================= TASKS ================= */

export type Task = {
  id: number;
  title: string;
  assignedTo: string;
  completed_on:string;
  department: string;
  expectedTime: string;
  status: "Pending" | "In_Progress" | "Completed";
  beforeText: string;
  afterText: string;
};

export const getTasks = async (): Promise<Task[]> => {
  const { data } = await api.get("/admin/tasks");
  return data;
};

export const approveTask = async (taskId: number): Promise<Task> => {
  const { data } = await api.post(`/admin/tasks/${taskId}/approve`);
  return data;
};

export const rejectTask = async (taskId: number): Promise<Task> => {
  const { data } = await api.post(`/admin/tasks/${taskId}/reject`);
  return data;
};


/* ================= USERS ================= */

/** Backend response shape */
export type ApiUser = {
  id: number;
  user_id: string;
  user_name: string;
  email: string;
  phone: number;
  role: string;
  department: string;
  created_at: string;
};

/** Frontend/UI shape */
export type User = {
  id: number;
  userId: string;
  name: string;
  email: string;
  role: string;
};

/* ---------- Get Users ---------- */
export const getUsers = async (): Promise<User[]> => {
  const { data } = await api.get<ApiUser[]>("/admin/users");

  return data.map(u => ({
    id: u.id,
    userId: u.user_id,
    name: u.user_name,
    email: u.email,
    role: u.role,
  }));
};

/* ---------- Create User ---------- */
export const createUser = async (payload: {
  user_name: string;
  email: string;
  phone: number;
  role: string;
  department: string;
}): Promise<User> => {
  const { data } = await api.post<ApiUser>("/admin/users", payload);

  return {
    id: data.id,
    userId: data.user_id,
    name: data.user_name,
    email: data.email,
    role: data.role,
  };
};


/* ================= WORK ================= */

export type WorkStatus = "Pending" | "In_Progress" | "Completed";

export type WorkItem = {
  id: number;
  title: string;
  assignedTo: string;
  assignedOn: string; // ISO string
  status: WorkStatus;
  completed_on: string;
};

/**
 * Fetch ALL work (pending + in progress + completed)
 */
export const getWorkItems = async (): Promise<WorkItem[]> => {
  const { data } = await api.get("/admin/work");
  return data;
};

