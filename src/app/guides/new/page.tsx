"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { id } from "@instantdb/react";
import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";
import { GUIDE_CATEGORIES } from "@/lib/constants";

export default function NewGuidePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<string>(GUIDE_CATEGORIES[0]);
  const [university, setUniversity] = useState("");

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
      setUniversity(profile.university);
    }
  }, [profile?.university]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      await db.transact(
        db.tx.guides[id()]
          .update({
            title: title.trim(),
            body: body.trim(),
            category,
            university: university.trim() || "Unknown",
            createdAt: Date.now(),
          })
          .link({ author: profile.id })
      );
      router.push("/");
    } catch (err) {
      console.error("Failed to create guide", err);
      alert("Something went wrong while saving your guide. Please try again.");
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Post a Guide</h1>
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
                placeholder="e.g. How to open a bank account in week one"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                {GUIDE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">University</label>
              <input
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="Your university"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
                rows={8}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="Share your tips and experience..."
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
