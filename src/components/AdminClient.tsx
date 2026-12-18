"use client";
import { useState } from "react";

export default function AdminClient() {
  const [studentEmail, setStudentEmail] = useState("");
  const [generated, setGenerated] = useState("");

  function generatePassword() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$";
    let pwd = "";
    for (let i = 0; i < 12; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGenerated(pwd);
  }

  return (
    <div className="space-y-6">
      <section className="bg-white/90 rounded-2xl p-6 shadow-sm border border-pink-100">
        <h2 className="text-lg font-bold mb-3">Student Password Generator</h2>
        <div className="grid sm:grid-cols-2 gap-3 mb-3">
          <input
            type="email"
            placeholder="Student email"
            value={studentEmail}
            onChange={(e) => setStudentEmail(e.target.value)}
            className="rounded-xl border border-pink-200 px-3 py-2"
          />
          <button
            onClick={generatePassword}
            className="rounded-xl bg-accent hover:bg-accentDark text-white font-semibold py-2"
          >
            Generate Password
          </button>
        </div>
        {generated && (
          <div className="rounded-xl bg-lavender p-4 text-sm flex items-center justify-between gap-3">
            <div>
              <div><span className="font-semibold">Email:</span> {studentEmail || "(not entered)"}</div>
              <div><span className="font-semibold">Password:</span> <code className="font-mono">{generated}</code></div>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(`Email: ${studentEmail}\nPassword: ${generated}`)}
              className="rounded-lg bg-white px-3 py-1.5 font-semibold border border-purple-200"
            >
              Copy
            </button>
          </div>
        )}
      </section>

      <section className="bg-white/90 rounded-2xl p-6 shadow-sm border border-pink-100">
        <h2 className="text-lg font-bold mb-2">Add Chapter 3, 4, 5 via GitHub</h2>
        <ol className="list-decimal list-inside text-sm space-y-1 text-gray-700">
          <li>Create <code>src/data/chapters/chapter-3.ts</code></li>
          <li>Import and add it to <code>src/data/chapters/index.ts</code></li>
          <li>Commit and push to GitHub — Vercel deploys automatically.</li>
        </ol>
      </section>
    </div>
  );
}
