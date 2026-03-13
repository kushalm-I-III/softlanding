"use client";

import { useState } from "react";
import Link from "next/link";
import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";

export default function ProfilePage() {
  const { user } = db.useAuth();
  const [editingUniversity, setEditingUniversity] = useState(false);
  const [universityInput, setUniversityInput] = useState("");

  const { data: profileData } = db.useQuery({
    profiles: {
      $: { where: { $user: { id: user?.id ?? "" } } },
      authoredGuides: {},
      authoredEvents: {},
    },
  });
  const profile = profileData?.profiles?.[0];
  const guides = profile?.authoredGuides ?? [];
  const events = profile?.authoredEvents ?? [];

  const handleSaveUniversity = async () => {
    if (!profile) return;
    try {
      const nextValue = universityInput.trim() || "Unknown";
      await db.transact(
        db.tx.profiles[profile.id].update({
          university: nextValue,
        })
      );
      if (typeof window !== "undefined") {
        window.localStorage.setItem("softlanding_university", nextValue);
        window.dispatchEvent(
          new CustomEvent("softlanding-university-changed", {
            detail: nextValue,
          })
        );
      }
      setEditingUniversity(false);
    } catch (err) {
      console.error("Failed to update university", err);
      alert("Could not save your university. Please try again.");
    }
  };

  const handleStartEditUniversity = () => {
    setUniversityInput(profile?.university ?? "");
    setEditingUniversity(true);
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Profile</h1>

          <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4">
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{user?.email ?? "—"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">University</p>
              {editingUniversity ? (
                <div className="mt-1 flex gap-2">
                  <input
                    value={universityInput}
                    onChange={(e) => setUniversityInput(e.target.value)}
                    className="rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    placeholder="Your university"
                  />
                  <button
                    onClick={handleSaveUniversity}
                    className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingUniversity(false)}
                    className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <p className="font-medium text-gray-900">
                    {profile?.university ?? "Unknown"}
                  </p>
                  <button
                    onClick={handleStartEditUniversity}
                    className="text-sm text-teal-600 hover:underline"
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>
          </div>

          <section className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-gray-800">My Guides</h2>
            {guides.length === 0 ? (
              <p className="rounded-lg border border-dashed border-gray-300 py-8 text-center text-gray-500">
                No guides yet.{" "}
                <Link href="/guides/new" className="text-teal-600 hover:underline">
                  Post your first guide
                </Link>
              </p>
            ) : (
              <div className="space-y-2">
                {guides.map((g: { id: string; title?: string; category?: string }) => (
                  <Link
                    key={g.id}
                    href={`/guides/${g.id}`}
                    className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-teal-200"
                  >
                    <span className="font-medium text-gray-900">{g.title}</span>
                    <span className="ml-2 text-sm text-gray-500">{g.category}</span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold text-gray-800">My Events</h2>
            {events.length === 0 ? (
              <p className="rounded-lg border border-dashed border-gray-300 py-8 text-center text-gray-500">
                No events yet.{" "}
                <Link href="/events/new" className="text-teal-600 hover:underline">
                  Post your first event
                </Link>
              </p>
            ) : (
              <div className="space-y-2">
                {events.map(
                  (e: {
                    id: string;
                    title?: string;
                    category?: string;
                    eventDate?: number;
                  }) => (
                    <Link
                      key={e.id}
                      href={`/events/${e.id}`}
                      className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-teal-200"
                    >
                      <span className="font-medium text-gray-900">{e.title}</span>
                      <span className="ml-2 text-sm text-gray-500">
                        {e.category} ·{" "}
                        {e.eventDate ? new Date(e.eventDate).toLocaleDateString() : ""}
                      </span>
                    </Link>
                  )
                )}
              </div>
            )}
          </section>
        </main>
      </div>
    </AuthGuard>
  );
}
