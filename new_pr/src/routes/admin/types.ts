export interface OverviewCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  color?: string; // optional color accent
}

export interface StatusBadgeProps {
  status: 'Approved' | 'Pending' | 'Rejected' | string;
}

export interface StatusCardProps {
  title: string;
  value: number | string;
  status: 'Approved' | 'Pending' | 'Rejected' | string;
}

// admin/kaizens/types.ts
export type KaizenStatus = "Pending" | "Approved" | "Rejected";

export interface Kaizen {
  description: string;
  id: string;
  title: string;
  department: string;
  status: KaizenStatus;
  submittedBy: string;
  submittedAt: string; // ISO string from DB
}


export interface User {
  id: string;
  name: string;
}

// src/routes/admin/types.ts
export interface Task {
  id: number;
  taskId: string;
  kaizenId: string;
  title: string;
  assignedTo: string;
  status: string;
  expectedTime: number;
  assignedOn: string;
  completedOn?: string | null;

  // Optional fields required by your table
  department?: string;
  beforeText?: string;
  afterText?: string;
}


export type WorkItem = {
  id: number;
  title: string;
  assignedTo: string;
  assignedOn: string;
  status: "Pending" | "In_Progress" | "Completed";
};

