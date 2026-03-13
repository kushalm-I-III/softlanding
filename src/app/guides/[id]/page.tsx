"use client";

import { useParams, useRouter } from "next/navigation";
import { id } from "@instantdb/react";
import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import VoteBar from "@/components/VoteBar";
import CommentThread from "@/components/CommentThread";
import AuthGuard from "@/components/AuthGuard";

type Guide = {
  id: string;
  title: string;
  body: string;
  category: string;
  university: string;
  createdAt: number;
  author?: { id: string; displayName?: string; university?: string; $user?: { id: string } | null } | null;
  reactions?: Array<{ id: string; type: string; text?: string; createdAt: number; profile?: { id: string; displayName?: string } | null }>;
};

export default function GuideDetailPage() {
  const params = useParams();
  const router = useRouter();
  const guideId = params.id as string;

  const { user } = db.useAuth();
  const { data: profileData } = db.useQuery({
    profiles: { $: { where: { $user: { id: user?.id ?? "" } } } },
  });
  const profile = profileData?.profiles?.[0];

  const { isLoading, error, data } = db.useQuery({
    guides: {
      $: { where: { id: guideId } },
      author: { $user: {} },
      reactions: { profile: {} },
    },
  });

  const guide = data?.guides?.[0] as Guide | undefined;

  if (isLoading) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="mx-auto max-w-3xl px-4 py-8">
            <p className="text-gray-500">Loading...</p>
          </main>
        </div>
      </AuthGuard>
    );
  }

  if (error || !guide) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="mx-auto max-w-3xl px-4 py-8">
            <p className="text-red-500">{error?.message ?? "Guide not found"}</p>
            <button
              onClick={() => router.push("/")}
              className="mt-4 text-teal-600 hover:underline"
            >
              Back to home
            </button>
          </main>
        </div>
      </AuthGuard>
    );
  }

  const reactions = guide.reactions ?? [];
  const accurate = reactions.filter((r) => r.type === "guide_accurate").length;
  const outdated = reactions.filter((r) => r.type === "guide_outdated").length;
  const comments = reactions.filter((r) => r.type === "comment" && r.text);
  const userVote = reactions.find(
    (r) =>
      (r.type === "guide_accurate" || r.type === "guide_outdated") &&
      r.profile?.id === profile?.id
  );
  const userVoteType =
    (userVote?.type as "guide_accurate" | "guide_outdated") ?? null;
  const isAuthor = profile && guide.author?.id === profile.id;
  const isSaved = reactions.some(
    (r) => r.type === "saved" && r.profile?.id === profile?.id
  );

  const handleVote = async (type: "guide_accurate" | "guide_outdated") => {
    if (!profile) return;
    try {
      if (userVote) {
        await db.transact(db.tx.reactions[userVote.id].delete());
      }
      await db.transact(
        db.tx.reactions[id()]
          .update({ type, createdAt: Date.now() })
          .link({ profile: profile.id, guide: guide.id })
      );
    } catch (err) {
      console.error("Failed to record vote", err);
      alert("Could not record your vote. Please try again.");
    }
  };

  const handleComment = async (text: string) => {
    if (!profile) return;
    try {
      await db.transact(
        db.tx.reactions[id()]
          .update({ type: "comment", text, createdAt: Date.now() })
          .link({ profile: profile.id, guide: guide.id })
      );
    } catch (err) {
      console.error("Failed to post comment", err);
      alert("Could not post your comment. Please try again.");
    }
  };

  const handleSave = async () => {
    if (!profile) return;
    const existing = reactions.find(
      (r) => r.type === "saved" && r.profile?.id === profile.id
    );
    try {
      if (existing) {
        await db.transact(db.tx.reactions[existing.id].delete());
      } else {
        await db.transact(
          db.tx.reactions[id()]
            .update({ type: "saved", createdAt: Date.now() })
            .link({ profile: profile.id, guide: guide.id })
        );
      }
    } catch (err) {
      console.error("Failed to toggle save", err);
      alert("Could not update your save. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!isAuthor) return;
    if (confirm("Delete this guide?")) {
      try {
        await db.transact(db.tx.guides[guide.id].delete());
        router.push("/");
      } catch (err) {
        console.error("Failed to delete guide", err);
        alert("Could not delete this guide. Please try again.");
      }
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h1 className="text-2xl font-bold text-gray-900">{guide.title}</h1>
                <p className="mt-1 text-sm text-gray-500">
                  {guide.category} · {guide.university}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {guide.author?.displayName ?? "Anonymous"} ·{" "}
                  {new Date(guide.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className={`rounded-lg px-3 py-1 text-sm font-medium ${
                    isSaved ? "bg-teal-100 text-teal-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {isSaved ? "Saved" : "Save"}
                </button>
                {isAuthor && (
                  <>
                    <button
                      onClick={() => router.push(`/guides/${guide.id}/edit`)}
                      className="rounded-lg bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={handleDelete}
                      className="rounded-lg bg-red-100 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="mt-6 whitespace-pre-wrap text-gray-700">{guide.body}</div>

            <div className="mt-6">
              <VoteBar
                accurate={accurate}
                outdated={outdated}
                userVote={userVoteType}
                onVote={handleVote}
              />
            </div>

            <div className="mt-6">
              <CommentThread comments={comments} onSubmit={handleComment} />
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
