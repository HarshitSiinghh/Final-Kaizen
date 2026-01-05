// LoginForm.tsx (Component only, can be used inside outer index.tsx)
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";

interface LoginFormProps {
  onSuccess?: () => void;
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
  // 🔹 Fake API call (replace with real API)
  await new Promise((res) => setTimeout(res, 1000));

  // ✅ Admin login
  if (email === "admin@test.com" && password === "123456") {
    navigate({ to: "/admin" });
    return;
  }

  // ✅ User login
  if (email === "user@test.com" && password === "123456") {
    navigate({ to: "/user" });
    return;
  }

  // ❌ Invalid credentials
  throw new Error("Invalid email or password");

} catch (err: any) {
  setError(err.message);
} finally {
  setLoading(false);
}

  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="mb-2 text-2xl font-bold text-gray-900">Welcome Back</h1>
      <p className="mb-6 text-sm text-gray-500">
        Login to access your dashboard
      </p>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-gray-300" />
            Remember me
          </label>
          <button type="button" className="font-medium text-blue-600 hover:underline">
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don’t have an account? <span className="cursor-pointer font-medium text-blue-600 hover:underline">Create one</span>
      </p>
    </div>
  );
}
