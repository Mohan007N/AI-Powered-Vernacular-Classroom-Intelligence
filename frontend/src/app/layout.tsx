import type { Metadata } from "next";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import GuidedDemoBar from "@/components/demo/GuidedDemoBar";

export const metadata: Metadata = {
  title: "KAKSHA AI — Vernacular Classroom Intelligence & Personalized Learning",
  description: "AI-Powered Vernacular Pedagogy and Real-Time Translation Tool for Mother-Tongue-Based Primary Education (SIH26042)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1 pb-24">{children}</main>
        <GuidedDemoBar />
      </body>
    </html>
  );
}
