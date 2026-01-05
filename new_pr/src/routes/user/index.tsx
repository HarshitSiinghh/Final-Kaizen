import { createFileRoute } from '@tanstack/react-router'
import OverviewCard from './-components/OverviewCard';
import { AlertTriangle, CheckCircle, Plus } from 'lucide-react';
import RecentActivity from '../admin/-components/RecentActivity';
import { useQuery } from '@tanstack/react-query';
import { getUserDashboardStats } from './api/api';

export const Route = createFileRoute('/user/')({
  component: UserDashboard,
})

function UserDashboard() {

  const userId = "USR008"

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-dashboard-stats"],
    queryFn: ()=> getUserDashboardStats(userId),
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
              value={data.data.totalIdeas}
              icon={<Plus />}
              color="bg-blue-500"
            />
            <OverviewCard
              title="Approved Ideas"
              value={data.data.approvedIdeas}
              icon={<CheckCircle />}
              color="bg-green-500"
            />
            <OverviewCard
              title="Pending Ideas"
              value={data.data.pendingIdeas}
              icon={<AlertTriangle />}
              color="bg-yellow-500"
            />
            <OverviewCard
              title="Rejected Ideas"
              value={data.data.rejectedIdeas}
              icon={<AlertTriangle />}
              color="bg-red-500"
            />
          </div>   
          {/* Recent Activity */}
          <div>
            <RecentActivity />
          </div>
        </>
      );
}
