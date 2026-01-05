import { useState, useRef, useEffect } from "react";
import { User, LogOut } from "lucide-react";
import { Link } from "@tanstack/react-router";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Mock user data - replace with your actual auth state
  const user = {
    name: "John Doe",
    email: "john@example.com"
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      {/* Profile Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-full hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <User className="w-6 h-6 text-gray-700" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white shadow-xl rounded-xl py-2 z-50 border border-gray-100">
          
          {/* User Details Section */}
          <div className="px-4 py-3 border-b border-gray-100 mb-1">
            <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>

          <div className="px-2 mt-1">
            <Link to="/auth/login"
              className="flex items-center gap-2 px-3 py-2 w-full text-sm text-red-600 font-medium rounded-lg transition-all
                hover:bg-red-50 hover:ring-2 hover:ring-red-500 hover:ring-offset-1
                focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <LogOut className="w-4 h-4" /> Logout
            </Link>
          </div>
          
        </div>
      )}
    </div>
  );
}