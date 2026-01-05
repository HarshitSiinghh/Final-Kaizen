interface UserCardProps {
  name: string;
  email: string;
  role: string;
}

export default function UserCard({ name, email, role }: UserCardProps) {
  const roleColors: Record<string, string> = {
    Developer: "bg-green-100 text-green-800",
    Manager: "bg-blue-100 text-blue-800",
    Sales_Executive: "bg-red-100 text-red-800",
    Admin: "bg-indigo-100 text-indigo-800",
    User: "bg-gray-100 text-gray-700",
  };

  return (
    <div className="group bg-white border border-gray-100 shadow-sm rounded-2xl p-5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
      <div className="flex items-center gap-4">
       

        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 truncate leading-tight">{name}</h3>
          <p className="text-gray-500 text-sm truncate">{email}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-start">
        {/* Role Badge */}
        <span
          className={`px-3 py-1 text-xs font-semibold rounded-full ${
            roleColors[role] ?? "bg-gray-100 text-gray-700"
          }`}
        >
          {role}
        </span>
      </div>
    </div>
  );
}
