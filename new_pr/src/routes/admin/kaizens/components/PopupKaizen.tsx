interface DescriptionModalProps {
  kaizen: {
    title: string;
    description: string;
  } | null;
  onClose: () => void;
}

export default function DescriptionModal({
  kaizen,
  onClose,
}: DescriptionModalProps) {
  if (!kaizen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center p-4 justify-center bg-black/50">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-8 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">
          {kaizen.title}
        </h2>

        {/* Scrollable description */}
        <div className="max-h-[60vh] overflow-y-auto text-gray-700 leading-relaxed whitespace-pre-wrap">
          {kaizen.description || "No description provided."}
        </div>
      </div>
    </div>
  );
}
