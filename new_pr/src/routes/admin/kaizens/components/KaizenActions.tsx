interface KaizenActionsProps {
  status: "Pending" | "Approved" | "Rejected";
  onApprove: () => void;
  onReject: () => void;
}

export default function KaizenActions({
  status,
  onApprove,
  onReject,
}: KaizenActionsProps) {
  if (status !== "Pending") return null;

  return (
    <div className="flex gap-2">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onApprove();
        }}
        className="px-3 py-1 text-xs rounded-md bg-green-500 text-white hover:bg-green-600"
      >
        Approve
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onReject();
        }}
        className="px-3 py-1 text-xs rounded-md bg-red-500 text-white hover:bg-red-600"
      >
        Reject
      </button>
    </div>
  );
}
