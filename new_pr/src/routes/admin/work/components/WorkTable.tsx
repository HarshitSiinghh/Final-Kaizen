import StatusBadge from "../../-components/StatusBadge";
import WorkCard from "./WorkCard";
import type { WorkItem } from "../../api/api";

interface WorkTableProps {
  workItems: WorkItem[];
  onRowClick?: (work: WorkItem) => void;
}

export default function WorkTable({
  workItems,
  onRowClick,
}: WorkTableProps) {
  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-xl shadow-sm">
        <table className="min-w-full bg-white rounded-xl shadow-sm text-sm">
          <thead className="bg-gray-100 text-sm text-gray-600">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-700">
                ID
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">
                Title
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">
                Assigned To
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">
                Assigned On
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {workItems.map((item) => (
              <tr
                key={item.id}
                className="border-t border-gray-200 hover:bg-gray-50 cursor-pointer transition text-sm"
                onClick={() => onRowClick?.(item)}
              >
                <td className="px-4 py-3">{item.id}</td>
                <td className="px-4 py-3">{item.title}</td>
                <td className="px-4 py-3">{item.assignedTo}</td>
                <td className="px-4 py-3">
                  {new Date(item.assignedOn).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {workItems.map((item) => (
          <div
            key={item.id}
            className="cursor-pointer"
            onClick={() => onRowClick?.(item)}
          >
            <WorkCard {...item} />
          </div>
        ))}
      </div>
    </div>
  );
}
