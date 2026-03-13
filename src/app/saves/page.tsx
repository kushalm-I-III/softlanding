"use client";

import Link from "next/link";
import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";

type Reaction = {
  id: string;
  type: string;
  guide?: { id: string; title: string; category: string; university: string } | null;
  event?: {
    id: string;
    title: string;
    hostUniversity: string;
    eventDate: number;
    category: string;
  } | null;
};

export default function SavesPage() {
  const { user } = db.useAuth();
  const { data: profileData } = db.useQuery(
    user
      ? {
          profiles: {},
        }
      : null
  );
  const profile = profileData?.profiles?.[0];

  const { isLoading, error, data } = db.useQuery(
    profile
      ? {
          reactions: {
            $: { where: { "profile.id": profile.id } },
            guide: {},
            event: {},
          },
        }
      : null
  );

  const allReactions = (data?.reactions ?? []) as unknown as Reaction[];
  const reactions = allReactions.filter((r) =>
    ["saved", "event_going", "event_interested"].includes(r.type)
  );
  const savedGuides = reactions.filter((r) => r.type === "saved" && r.guide);
  const going = reactions.filter((r) => r.type === "event_going" && r.event);
  const interested = reactions.filter(
    (r) => r.type === "event_interested" && r.event
  );

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">
            My Saves & RSVPs
          </h1>
          <p className="mb-8 text-gray-600">
            Track your saved guides and events you&apos;re attending.
          </p>

          {isLoading ? (
            <p className="text-gray-500">Loading...</p>
          ) : error ? (
            <p className="text-red-500">{error.message}</p>
          ) : (
            <div className="space-y-8">
              <section>
                <h2 className="mb-4 text-lg font-semibold text-gray-800">
                  Saved Guides
                </h2>
                {savedGuides.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-gray-300 py-8 text-center text-gray-500">
                    No saved guides. Save guides from their detail pages!
                  </p>
                ) : (
                  <div className="space-y-2">
                    {savedGuides.map((r) => (
                      <Link
                        key={r.id}
                        href={`/guides/${r.guide!.id}`}
                        className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-teal-200"
                      >
                        <span className="font-medium text-gray-900">
                          {r.guide!.title}
                        </span>
                        <span className="ml-2 text-sm text-gray-500">
                          {r.guide!.category} · {r.guide!.university}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              <section>
                <h2 className="mb-4 text-lg font-semibold text-gray-800">
                  Events I&apos;m Going To
                </h2>
                {going.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-gray-300 py-8 text-center text-gray-500">
                    No events yet. Mark &quot;Going&quot; on events to see them here!
                  </p>
                ) : (
                  <div className="space-y-2">
                    {going.map((r) => (
                      <Link
                        key={r.id}
                        href={`/events/${r.event!.id}`}
                        className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-teal-200"
                      >
                        <span className="font-medium text-gray-900">
                          {r.event!.title}
                        </span>
                        <span className="ml-2 text-sm text-gray-500">
                          {r.event!.category} · {r.event!.hostUniversity} ·{" "}
                          {new Date(r.event!.eventDate).toLocaleDateString()}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              <section>
                <h2 className="mb-4 text-lg font-semibold text-gray-800">
                  Events I&apos;m Interested In
                </h2>
                {interested.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-gray-300 py-8 text-center text-gray-500">
                    No interested events yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {interested.map((r) => (
                      <Link
                        key={r.id}
                        href={`/events/${r.event!.id}`}
                        className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-teal-200"
                      >
                        <span className="font-medium text-gray-900">
                          {r.event!.title}
                        </span>
                        <span className="ml-2 text-sm text-gray-500">
                          {r.event!.category} · {r.event!.hostUniversity} ·{" "}
                          {new Date(r.event!.eventDate).toLocaleDateString()}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  );
}
