import StatusBadge from "../../-components/StatusBadge";

export interface CompletedCardProps {
  id: number;
  title: string;
  assignedTo: string;
  assignedOn: string;
  status: "Completed"; // fixed string type
}


export default function CompletedCard({ id, title, assignedTo, assignedOn, status }: CompletedCardProps) {
  return (
    <div className="bg-white shadow-sm rounded-xl p-4 hover:shadow-md transition flex flex-col gap-1 text-sm">
      <div className="flex justify-between">
        <span className="font-medium text-gray-500">#{id}</span>
        <span className={`font-medium`}>
          <StatusBadge status={status} />
        </span>
      </div>
      <h3 className="text-gray-800 font-semibold">{title}</h3>
      <p className="text-gray-500">Assigned To: {assignedTo}</p>
      <p className="text-gray-500">Assigned On: {assignedOn}</p>
    </div>
  );
}
