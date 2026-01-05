import StatusBadge from "../../-components/StatusBadge";
import { useState } from "react";
import type { Task } from "../../types";
import { api } from "../../api/api"; // Make sure api.ts exports 'api'

interface Props {
  task: Task;
}

export default function TaskCard({ task }: Props) {
  const [showDetails, setShowDetails] = useState(false);
  const [status, setStatus] = useState(task.status);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleAdvanceStatus = async () => {
    if (status === "Completed") return; // can't move forward

    try {
      setIsUpdating(true);
      const res = await api.patch(`/task/${task.taskid}/advance`);
      setStatus(res.data.data.status); // update UI with new status
    } catch (err) {
      console.error("Failed to advance task:", err);
      // alert("Failed to advance task. Try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm space-y-2">
      <h3 className="font-semibold text-gray-800">{task.title}</h3>

      <div className="flex justify-between text-sm text-gray-500">
        <span>{task.taskid}</span>
        <StatusBadge status={status} />
      </div>

      <div className="text-xs text-gray-400">
        Assigned On: {new Date(task.assignedOn).toLocaleString()}
      </div>

      <div className="text-xs text-gray-400">
        Expected Time: {task.expectedTime} hrs
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-blue-500 underline text-sm"
        >
          {showDetails ? "Hide Details" : "View Details"}
        </button>

        {/* Advance Status Button */}
        {status !== "Completed" && (
          <button
            onClick={handleAdvanceStatus}
            disabled={isUpdating}
            className="mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
          >
            {isUpdating ? "Updating..." : "Move Forward"}
          </button>
        )}
      </div>

      {showDetails && (
        <div className="text-gray-700 text-sm mt-2 space-y-1">
          <p>Kaizen ID: {task.kaizenId}</p>
          <p>
            Completed On:{" "}
            {task.completedOn
              ? new Date(task.completedOn).toLocaleString()
              : "Not completed"}
          </p>
        </div>
      )}
    </div>
  );
}
