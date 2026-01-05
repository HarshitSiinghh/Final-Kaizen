import StatusBadge from "../../-components/StatusBadge";
import KaizenCard from "./KaizenCard";
import type { Kaizen } from "../../types";
import DescriptionModal from "./PopupKaizen";
import { useState } from "react";

interface Props {
  kaizens: Kaizen[];
  onApprove: (kaizen: Kaizen) => void;
  onReject: (kaizen: Kaizen) => void;
}

export default function KaizenTable({ kaizens, onApprove, onReject }: Props) {
  const [selectedKaizen, setSelectedKaizen] = useState<Kaizen | null>(null);

  const handleViewDescription = (kaizen: Kaizen) => {
    setSelectedKaizen(kaizen);
  };

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm text-sm overflow-x-auto">
        <table className="min-w-full ">
          <thead className="bg-gray-100 text-sm text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Description</th>
              <th className="px-4 py-3 text-left">Department</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Submitted By</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {kaizens.map((k) => (
              <tr
                key={k.id}
                className="border-t border-gray-200 hover:bg-gray-50"
              >
                <td className="px-4 py-3">{k.title}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleViewDescription(k)}
                    className="bg-blue-600 py-2 hover:bg-blue-700 rounded-xl text-white px-4"
                  >
                    View
                  </button>
                </td>
                <td className="px-4 py-3">{k.department}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={k.status} />
                </td>
                <td className="px-4 py-3">{k.submittedBy}</td>
                <td className="px-4 py-3 text-sm text-gray-500">
                  {new Date(k.submittedAt).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right">
                  {k.status === "Pending" && (
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onApprove(k)}
                        className="px-3 py-1 text-xs rounded-md bg-green-500 text-white hover:bg-green-600"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onReject(k)}
                        className="px-3 py-1 text-xs rounded-md bg-red-500 text-white hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="md:hidden space-y-4">
        {kaizens.map((k) => (
          <KaizenCard
            key={k.id}
            kaizen={k}
            onApprove={onApprove}
            onReject={onReject}
            onView={handleViewDescription} 
          />
        ))}
      </div>

      <DescriptionModal
        kaizen={
          selectedKaizen
            ? {
                title: selectedKaizen.title,
                description: selectedKaizen.description,
              }
            : null
        }
        onClose={() => setSelectedKaizen(null)}
      />
    </>
  );
}
