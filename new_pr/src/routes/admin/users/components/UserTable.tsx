import UserCard from "./UserCard";

interface User {
  id: number;
  userId: string;
  name: string;
  email: string;
  role: string;
}

interface UserTableProps {
  users: User[];
  onRowClick?: (user: User) => void;
}

export default function UserTable({ users, onRowClick }: UserTableProps) {
  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-xl shadow-sm">
        <table className="min-w-full bg-white text-sm rounded-xl shadow-sm">
          <thead className="border-b bg-gray-100">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-700">ID</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Name</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">User ID</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Email</th>
              <th className="text-left px-4 py-3 font-medium text-gray-700">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t border-gray-200 hover:bg-gray-50 cursor-pointer transition text-sm"
                onClick={() => onRowClick?.(user)}
              >
                <td className="px-4 py-3">{user.id}</td>
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.userId}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      user.role === "Developer"
                        ? "bg-green-100 text-green-800"
                        : user.role === "Manager"
                        ? "bg-blue-100 text-blue-800"
                        : user.role === "Sales_Executive"
                        ? "bg-red-100 text-red-800"
                        : user.role === "Admin"
                        ? "bg-indigo-100 text-indigo-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="cursor-pointer"
            onClick={() => onRowClick?.(user)}
          >
            <UserCard
              name={user.name}
              email={user.email}
              role={user.role}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
