import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import CompletedFilters from "./components/CompletedFilters";
import CompletedWorkTable from "./components/CompletedTable";
import { getWorkItems, type WorkItem } from "../api/api";

export const Route = createFileRoute("/admin/completed/")({
  component: CompletedPage,
});

export default function CompletedPage() {
  const [search, setSearch] = useState("");

  const { data: workItems, isLoading, isError } = useQuery({
    queryKey: ["work-items"],
    queryFn: getWorkItems,
    refetchInterval: 10000,
  });

  // ✅ Filter Completed + Search
  const completedItems = useMemo(() => {
    if (!workItems) return [];

    return workItems.filter(
      (item): item is WorkItem & { status: "Completed" } =>
        item.status === "Completed" &&
        ((item.title || "").toLowerCase().includes(search.toLowerCase()) ||
         (item.assignedTo || "").toLowerCase().includes(search.toLowerCase()))
    );
  }, [workItems, search]);

  if (isLoading)
    return <div className="text-gray-500">Loading completed tasks...</div>;
  if (isError)
    return <div className="text-red-500">Failed to load completed tasks</div>;

  return (
    <div className="space-y-4 w-full md:max-w-132.5 lg:max-w-full">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Completed Work</h2>
      </div>

      <CompletedFilters onSearch={setSearch} />

      <CompletedWorkTable
        completedItems={completedItems}
      />
    </div>
  );
}
