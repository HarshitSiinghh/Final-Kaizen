import { Search } from "lucide-react";

interface Props {
  search: string;
  department: string;
  status: string;
  onSearchChange: (v: string) => void;
  onDepartmentChange: (v: string) => void;
  onStatusChange: (v: string) => void;
}

export default function KaizenFilters({
  search,
  department,
  status,
  onSearchChange,
  onDepartmentChange,
  onStatusChange,
}: Props) {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-4">
      {/* Search */}
      <div className="flex items-center gap-2 px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 rounded-lg bg-gray-100 w-full md:w-64">
        <Search className="w-4 h-4 text-gray-400 " />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search kaizens"
          className="bg-transparent outline-none text-sm w-full text-gray-700"
        />
      </div>

      {/* Department */}
      <select
        value={department}
        onChange={(e) => onDepartmentChange(e.target.value)}
        className="bg-gray-100 text-sm px-3 py-2 rounded-lg outline-none w-full md:w-48"
      >
        <option value="">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>

      {/* Status */}
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="bg-gray-100 text-sm px-3 py-2 rounded-lg outline-none w-full md:w-40"
      >
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
  );
}
