"use client";

import { useState, useEffect } from "react";
import { id } from "@instantdb/react";
import db from "@/lib/db";
import Login from "@/app/login/Login";
import Navbar from "@/components/Navbar";
import GuideCard from "@/components/GuideCard";
import EventCard from "@/components/EventCard";
import CategoryFilter from "@/components/CategoryFilter";

function HomeContent() {
  const [activeTab, setActiveTab] = useState<"guides" | "events">("guides");
  const [guideCategory, setGuideCategory] = useState("");
  const [eventCategory, setEventCategory] = useState("");

  const { user } = db.useAuth();
  const {
    isLoading: profileLoading,
    data: profileData,
  } = db.useQuery(
    user
      ? {
          profiles: {},
        }
      : null
  );
  const profile = profileData?.profiles?.[0];

  useEffect(() => {
    if (user && !profileLoading && !profile) {
      (async () => {
        try {
          await db.transact(
            db.tx.profiles[id()]
              .update({ university: "Unknown" })
              .link({ $user: user.id })
          );
        } catch (err) {
          console.error("Failed to create profile", err);
        }
      })();
    }
  }, [user?.id, profileLoading, profile]);

  const { isLoading: guidesLoading, error: guidesError, data: guidesData } = db.useQuery(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    {
      guides: {
        author: {},
        reactions: {},
        $: {
          where: guideCategory ? { category: guideCategory } : {},
          order: { createdAt: "desc" },
        },
      },
    } as any
  );

  const { isLoading: eventsLoading, error: eventsError, data: eventsData } = db.useQuery(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    {
      events: {
        author: {},
        reactions: {},
        $: {
          where: eventCategory ? { category: eventCategory } : {},
          order: { eventDate: "asc" },
        },
      },
    } as any
  );

  const guides = guidesData?.guides ?? [];
  const events = eventsData?.events ?? [];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-10 pt-6">
        <section className="relative mb-6 overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-r from-sky-50 via-slate-50 to-sky-100 px-5 py-5 shadow-lg shadow-sky-100">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-40 sm:block">
            <div className="absolute -right-10 top-4 h-32 w-32 rounded-full bg-emerald-500/12 blur-3xl" />
            <div className="absolute -right-6 bottom-0 h-40 w-40 rounded-full bg-sky-500/12 blur-3xl" />
          </div>
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Your soft place to land on campus
              </h1>
              <p className="mt-2 max-w-xl text-sm text-slate-600">
                Peer-written guides, cozy meetups, and cross-campus events that help
                international students feel at home faster.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("guides")}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white shadow shadow-emerald-400/50 transition hover:bg-emerald-400"
              >
                Share a guide
              </button>
              <button
                onClick={() => setActiveTab("events")}
                className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow shadow-sky-100 transition hover:bg-slate-50"
              >
                Discover campus events
              </button>
            </div>
          </div>
        </section>

        <div className="mb-6 flex gap-2 border-b border-sky-200">
          <button
            onClick={() => setActiveTab("guides")}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              activeTab === "guides"
                ? "border-emerald-500 text-emerald-700"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Guides
          </button>
          <button
            onClick={() => setActiveTab("events")}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              activeTab === "events"
                ? "border-emerald-500 text-emerald-700"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Events
          </button>
        </div>

        {activeTab === "guides" && (
          <>
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Filter
              </span>
              <CategoryFilter
                type="guide"
                value={guideCategory}
                onChange={setGuideCategory}
              />
            </div>
            {guidesLoading ? (
              <p className="py-8 text-center text-slate-500">Loading guides...</p>
            ) : guidesError ? (
              <p className="py-8 text-center text-red-500">{guidesError.message}</p>
            ) : guides.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-sky-200 bg-white/80 py-10 text-center text-slate-500 shadow-inner shadow-sky-100">
                No guides yet. Be the first to post one!
              </p>
            ) : (
              <div className="space-y-4">
                {guides.map((g) => (
                  <GuideCard key={g.id} guide={g} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "events" && (
          <>
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Filter
              </span>
              <CategoryFilter
                type="event"
                value={eventCategory}
                onChange={setEventCategory}
              />
            </div>
            {eventsLoading ? (
              <p className="py-8 text-center text-slate-500">Loading events...</p>
            ) : eventsError ? (
              <p className="py-8 text-center text-red-500">{eventsError.message}</p>
            ) : events.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-sky-200 bg-white/80 py-10 text-center text-slate-500 shadow-inner shadow-sky-100">
                No events yet. Post one to get started!
              </p>
            ) : (
              <div className="space-y-4">
                {events.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default function HomePage() {
  const { isLoading, user } = db.useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }
  if (!user) {
    return <Login />;
  }
  return <HomeContent />;
}
