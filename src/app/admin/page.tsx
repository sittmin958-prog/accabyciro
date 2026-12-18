import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import AdminClient from "@/components/AdminClient";

export default function AdminPage() {
  const session = getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }
  return (
    <div className="min-h-screen">
      <Navbar role={session.role} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">Admin Panel</h1>
        <p className="text-sm text-gray-600 mb-6">
          Signed in as <span className="font-semibold">{session.email}</span>
        </p>
        <AdminClient />
      </main>
    </div>
  );
}
