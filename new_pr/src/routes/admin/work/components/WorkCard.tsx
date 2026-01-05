import StatusBadge from "../../-components/StatusBadge";

interface WorkCardProps {
  title: string;
  assignedTo: string;
  status: string;
}

export default function WorkCard({ title, assignedTo, status }: WorkCardProps) {
  return (
    <div className="bg-white shadow-sm rounded-xl p-4 hover:shadow-md transition flex flex-col gap-2">
      <h3 className="text-gray-800 font-semibold">{title}</h3>
      <p className="text-gray-500 text-sm">Assigned To: {assignedTo}</p>
      <p><StatusBadge status={status} /></p>
    </div>
  );
}
