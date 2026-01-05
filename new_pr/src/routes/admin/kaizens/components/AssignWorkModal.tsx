import { useState, useMemo } from "react";
import { X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getKaizens, getUsers } from "../../api/api";
import type { Kaizen } from "../../types";

interface Props {
  open: boolean;
  onClose: () => void;
  defaultKaizen: Kaizen; // use your Kaizen type
  onSubmit: (data: {
    kaizenId: string;
    userId: string;
    expectedTime: string;
  }) => void;
}

export default function AssignWorkModal({
  open,
  onClose,
  onSubmit,
}: Props) {
  if (!open) return null;

  /* ---------- Fetch Kaizens ---------- */
  const { data: kaizens = [] } = useQuery({
    queryKey: ["kaizens"],
    queryFn: getKaizens,
  });

  /* ---------- Fetch Users ---------- */
  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  /* ---------- Only Approved Kaizens ---------- */
  const approvedKaizens = useMemo(
    () => kaizens.filter(k => k.approval_state === "Pending"),
    [kaizens]
  );

  const [kaizenId, setKaizenId] = useState("");
  const [userId, setUserId] = useState("");
  const [expectedTime, setExpectedTime] = useState("");

  const handleSubmit = () => {
    if (!kaizenId || !userId || !expectedTime) return;

    onSubmit({
      kaizenId,
      userId,
      expectedTime,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
        >
          <X />
        </button>

        <h2 className="text-lg font-semibold text-gray-800 mb-6">
          Assign Task
        </h2>

        <div className="space-y-4">
          {/* Kaizen Select */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Approved Kaizen
            </label>
            <select
              value={kaizenId}
              onChange={(e) => setKaizenId(e.target.value)}
              className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Kaizen</option>
              {approvedKaizens.map((k) => (
                <option key={k.kaizen_id} value={k.kaizen_id}>
                  {k.title}
                </option>
              ))}
            </select>
          </div>

          {/* User Select */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Assign To
            </label>
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select User</option>
              {users.map((u) => (
                <option key={u.userId} value={u.userId}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          {/* Expected Time */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Expected Completion Time
            </label>
            <input
              type="datetime-local"
              value={expectedTime}
              onChange={(e) => setExpectedTime(e.target.value)}
              className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Assign Task
          </button>
        </div>
      </div>
    </div>
  );
}
