import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import OverviewCard from "./-components/OverviewCard";
import QuickActions from "./-components/QuickActions";
import RecentActivity from "./-components/RecentActivity";
import { Plus, CheckCircle, AlertTriangle } from "lucide-react";
import { getDashboardStats } from "./api/api";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

export default function AdminDashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-dashboard-stats"],
    queryFn: getDashboardStats,
    refetchInterval: 10000, // real-time-ish updates
  });

  if (isLoading) {
    return <div className="text-gray-500">Loading dashboard...</div>;
  }

  if (isError || !data) {
    return <div className="text-red-500">Failed to load dashboard</div>;
  }

  return (
    <>
      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols- lg:grid-cols-4 gap-4 mb-6">
        <OverviewCard
          title="Total Ideas"
          value={data.totalIdeas}
          icon={<Plus />}
          color="bg-blue-500"
        />
        <OverviewCard
          title="Approved Ideas"
          value={data.approvedIdeas}
          icon={<CheckCircle />}
          color="bg-green-500"
        />
        <OverviewCard
          title="Pending Ideas"
          value={data.pendingIdeas}
          icon={<AlertTriangle />}
          color="bg-yellow-500"
        />
        <OverviewCard
          title="Rejected Ideas"
          value={data.rejectedIdeas}
          icon={<AlertTriangle />}
          color="bg-red-500"
        />
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <QuickActions />
      </div>

      {/* Recent Activity */}
      <div>
        <RecentActivity />
      </div>
    </>
  );
}
