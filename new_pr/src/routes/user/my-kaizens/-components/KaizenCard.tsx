import StatusBadge from "../../-components/StatusBadge";
import { useState } from "react";
import type { Kaizen } from "../../types";

interface Props {
  kaizen: Kaizen;
}

export default function KaizenCard({ kaizen }: Props) {
  const [showDescription, setShowDescription] = useState(false);

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm space-y-2">
      <h3 className="font-semibold text-gray-800">{kaizen.title}</h3>

      <div className="flex justify-between text-sm text-gray-500">
        <span>{kaizen.id}</span>
        <StatusBadge status={kaizen.status} />
      </div>

      <div className="text-xs text-gray-400">
        {new Date(kaizen.submittedAt).toLocaleString()}
      </div>

      <button
        onClick={() => setShowDescription(!showDescription)}
        className="text-blue-500 underline text-sm"
      >
        {showDescription ? "Hide Description" : "View Description"}
      </button>

      {showDescription && (
        <p className="text-gray-700 text-sm mt-2">{kaizen.description}</p>
      )}
    </div>
  );
}
