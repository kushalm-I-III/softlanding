"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import db from "@/lib/db";

function StudentLogo() {
  return (
    <div className="inline-flex items-center justify-center rounded-xl bg-gradient-to-tr from-sky-400 via-emerald-300 to-sky-500 p-[2px] shadow-sm shadow-sky-300/80">
      <div className="relative h-8 w-8 overflow-hidden rounded-[10px] bg-white">
        <Image
          src="/softlanding-logo.png"
          alt="Softlanding logo"
          fill
          sizes="32px"
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}

export default function Navbar() {
  const { user } = db.useAuth();
  const [localUniversity, setLocalUniversity] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setLocalUniversity(window.localStorage.getItem("softlanding_university"));

    const handler = (event: Event) => {
      const custom = event as CustomEvent<string>;
      setLocalUniversity(custom.detail);
    };

    window.addEventListener("softlanding-university-changed", handler as EventListener);
    return () => {
      window.removeEventListener("softlanding-university-changed", handler as EventListener);
    };
  }, []);

  const { data: profileData } = db.useQuery(
    user
      ? {
          profiles: {},
        }
      : null
  );
  const university = profileData?.profiles?.[0]?.university ?? localUniversity;
  const campusLabel =
    university && university !== "Unknown" ? university : "campus";

  return (
    <nav className="sticky top-0 z-20 border-b border-sky-100/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-lg font-semibold text-slate-900"
        >
          <StudentLogo />
          <div className="flex flex-col leading-tight">
            <span className="tracking-tight">
              Softlanding
              <span className="ml-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                {campusLabel}
              </span>
            </span>
            <span className="text-[11px] font-normal text-slate-500 group-hover:text-slate-700">
              Made by students, for students
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <Link
            href="/"
            className="rounded-full px-3 py-1.5 font-medium text-slate-600 transition hover:bg-sky-50 hover:text-emerald-700"
          >
            Home
          </Link>
          <Link
            href="/guides/new"
            className="rounded-full px-3 py-1.5 font-medium text-slate-600 transition hover:bg-sky-50 hover:text-emerald-700"
          >
            Post Guide
          </Link>
          <Link
            href="/events/new"
            className="rounded-full px-3 py-1.5 font-medium text-slate-600 transition hover:bg-sky-50 hover:text-emerald-700"
          >
            Post Event
          </Link>
          <Link
            href="/saves"
            className="rounded-full px-3 py-1.5 font-medium text-slate-600 transition hover:bg-sky-50 hover:text-emerald-700"
          >
            My Saves
          </Link>
          <Link
            href="/profile"
            className="rounded-full px-3 py-1.5 font-medium text-slate-600 transition hover:bg-sky-50 hover:text-emerald-700"
          >
            Profile
          </Link>
          <button
            onClick={() => db.auth.signOut()}
            className="ml-1 rounded-full bg-emerald-500 px-3 py-1.5 font-medium text-white shadow-sm shadow-emerald-300/80 transition hover:bg-emerald-400 hover:shadow-emerald-400/60"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
}
