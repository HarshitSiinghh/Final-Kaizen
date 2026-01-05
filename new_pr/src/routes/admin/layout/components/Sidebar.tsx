import { Link, useLocation } from "@tanstack/react-router";
import { useAdminLayoutStore } from "../../store/store";
import {
  X,
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  FileClockIcon,
  FileCheckIcon,
  CheckSquare,
  LogOut,
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Kaizen Ideas", path: "/admin/kaizens", icon: FileText },
  { name: "Work Pending", path: "/admin/work", icon: FileClockIcon },
  { name: "Tasks", path: "/admin/tasks", icon: CheckSquare },
  { name: "Work Completed", path: "/admin/completed", icon: FileCheckIcon },
  { name: "Users", path: "/admin/users", icon: Users },
];

export default function Sidebar() {
  const { sidebarOpen, closeSidebar } = useAdminLayoutStore();
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`
          fixed z-50 inset-y-0 left-0 w-64 bg-white shadow-xl
          transform transition-transform duration-300 
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:static md:translate-x-0
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 h-16">
          <h1 className="text-2xl font-bold text-blue-600 md:hidden">Kaizen</h1>
          <button
            onClick={closeSidebar}
            className="md:hidden p-2 rounded-md hover:bg-gray-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 flex flex-col gap-2">
          {menu.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={`
                  flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
                  ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                  }
                `}
              >
                <item.icon
                  className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-400"}`}
                />
                {item.name}
              </Link>
            );
          })}
          <Link
            to="/auth/login"
            onClick={closeSidebar}
            className={`
                  flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition text-blue-600  fixed bottom-2 left-4.5 w-55`}>
            <LogOut
              className={`w-5 h-5`}
            />Logout
          </Link>
        </nav>
      </aside>
    </>
  );
}
