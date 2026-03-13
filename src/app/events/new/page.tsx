"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { id } from "@instantdb/react";
import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";
import { EVENT_CATEGORIES } from "@/lib/constants";

export default function NewEventPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hostUniversity, setHostUniversity] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [category, setCategory] = useState<string>(EVENT_CATEGORIES[0]);

  const { user } = db.useAuth();
  const { data: profileData } = db.useQuery(
    user
      ? {
          profiles: {},
        }
      : null
  );
  const profile = profileData?.profiles?.[0];

  useEffect(() => {
    if (profile?.university && profile.university !== "Unknown") {
      setHostUniversity(profile.university);
    }
  }, [profile?.university]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const ts = eventDate ? new Date(eventDate).getTime() : Date.now();
    try {
      await db.transact(
        db.tx.events[id()]
          .update({
            title: title.trim(),
            description: description.trim(),
            hostUniversity: hostUniversity.trim() || "Unknown",
            eventDate: ts,
            category,
            createdAt: Date.now(),
          })
          .link({ author: profile.id })
      );
      router.push("/");
    } catch (err) {
      console.error("Failed to create event", err);
      alert("Something went wrong while saving your event. Please try again.");
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Post an Event</h1>
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="e.g. International Culture Night"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                {EVENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Host University
              </label>
              <input
                value={hostUniversity}
                onChange={(e) => setHostUniversity(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="University name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Event Date</label>
              <input
                type="datetime-local"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={6}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="Describe the event..."
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700"
              >
                Publish
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="rounded-lg bg-gray-100 px-4 py-2 font-medium text-gray-700 hover:bg-gray-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </main>
      </div>
    </AuthGuard>
  );
}
