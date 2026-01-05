import StatusBadge from "../../-components/StatusBadge";
import type { Kaizen } from "../../types";

interface Props {
  kaizen: Kaizen;
  onApprove: (kaizen: Kaizen) => void;
  onReject: (kaizen: Kaizen) => void;
  onView: (Kaizen: Kaizen) => void;
}

export default function KaizenCard({
  kaizen,
  onApprove,
  onReject,
  onView,
}: Props) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm space-y-2">
      <div className="flex justify-between">
      <h3 className="font-semibold text-gray-800">{kaizen.title}</h3>
        <button onClick={() => onView(kaizen)} className="bg-blue-600 py-1 max-h-8 hover:bg-blue-700 rounded-xl cursor-pointer text-white px-4">View</button>
      </div>

      <div className="flex justify-between text-sm text-gray-500">
        <span>{kaizen.department}</span>
        <StatusBadge status={kaizen.status} />
      </div>

      <div className="text-xs text-gray-400">
        {kaizen.submittedBy} •{" "}
        {new Date(kaizen.submittedAt).toLocaleString()}
      </div>

      {kaizen.status === "Pending" && (
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onApprove(kaizen)}
            className="flex-1 bg-green-500 text-white text-sm py-1.5 rounded-lg"
          >
            Approve
          </button>
          <button
            onClick={() => onReject(kaizen)}
            className="flex-1 bg-red-500 text-white text-sm py-1.5 rounded-lg"
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
}
