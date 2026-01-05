import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Kaizen } from "../types";
import { getKaizens, type ApiKaizen } from "../api/api";
import KaizenTable from "./-components/KaizenTable";

export const Route = createFileRoute("/user/my-kaizens/")({
  component: KaizensPage,
});

const userId = "USR008";

function KaizensPage() {
  const { data: apiResponse, isLoading, isError } = useQuery({
    queryKey: ["my-kaizens", userId],
    queryFn: () => getKaizens(userId),
    refetchInterval: 10000,
  });

  const kaizens: Kaizen[] = useMemo(() => {
    if (!apiResponse || !Array.isArray(apiResponse.data)) return [];

    return apiResponse.data.map((k: ApiKaizen) => ({
      id: k.kaizen_id,
      title: k.title,
      description: k.description,
      department: k.department,
      status: k.approval_state, // ✅ FIXED
      submittedAt: k.date_of_submission,
    }));
  }, [apiResponse]);

  if (isLoading) return <div className="text-gray-500">Loading kaizens...</div>;
  if (isError) return <div className="text-red-500">Failed to load kaizens</div>;

  return (
    <div className="space-y-4 w-full md:max-w-132.5 lg:max-w-full">
      <h2 className="text-xl font-bold">My Kaizens</h2>
      <KaizenTable kaizens={kaizens} />
    </div>
  );
}

export default KaizensPage;
