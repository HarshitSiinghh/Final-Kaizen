export interface OverviewCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  color?: string; // optional color accent
}


export interface StatusBadgeProps {
  status: 'Approved' | 'Pending' | 'Rejected' | string;
}


export type KaizenStatus = "Pending" | "Approved" | "Rejected";

export type Kaizen = {
  id: string;
  title: string;
  description: string;
  department: string;
  status: "Pending" | "Approved" | "Rejected";
  submittedAt: string;
};

export interface Task {
  id: number;
  taskid: string;     // notice the lowercase "taskid"
  kaizenId: string;
  title: string;
  status: string;
  expectedTime: number;
  assignedOn: string;
  completedOn?: string | null;
}


