import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { getMyTasks, type ApiTask } from "../api/api";
import type { Task } from "../types";
import TasksTable from "./-components/MyTaskTable"; // use the reusable table
import TaskCard from "./-components/MyTaskCard";

export const Route = createFileRoute("/user/my-tasks/")({
  component: MyTasksPage,
});

const userId = "USR008";

function MyTasksPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["my-tasks", userId],
    queryFn: () => getMyTasks(userId),
  });

  const tasks: Task[] = useMemo(() => {
    if (!data) return [];

    return data.map((t: ApiTask, index: number) => ({
      id: index + 1, // just for display
      taskid: t.task_id,
      kaizenId: t.kaizen_id,
      title: t.kaizen_title,
      assignedOn: t.assigned_on,
      completedOn: t.completed_on,
      status: t.status,
      expectedTime: t.expected_time,
    }));
  }, [data]);

  if (isLoading) return <div>Loading tasks...</div>;
  if (isError) return <div>Failed to load tasks</div>;

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block rounded-xl text-sm overflow-x-auto">
        <h2 className="text-xl mb-4 font-bold">My Tasks</h2>
        <TasksTable tasks={tasks} />
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {tasks.map((t) => (
          <TaskCard key={t.taskid} task={t} />
        ))}
      </div>
    </>
  );
}

export default MyTasksPage;
