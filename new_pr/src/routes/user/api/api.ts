import axios from "axios";

/**
 * You will change this baseURL later
 */
const API_BASE_URL = "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export type DashboardStats = {
  data: any;
  totalIdeas: number;
  approvedIdeas: number;
  pendingIdeas: number;
  rejectedIdeas: number;
};

export const getUserDashboardStats = async (
  userId: string
): Promise<DashboardStats> => {
  const { data } = await api.get(`/user/stats/${userId}`);
  return data;
};

export type ApiKaizen = {
  id: number;
  kaizen_id: string;
  title: string;
  submitted_by: string;
  description: string;
  department: string;
  approval_state: "Pending" | "Approved" | "Rejected";
  date_of_submission: string;
};

export type UserKaizensResponse = {
  success: boolean;
  data: ApiKaizen[];
};

export const getKaizens = async (
  userId: string
): Promise<UserKaizensResponse> => {
  const res = await api.get(`/user/my-kaizens/${userId}`);
  return res.data;
};

export type ApiTask = {
  kaizen_title: any;
  id: number;
  title: string;
  task_id: string;
  kaizen_id: string;
  assigned_on: string;
  completed_on: string | null;
  status: "Pending" | "In_Progress" | "Completed";
  expected_time: number;
};

export const getMyTasks = async (
  userId: string
): Promise<ApiTask[]> => {
  const res = await api.get(`/user/my-tasks/${userId}`);
  return res.data;
};


export interface CreateKaizenPayload {
  title: string;
  description: string;
  department: string;
  submitted_by: string;
}

export const createKaizen = async (payload: CreateKaizenPayload) => {
  const res = await api.post("user/kaizens", payload);
  return res.data;
};


export const advanceTask = async (taskId: string) => {
  const res = await api.patch(`/tasks/${taskId}/advance`);
  return res.data;
};