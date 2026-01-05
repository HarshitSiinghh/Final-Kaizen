import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import UserFilters from "./components/UserFilters";
import UserTable from "./components/UserTable";
import CreateUserModal from "./components/CreateUserModal";
import { getUsers, createUser, type User } from "../api/api";

export const Route = createFileRoute("/admin/users/")({
  component: UsersPage,
});

function UsersPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  /* -------------------- Fetch Users -------------------- */
  const {
    data: users = [],
    isLoading,
    isError,
  } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
    refetchInterval: 10000,
  });

  /* -------------------- Create User -------------------- */
  const createUserMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setModalOpen(false);
    },
  });

  /* UI form → API payload mapping */
  const handleCreateUser = (form: {
    name: string;
    email: string;
    phone: string;
    role: string;
    department: string;
  }) => {
    createUserMutation.mutate({
      user_name: form.name,            // ✅ backend expects this
      email: form.email,
      phone: Number(form.phone),       // ✅ convert to number
      role: form.role,
      department: form.department,
    });
  };

  /* -------------------- Search Filter -------------------- */
  const filteredUsers = useMemo(() => {
    const term = search.toLowerCase();
    return users.filter(u =>
      u.name.toLowerCase().includes(term) ||
      u.userId.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term) ||
      u.role.toLowerCase().includes(term)
    );
  }, [users, search]);

  /* -------------------- Loading / Error -------------------- */
  if (isLoading) return <div className="text-gray-500">Loading users...</div>;
  if (isError) return <div className="text-red-500">Failed to load users</div>;

  /* -------------------- UI -------------------- */
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Users</h2>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add User
        </button>
      </div>

      <UserFilters onSearch={setSearch} />

      <UserTable users={filteredUsers} />

      <CreateUserModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreateUser}
      />
    </div>
  );
}

export default UsersPage;
