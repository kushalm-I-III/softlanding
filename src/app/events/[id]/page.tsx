"use client";

import { useParams, useRouter } from "next/navigation";
import { id } from "@instantdb/react";
import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import AttendanceBar from "@/components/AttendanceBar";
import AuthGuard from "@/components/AuthGuard";

type Event = {
  id: string;
  title: string;
  description: string;
  hostUniversity: string;
  eventDate: number;
  category: string;
  createdAt: number;
  author?: { id: string; displayName?: string; $user?: { id: string } } | null;
  reactions?: Array<{
    id: string;
    type: string;
    profile?: { id: string; displayName?: string } | null;
  }>;
};

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.id as string;

  const { user } = db.useAuth();
  const { data: profileData } = db.useQuery({
    profiles: { $: { where: { $user: { id: user?.id ?? "" } } } },
  });
  const profile = profileData?.profiles?.[0];

  const { isLoading, error, data } = db.useQuery({
    events: {
      $: { where: { id: eventId } },
      author: { $user: {} },
      reactions: { profile: {} },
    },
  });

  const event = data?.events?.[0] as Event | undefined;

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

  if (error || !event) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="mx-auto max-w-3xl px-4 py-8">
            <p className="text-red-500">{error?.message ?? "Event not found"}</p>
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

  const reactions = event.reactions ?? [];
  const going = reactions.filter((r) => r.type === "event_going");
  const interested = reactions.filter((r) => r.type === "event_interested");
  const notGoing = reactions.filter((r) => r.type === "event_not_going");
  const userReaction = reactions.find((r) => r.profile?.id === profile?.id);
  const userStatus =
    (userReaction?.type as "event_going" | "event_interested" | "event_not_going") ??
    null;
  const isAuthor = profile && event.author?.id === profile.id;

  const handleSetStatus = async (
    type: "event_going" | "event_interested" | "event_not_going"
  ) => {
    if (!profile) return;
    try {
      if (userReaction) {
        await db.transact(db.tx.reactions[userReaction.id].delete());
      }
      await db.transact(
        db.tx.reactions[id()]
          .update({ type, createdAt: Date.now() })
          .link({ profile: profile.id, event: event.id })
      );
    } catch (err) {
      console.error("Failed to update attendance status", err);
      alert("Could not update your status. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!isAuthor) return;
    if (confirm("Delete this event?")) {
      try {
        await db.transact(db.tx.events[event.id].delete());
        router.push("/");
      } catch (err) {
        console.error("Failed to delete event", err);
        alert("Could not delete this event. Please try again.");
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
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{event.title}</h1>
                <p className="mt-1 text-sm text-gray-500">
                  {event.category} · {event.hostUniversity}
                </p>
                <p className="mt-1 text-sm font-medium text-teal-600">
                  {new Date(event.eventDate).toLocaleDateString(undefined, {
                    dateStyle: "full",
                  })}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  by {event.author?.displayName ?? "Anonymous"}
                </p>
              </div>
              {isAuthor && (
                <div className="flex gap-2">
                  <button
                    onClick={() => router.push(`/events/${event.id}/edit`)}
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
                </div>
              )}
            </div>
            <div className="mt-6 whitespace-pre-wrap text-gray-700">
              {event.description}
            </div>

            <div className="mt-6">
              <AttendanceBar
                going={going.length}
                interested={interested.length}
                notGoing={notGoing.length}
                userStatus={userStatus}
                onSetStatus={handleSetStatus}
              />
            </div>

            {going.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-2 font-medium text-gray-800">Who&apos;s going</h3>
                <div className="flex flex-wrap gap-2">
                  {going.map((r) => (
                    <span
                      key={r.id}
                      className="rounded-full bg-teal-100 px-3 py-1 text-sm text-teal-700"
                    >
                      {r.profile?.displayName ?? "Anonymous"}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
