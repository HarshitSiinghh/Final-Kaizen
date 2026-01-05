import { Menu } from "lucide-react";
import ProfileMenu from "./ProfileMenu";
import { useAdminLayoutStore } from "../../store/store";

export default function Navbar() {
  const { toggleSidebar } = useAdminLayoutStore();

  return (
    <header className="bg-white shadow-sm flex justify-between items-center px-6 py-2 md:py-3 border-b border-gray-200">
      {/* Left: Mobile Menu + Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-2xl md:text-xl font-bold text-blue-600">
          Admin Panel
        </h1>
      </div>

      {/* Right: Profile Icon Only */}
      <ProfileMenu />
    </header>
  );
}
