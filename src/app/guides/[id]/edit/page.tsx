"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";
import { GUIDE_CATEGORIES } from "@/lib/constants";

export default function EditGuidePage() {
  const params = useParams();
  const router = useRouter();
  const guideId = params.id as string;

  const { user } = db.useAuth();
  const { data: profileData } = db.useQuery({
    profiles: { $: { where: { $user: { id: user?.id ?? "" } } } },
  });
  const profile = profileData?.profiles?.[0];

  const { data } = db.useQuery({
    guides: {
      $: { where: { id: guideId } },
      author: { $user: {} },
    },
  });
  const guide = data?.guides?.[0];

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<string>("");
  const [university, setUniversity] = useState("");

  useEffect(() => {
    if (guide) {
      setTitle(guide.title ?? "");
      setBody(guide.body ?? "");
      setCategory(guide.category ?? GUIDE_CATEGORIES[0]);
      setUniversity(guide.university ?? "");
    }
  }, [guide]);

  const authorId = (guide?.author as { id?: string } | undefined)?.id;
  const isAuthor = profile && authorId === profile.id;

  if (!guide) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="mx-auto max-w-2xl px-4 py-8">
            <p className="text-gray-500">Loading...</p>
          </main>
        </div>
      </AuthGuard>
    );
  }

  if (!isAuthor) {
    router.replace(`/guides/${guideId}`);
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await db.transact(
        db.tx.guides[guideId].update({
          title: title.trim(),
          body: body.trim(),
          category,
          university: university.trim() || "Unknown",
        })
      );
      router.push(`/guides/${guideId}`);
    } catch (err) {
      console.error("Failed to update guide", err);
      alert("Could not save your changes. Please try again.");
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Edit Guide</h1>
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
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700"
              >
                Save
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
