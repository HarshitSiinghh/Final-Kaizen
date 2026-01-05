import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Kaizen } from "../types";
import KaizenFilters from "./components/KaizenFilters";
import KaizenTable from "./components/KaizenTable";
import AssignWorkModal from "./components/AssignWorkModal";
import {
  getKaizens,
  rejectKaizen,
  assignKaizenTask,
  type Kaizen as ApiKaizen,
} from "../api/api";


export const Route = createFileRoute("/admin/kaizens/")({
  component: KaizensPage,
});

function KaizensPage() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");

  const [assignOpen, setAssignOpen] = useState(false);
  const [selectedKaizen, setSelectedKaizen] = useState<Kaizen | null>(null);

  /* -------------------- Fetch Kaizens -------------------- */
  const { data: apiKaizens, isLoading, isError } = useQuery({
    queryKey: ["kaizens"],
    queryFn: getKaizens,
    refetchInterval: 10000,
  });

  // Map API response to frontend-friendly format
  const kaizens: Kaizen[] = useMemo(() => {
    if (!apiKaizens) return [];
    return apiKaizens.map((k: ApiKaizen) => ({
      id: k.kaizen_id,
      title: k.title,
      description: k.description,
      department: k.department,
      submittedBy: k.submitted_by,
      status: k.approval_state,
      submittedAt: k.date_of_submission,
    }));
  }, [apiKaizens]);

  /* -------------------- Mutations -------------------- */
  // const approveMutation = useMutation({
  //   mutationFn: (kaizenId: string) => approveKaizen(kaizenId),
  //   onSuccess: () => queryClient.invalidateQueries({ queryKey: ["kaizens"] }),
  // });

  const rejectMutation = useMutation({
    mutationFn: (kaizenId: string) => rejectKaizen(kaizenId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["kaizens"] }),
  });

  const assignMutation = useMutation({
    mutationFn: assignKaizenTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["kaizens"] }),
  });

  /* -------------------- Actions -------------------- */
  const handleApproveClick = (kaizen: Kaizen) => {
    setSelectedKaizen(kaizen);
    setAssignOpen(true);
  };

  const handleRejectClick = (kaizen: Kaizen) => {
    rejectMutation.mutate(kaizen.id);
  };

  const handleAssignTask = (payload: { kaizenId: string; userId: string; expectedTime: string }) => {
    assignMutation.mutate(payload);
    setAssignOpen(false);
    setSelectedKaizen(null);
  };

  /* -------------------- Filtered Kaizens -------------------- */
  const filteredKaizens = useMemo(() => {
    return kaizens.filter((k) => {
      const term = search.toLowerCase();
      return (
        (k.title.toLowerCase().includes(term) ||
         k.submittedBy.toLowerCase().includes(term) ||
         k.department.toLowerCase().includes(term)) &&
        (!department || k.department === department) &&
        (!status || k.status === status)
      );
    });
  }, [kaizens, search, department, status]);

  if (isLoading) return <div className="text-gray-500">Loading kaizens...</div>;
  if (isError) return <div className="text-red-500">Failed to load kaizens</div>;

  return (
    <div className="space-y-4 w-full md:max-w-132.5 lg:max-w-full">
      <h2 className="text-xl font-bold">Kaizens</h2>

      <KaizenFilters
        search={search}
        department={department}
        status={status}
        onSearchChange={setSearch}
        onDepartmentChange={setDepartment}
        onStatusChange={setStatus}
      />

      <KaizenTable
        kaizens={filteredKaizens}
        onApprove={handleApproveClick}
        onReject={handleRejectClick}
      />

      {selectedKaizen && (
        <AssignWorkModal
          open={assignOpen}
          onClose={() => setAssignOpen(false)}
          defaultKaizen={selectedKaizen}
          onSubmit={handleAssignTask}
        />
      )}
    </div>
  );
}

export default KaizensPage;
