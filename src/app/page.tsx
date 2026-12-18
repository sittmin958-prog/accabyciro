import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { chapters } from "@/data/chapters";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  const session = getSession();
  if (!session) {
    redirect("/login");
  }
  return (
    <div className="min-h-screen">
      <Navbar role={session.role} />
      <main className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-2">Study Chapters</h1>
        <p className="text-gray-600 mb-8">ACCA Foundation & LCCI Level 1 & 2 — Bilingual Notes, Comics & Exercises</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {chapters.map((ch) => (
            <Link
              key={ch.slug}
              href={`/chapters/${ch.slug}`}
              className="block bg-white/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition border border-pink-100"
            >
              <div className="text-xs font-bold text-accent uppercase mb-1">
                Chapter {ch.number} · {ch.pages}
              </div>
              <h2 className="text-xl font-bold text-ink">{ch.title}</h2>
              <p className="text-gray-600 mt-1">{ch.titleMy}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
