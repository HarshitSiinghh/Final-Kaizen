import type { OverviewCardProps } from "../types";

export default function OverviewCard({ title, value, icon, color = 'bg-blue-500' }: OverviewCardProps) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5 flex items-center gap-4 hover:shadow-xl transition">
      {icon && <div className={`p-3 rounded-full ${color} text-white`}>{icon}</div>}
      <div>
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
