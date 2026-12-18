import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACCA & LCCI Bilingual Study Hub",
  description: "Burmese & English accounting study hub with comic explanations and worked exercises",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="my">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+Myanmar:wght@400;600;700&family=Padauk:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
