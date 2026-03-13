"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import db from "@/lib/db";

export default function Login() {
  const [sentEmail, setSentEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-teal-50 to-white px-4">
      <div className="w-full max-w-sm rounded-2xl border border-teal-100 bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-teal-900">Softlanding</h1>
        <p className="mb-6 text-sm text-gray-600">
          Peer guides & events for international students
        </p>
        {!sentEmail ? (
          <EmailStep
            onSendEmail={(email) => {
              setSentEmail(email);
              setIsSending(true);
              setError(null);
              db.auth
                .sendMagicCode({ email })
                .then(() => setIsSending(false))
                .catch((err: { body?: { message?: string } }) => {
                  setError(err?.body?.message ?? "Failed to send code");
                  setSentEmail("");
                  setIsSending(false);
                });
            }}
            isSending={isSending}
            error={error}
          />
        ) : (
          <CodeStep
            sentEmail={sentEmail}
            onBack={() => setSentEmail("")}
            onError={setError}
          />
        )}
      </div>
      <p className="mt-6 text-center text-xs text-gray-500">
        Enter your email for a 6-digit verification code
      </p>
    </div>
  );
}

function EmailStep({
  onSendEmail,
  isSending,
  error,
}: {
  onSendEmail: (email: string) => void;
  isSending: boolean;
  error: string | null;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = inputRef.current?.value?.trim();
    if (email) onSendEmail(email);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">Let&apos;s log you in</h2>
      <p className="text-sm text-gray-600">
        Enter your email and we&apos;ll send you a verification code.
      </p>
      {error && (
        <div className="rounded-lg bg-red-50 p-2 text-sm text-red-600">
          {error}
        </div>
      )}
      <input
        ref={inputRef}
        type="email"
        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
        placeholder="your@email.com"
        required
        autoFocus
        disabled={isSending}
      />
      <button
        type="submit"
        disabled={isSending}
        className="w-full rounded-lg bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
      >
        {isSending ? "Sending..." : "Send Code"}
      </button>
    </form>
  );
}

function CodeStep({
  sentEmail,
  onBack,
  onError,
}: {
  sentEmail: string;
  onBack: () => void;
  onError: (msg: string | null) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = inputRef.current?.value?.trim();
    if (!code) return;
    db.auth
      .signInWithMagicCode({ email: sentEmail, code })
      .then(() => router.replace("/"))
      .catch((err: { body?: { message?: string } }) => {
        onError(err?.body?.message ?? "Invalid code");
        if (inputRef.current) inputRef.current.value = "";
      });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">Enter your code</h2>
      <p className="text-sm text-gray-600">
        We sent a code to <strong>{sentEmail}</strong>
      </p>
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-center text-lg tracking-widest focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
        placeholder="123456"
        required
        autoFocus
      />
      <button
        type="submit"
        className="w-full rounded-lg bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
      >
        Verify Code
      </button>
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-teal-600 hover:underline"
      >
        Use a different email
      </button>
    </form>
  );
}
