import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getChapterBySlug } from "@/data/chapters";
import Navbar from "@/components/Navbar";
import ChapterView from "@/components/ChapterView";

export default function ChapterPage({ params }: { params: { slug: string } }) {
  const session = getSession();
  if (!session) {
    redirect("/login");
  }
  const chapter = getChapterBySlug(params.slug);
  if (!chapter) {
    notFound();
  }
  return (
    <div className="min-h-screen">
      <Navbar role={session.role} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <ChapterView chapter={chapter} />
      </main>
    </div>
  );
}
