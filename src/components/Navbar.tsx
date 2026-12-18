"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar({ role }: { role: "admin" | "student" }) {
  const router = useRouter();
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-pink-100">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-ink">
          ACCA & LCCI Hub
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <Link href="/" className="hover:text-accent font-medium">Chapters</Link>
          {role === "admin" && (
            <Link href="/admin" className="hover:text-accent font-medium">Admin Panel</Link>
          )}
          <button
            onClick={logout}
            className="rounded-lg bg-pink-100 hover:bg-pink-200 text-accentDark px-3 py-1.5 font-semibold"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
