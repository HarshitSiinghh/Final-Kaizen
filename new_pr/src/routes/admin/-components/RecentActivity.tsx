export default function RecentActivity() {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Activity</h3>
      <ul className="flex flex-col gap-2">
        <li className="flex justify-between p-2 rounded-md hover:bg-gray-50 transition">
          <span>User A submitted a Kaizen idea</span>
          <span className="text-gray-400 text-sm">2h ago</span>
        </li>
        <li className="flex justify-between p-2 rounded-md hover:bg-gray-50 transition">
          <span>User B approved a task</span>
          <span className="text-gray-400 text-sm">4h ago</span>
        </li>
        <li className="flex justify-between p-2 rounded-md hover:bg-gray-50 transition">
          <span>User C rejected an idea</span>
          <span className="text-gray-400 text-sm">6h ago</span>
        </li>
      </ul>
    </div>
  );
}
