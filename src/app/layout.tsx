import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CloudBackground from "@/components/CloudBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Softlanding - Peer Guides & Events for International Students",
  description:
    "Share practical settling-in advice, vote on tip accuracy, and discover cross-campus events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.className} min-h-full bg-sky-50 text-slate-900`}
      >
        <CloudBackground />
        <div className="min-h-screen bg-gradient-to-b from-sky-50/80 via-slate-50 to-sky-100/60">
          {children}
        </div>
      </body>
    </html>
  );
}
