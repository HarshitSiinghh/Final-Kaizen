import { useState } from "react";
import { Search } from "lucide-react";

export default function UserFilters({ onSearch }: { onSearch?: (term: string) => void }) {
  const [search, setSearch] = useState("");

  const handleSearch = (value: string) => {
    setSearch(value);
    onSearch?.(value);
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-4 items-center">
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-full md:w-64 focus-within:ring-2 focus-within:ring-blue-500 transition">
        <Search className="w-5 h-5 text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full text-sm outline-none text-gray-700"
        />
      </div>
    </div>
  );
}
