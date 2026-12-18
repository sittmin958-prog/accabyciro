"use client";
import { useState } from "react";
import { Chapter } from "@/data/chapters/types";

export default function ChapterView({ chapter }: { chapter: Chapter }) {
  const [tab, setTab] = useState<"notes" | "comics" | "exercises">("notes");
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  return (
    <div>
      <div className="mb-6">
        <div className="text-xs font-bold text-accent uppercase">
          Chapter {chapter.number} · {chapter.pages}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">{chapter.title}</h1>
        <p className="text-gray-600 mt-1">{chapter.titleMy}</p>
      </div>

      <div className="flex gap-2 mb-6">
        {(["notes", "comics", "exercises"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition ${
              tab === t ? "bg-accent text-white" : "bg-white/80 hover:bg-pink-50 border border-pink-100"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "notes" && (
        <div className="space-y-4">
          {chapter.notes.map((n, i) => (
            <div key={i} className="bg-white/90 rounded-2xl p-6 border border-pink-100 shadow-sm">
              <h2 className="font-bold text-lg mb-2">{n.title}</h2>
              <p className="text-sm text-gray-700 mb-2">{n.en}</p>
              <p className="text-sm text-ink leading-relaxed">{n.my}</p>
              {n.example && (
                <div className="mt-3 rounded-xl bg-skysoft p-3 text-sm text-ink">
                  <span className="font-semibold">ဥပမာ:</span> {n.example}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "comics" && (
        <div className="space-y-4">
          {chapter.comics.map((c, i) => (
            <div key={i} className="bg-white/90 rounded-2xl p-6 border border-pink-100 shadow-sm">
              <h2 className="font-bold text-lg mb-4">{c.title}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-blush p-4 border border-pink-200">
                  <div className="font-bold text-accentDark text-sm mb-1">ဦးမောင် (U Maung)</div>
                  <p className="text-sm">{c.uMaung}</p>
                </div>
                <div className="rounded-2xl bg-lavender p-4 border border-purple-200">
                  <div className="font-bold text-purple-700 text-sm mb-1">စာရေးမ (Saryayma)</div>
                  <p className="text-sm">{c.saryayma}</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-3 italic">{c.caption}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "exercises" && (
        <div className="space-y-4">
          {chapter.exercises.map((ex, i) => (
            <div key={i} className="bg-white/90 rounded-2xl p-6 border border-pink-100 shadow-sm">
              <h2 className="font-bold text-lg mb-2">{ex.title}</h2>
              <p className="text-sm text-gray-800 mb-3">{ex.question}</p>
              <button
                onClick={() => setRevealed((r) => ({ ...r, [i]: !r[i] }))}
                className="rounded-lg bg-accent hover:bg-accentDark text-white text-sm font-semibold px-3 py-1.5"
              >
                {revealed[i] ? "Hide Answer" : "Show Answer"}
              </button>
              {revealed[i] && (
                <div className="mt-3 rounded-xl bg-cream border border-amber-200 p-4 text-sm">
                  <div className="font-bold mb-1">Answer: {ex.answer}</div>
                  <p className="text-gray-700">{ex.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
