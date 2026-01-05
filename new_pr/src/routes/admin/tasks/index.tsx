import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { type Task } from "../types"; // for TaskTable and API mapping
import TaskTable from "./components/TaskTable";
import TaskReviewModal from "./components/TaskReviewModal";
import WorkFilters from "./components/TaskFilters";
import { getTasks, approveTask, rejectTask} from "../api/api";

export const Route = createFileRoute("/admin/tasks/")({
  component: TasksPage,
});

export default function TasksPage() {
  const queryClient = useQueryClient();

  const [modalOpen, setModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  /* -------------------- Fetch Tasks -------------------- */
  const { data: apiTasks, isLoading, isError } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
    refetchInterval: 10000,
  });

  /* -------------------- Map API Response -------------------- */
const tasks: Task[] = useMemo(() => {
  if (!apiTasks) return [];
  return apiTasks.map((t: any) => ({
    id: t.id,
    taskId: t.task_id,
    kaizenId: t.kaizen_id,
    title: t.title || "Untitled Task",
    assignedTo: t.assignedTo,
    status: t.status,
    expectedTime: t.expectedTime,
    assignedOn: t.assigned_on,
    completedOn: t.completed_on,
    
    // Required by Task type
    department: t.department || "", // empty string if not available
    beforeMedia: t.beforeMedia || "",
    afterMedia: t.afterMedia || "",
  }));
}, [apiTasks]);



  /* -------------------- Filtered Tasks -------------------- */
const filteredTasks = useMemo(() => {
  return tasks.filter((t) =>
    (t.title || "").toLowerCase().includes(searchTerm.toLowerCase())
  );
}, [tasks, searchTerm]);


  /* -------------------- Mutations -------------------- */
  const approveMutation = useMutation({
    mutationFn: (id: number) => approveTask(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const rejectMutation = useMutation({
    mutationFn: (id: number) => rejectTask(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  /* -------------------- Handlers -------------------- */
  const handleRowClick = (task: Task) => {
    setCurrentTask(task);
    setModalOpen(true);
  };

  const handleApprove = () => {
    if (currentTask) approveMutation.mutate(currentTask.id);
    setModalOpen(false);
  };

  const handleReject = () => {
    if (currentTask) rejectMutation.mutate(currentTask.id);
    setModalOpen(false);
  };

  /* -------------------- Loading/Error -------------------- */
  if (isLoading) return <div className="text-gray-500">Loading tasks...</div>;
  if (isError) return <div className="text-red-500">Failed to load tasks</div>;

  /* -------------------- UI -------------------- */
  return (
    <div className="space-y-4 w-full md:max-w-[530px] lg:max-w-full">
      <h2 className="text-xl font-bold">Tasks</h2>
      <WorkFilters onSearch={setSearchTerm} />

      {/* Tasks Table */}
      <TaskTable tasks={filteredTasks} onRowClick={handleRowClick} />

      {/* Review Modal */}
      <TaskReviewModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        taskTitle={currentTask?.title}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
