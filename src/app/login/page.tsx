"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import db from "@/lib/db";
import Login from "./Login";

export default function LoginPage() {
  const router = useRouter();
  const { isLoading, user } = db.useAuth();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/");
    }
  }, [isLoading, user, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }
  if (user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Redirecting...</p>
      </div>
    );
  }
  return <Login />;
}
