import { X } from "lucide-react";

interface TaskReviewModalProps {
  open: boolean;
  onClose: () => void;
  onApprove: () => void;
  onReject: () => void;
  taskTitle?: string;
}

export default function TaskReviewModal({
  open,
  onClose,
  onApprove,
  onReject,
  taskTitle,
}: TaskReviewModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
          <X className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-semibold mb-4">Review Task: {taskTitle}</h3>
        <div className="flex justify-between gap-4">
          <button
            onClick={onApprove}
            className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Approve
          </button>
          <button
            onClick={onReject}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
