import StatusBadge from "../../-components/StatusBadge";
import CompleteCard from "./CompletedCard";
import type { WorkItem } from "../../api/api";

interface CompletedWorkTableProps {
  completedItems: (WorkItem & { status: "Completed" })[];
  onRowClick?: (work: WorkItem & { status: "Completed" }) => void;
}

export default function CompletedWorkTable({
  completedItems,
  onRowClick,
}: CompletedWorkTableProps) {
  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto shadow-sm rounded-xl">
        <table className="min-w-full bg-white rounded-xl shadow-sm text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-700">ID</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Title</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Assigned To</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Assigned On</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Completed On</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {completedItems.map((item) => (
              <tr
                key={item.id}
                className="border-t border-gray-200 hover:bg-gray-50 cursor-pointer transition text-sm"
                onClick={() => onRowClick?.(item)}
              >
                <td className="px-4 py-3">{item.id}</td>
                <td className="px-4 py-3">{item.title}</td>
                <td className="px-4 py-3">{item.assignedTo}</td>
                <td className="px-4 py-3">{new Date(item.assignedOn).toLocaleString()}</td>
                <td className="px-4 py-3">{new Date(item.completed_on).toLocaleString()}</td>
                <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {completedItems.map((item) => (
          <div
            key={item.id}
            className="cursor-pointer"
            onClick={() => onRowClick?.(item)}
          >
            <CompleteCard {...item} />
          </div>
        ))}
      </div>
    </div>
  );
}
