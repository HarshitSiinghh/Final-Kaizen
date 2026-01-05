import {Link} from "@tanstack/react-router"

export default function QuickActions() {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition-shadow">
      <h2 className="mb-4 font-semibold text-gray-800">Quick Actions</h2>
      <div className="flex gap-4 flex-wrap items-center">
        
        {/* Submit New Idea */}
        <Link to="/admin/users" className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg cursor-pointer transition-all 
          hover:bg-gray-100 hover:text-blue-600 hover:ring-2 hover:ring-blue-500 hover:ring-offset-2
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          View All Users
        </Link>

        {/* View My Ideas */}
        <Link to="/admin/work" className="px-4 py-2 text-sm font-medium bg-red-500 text-white rounded-lg cursor-pointer transition-all 
          hover:bg-gray-100 hover:text-red-500 hover:ring-2 hover:ring-red-500 hover:ring-offset-2
          focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
          View Pending Work
        </Link>

        {/* View All Approved Ideas */}
        <Link to="/admin/completed" className="px-4 py-2 text-sm font-medium bg-green-500 text-white rounded-lg cursor-pointer transition-all 
          hover:bg-gray-100 hover:text-green-500 hover:ring-2 hover:ring-green-500 hover:ring-offset-2
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
          View Completed Tasks
        </Link>
        
      </div>
    </div>
  );
}