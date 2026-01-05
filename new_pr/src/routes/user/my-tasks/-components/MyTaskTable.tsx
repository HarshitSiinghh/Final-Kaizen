import type { Task } from "../../types";
import StatusBadge from "../../-components/StatusBadge";
import { useState } from "react";
import { api } from "../../api/api"; // Make sure api.ts exports 'api'

interface Props {
  tasks: Task[];
}

export default function TasksTable({ tasks }: Props) {
  // Local state for tasks to allow updating status dynamically
  const [taskList, setTaskList] = useState<Task[]>(tasks);
  const [updatingTaskId, setUpdatingTaskId] = useState<string | null>(null);

  const handleAdvanceStatus = async (task: Task) => {
    if (task.status === "Completed") return; // can't move forward
    try {
      setUpdatingTaskId(task.taskid);
      const res = await api.patch(`/task/${task.taskid}/advance`);
      const newStatus = res.data.data.status;

      // Update task list locally
      setTaskList((prev) =>
        prev.map((t) =>
          t.taskid === task.taskid ? { ...t, status: newStatus } : t
        )
      );
    } catch (err) {
      console.error("Failed to advance task:", err);
      // alert("Failed to advance task. Try again.");
    } finally {
      setUpdatingTaskId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left">Task ID</th>
            <th className="px-4 py-3 text-left">Title</th>
            <th className="px-4 py-3 text-left">Kaizen ID</th>
            <th className="px-4 py-3 text-left">Assigned On</th>
            <th className="px-4 py-3 text-left">Expected (hrs)</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {taskList.map((t) => (
            <tr
              key={t.taskid}
              className="border-t border-gray-200 hover:bg-gray-50"
            >
              <td className="px-4 py-3">{t.id}</td>
              <td className="px-4 py-3">{t.title}</td>
              <td className="px-4 py-3">{t.kaizenId}</td>
              <td className="px-4 py-3">
                {new Date(t.assignedOn).toLocaleString()}
              </td>
              <td className="px-4 py-3">{t.expectedTime}</td>
              <td className="px-4 py-3">
                <StatusBadge status={t.status} />
              </td>
              <td className="px-4 py-3">
                {t.status !== "Completed" && (
                  <button
                    onClick={() => handleAdvanceStatus(t)}
                    disabled={updatingTaskId === t.taskid}
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
                  >
                    {updatingTaskId === t.taskid ? "Updating..." : "Move Forward"}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
