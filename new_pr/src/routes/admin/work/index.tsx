import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import WorkTable from "./components/WorkTable";
import WorkFilters from "./components/WorkFilters";
import { getWorkItems, type WorkItem } from "../api/api";

export const Route = createFileRoute("/admin/work/")({
  component: WorkPage,
});

export default function WorkPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const { data: workItems, isLoading, isError } = useQuery({
    queryKey: ["work-items"],
    queryFn: getWorkItems,
    refetchInterval: 10000,
  });

  const filteredItems = useMemo(() => {
    if (!workItems) return [];

    return workItems
      .filter(
        (item) =>
          item.status === "Pending" || item.status === "In_Progress"
      )
      .filter((item) => {
        const matchesSearch =
          (item.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.assignedTo || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesStatus =
          !statusFilter || item.status === statusFilter;

        return matchesSearch && matchesStatus;
      });
  }, [workItems, searchTerm, statusFilter]);

  if (isLoading) return <div className="text-gray-500">Loading work items...</div>;
  if (isError) return <div className="text-red-500">Failed to load work items</div>;

  return (
    <div className="space-y-4 w-full md:max-w-[530px] lg:max-w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Pending Work</h2>
      </div>

      <WorkFilters
        onSearch={setSearchTerm}
        onStatusChange={setStatusFilter}
      />

      <WorkTable workItems={filteredItems} />
    </div>
  );
}

