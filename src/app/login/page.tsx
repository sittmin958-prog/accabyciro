"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login မအောင်မြင်ပါ။");
      } else {
        router.push(data.role === "admin" ? "/admin" : "/");
        router.refresh();
      }
    } catch {
      setError("Server ချိတ်ဆက်မှု အမှားဖြစ်ပွားပါသည်။");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-3xl shadow-xl p-8 border border-pink-100">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-ink">ACCA & LCCI Study Hub</h1>
          <p className="text-sm text-gray-500 mt-1">မြန်မာ - အင်္ဂလိပ် စာရင်းကိုင် လေ့လာရေး ဝဘ်ဆိုဒ်</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-pink-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-pink-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2.5">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-accent hover:bg-accentDark text-white font-semibold py-2.5 transition disabled:opacity-60"
          >
            {loading ? "စစ်ဆေးနေပါသည်..." : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}
