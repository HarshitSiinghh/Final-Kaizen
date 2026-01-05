import StatusBadge from "../../-components/StatusBadge";
import KaizenCard from "./KaizenCard";
import { useState } from "react";
import type { Kaizen } from "../../types";
import DescriptionModal from "./PopupKaizen";

interface Props {
  kaizens: Kaizen[];
}

export default function KaizenTable({ kaizens }: Props) {
  const [selectedKaizen, setSelectedKaizen] = useState<{
    title: string;
    description: string;
  } | null>(null);

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm text-sm overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100 text-sm text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Description</th>
              <th className="px-4 py-3 text-left">Submitted At</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {kaizens.map((k) => (
              <tr key={k.id} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3">{k.id}</td>
                <td className="px-4 py-3">{k.title}</td>

                <td className="px-4 py-3">
                  <button
                    className="text-blue-500 underline text-sm"
                    onClick={() =>
                      setSelectedKaizen({
                        title: k.title,
                        description: k.description,
                      })
                    }
                  >
                    View
                  </button>
                </td>

                <td className="px-4 py-3 text-sm text-gray-500">
                  {new Date(k.submittedAt).toLocaleString()}
                </td>

                <td className="px-4 py-3">
                  <StatusBadge status={k.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="md:hidden space-y-4">
        {kaizens.map((k) => (
          <KaizenCard key={k.id} kaizen={k} />
        ))}
      </div>

      {/* Description Modal */}
      <DescriptionModal
        kaizen={selectedKaizen}
        onClose={() => setSelectedKaizen(null)}
      />
    </>
  );
}
