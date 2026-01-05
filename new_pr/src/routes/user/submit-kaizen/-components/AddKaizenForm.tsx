import { useState } from "react";
import { createKaizen } from "../../api/api"; // your API function

interface Props {
  userId: string; // will be passed from token/session in the future
  onSuccess?: () => void; // callback after successful submission
}

export default function AddKaizenForm({ userId, onSuccess }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("IT");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title || !description || !department) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);

    try {
      await createKaizen({
        title,
        description,
        department,
        submitted_by: userId,
      });

      setTitle("");
      setDescription("");
      setDepartment("IT");

      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error(err);
      setError("Failed to create Kaizen. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4 max-w-lg">
      <h2 className="text-xl font-semibold">Add New Kaizen</h2>

      {error && <div className="text-red-500">{error}</div>}

      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded px-3 py-2"
          placeholder="Enter kaizen title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded px-3 py-2"
          rows={4}
          placeholder="Describe your kaizen idea"
        ></textarea>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Department</label>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full border rounded px-3 py-2"
        >
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Add Kaizen"}
      </button>
    </form>
  );
}
