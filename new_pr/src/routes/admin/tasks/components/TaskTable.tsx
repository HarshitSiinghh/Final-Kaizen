import { useState, type ReactNode } from "react";
import StatusBadge from "../../-components/StatusBadge";
import type { Task } from "../../types"; // for TaskTable and API mapping
 // for TaskTable and API mapping


interface TaskTableProps {
  tasks: Task[];
  onRowClick?: (task: Task) => void;
}

export default function TaskTable({ tasks }: TaskTableProps) {

  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-xl shadow-sm">
        <table className="min-w-full bg-white rounded-xl text-sm shadow-sm overflow-x-auto">
          <thead className="bg-gray-100 ">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-700">ID</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Title</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Assigned To</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Department</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Expected Time</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr
                key={task.id}
                className="border-t border-gray-200 hover:bg-gray-50 cursor-pointer transition"
                
              >
                <td className="px-4 py-3">{task.id}</td>
                <td className="px-4 py-3">{task.title}</td>
                <td className="px-4 py-3">{task.assignedTo}</td>
                <td className="px-4 py-3">{task.department}</td>
                <td className="px-4 py-3">{task.expectedTime} h</td>
                <td className="px-4 py-3"><StatusBadge status={task.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-xl shadow-sm p-4 cursor-pointer hover:shadow-md transition"
          >
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-500 text-sm">#{task.id}</span>
              <StatusBadge status={task.status} />
            </div>
            <h3 className="font-semibold text-gray-800">{task.title}</h3>
            <p className="text-gray-500 text-sm">Assigned To: {task.assignedTo}</p>
            <p className="text-gray-500 text-sm">Department: {task.department}</p>
            <p className="text-gray-500 text-sm">Expected Time: {task.expectedTime}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
