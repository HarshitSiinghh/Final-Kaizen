import { useState } from "react";
import { Search } from "lucide-react";

export default function TaskFilters({
  onSearch,
}: {
  onSearch?: (term: string) => void;
}) {
  const [search, setSearch] = useState("");

  const handleSearch = (value: string) => {
    setSearch(value);
    onSearch?.(value);
  };

  return (
    <div className="flex flex-col md:flex-row gap-3 mb-4">
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-full md:w-64 focus-within:ring-2 focus-within:ring-blue-500 transition">
        <Search className="w-4 h-4 text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search by Title"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400"
        />
      </div>
    </div>
  );
}
