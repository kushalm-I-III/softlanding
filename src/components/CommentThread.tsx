"use client";

import { useState } from "react";

type Comment = {
  id: string;
  text?: string;
  createdAt: number;
  profile?: { displayName?: string; university?: string } | null;
};

type CommentThreadProps = {
  comments: Comment[];
  onSubmit: (text: string) => void;
};

export default function CommentThread({ comments, onSubmit }: CommentThreadProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onSubmit(t);
    setText("");
  };

  return (
    <div className="rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-sm shadow-sky-100">
      <h3 className="mb-3 text-sm font-semibold text-slate-900">Comments</h3>
      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask a question or add context..."
          className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-300"
        />
        <button
          type="submit"
          className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow shadow-emerald-300/70 transition hover:bg-emerald-400"
        >
          Post
        </button>
      </form>
      <div className="space-y-3">
        {comments.length === 0 ? (
          <p className="text-sm text-slate-500">No comments yet. Be the first!</p>
        ) : (
          comments
            .slice()
            .sort((a, b) => a.createdAt - b.createdAt)
            .map((c) => (
              <div
                key={c.id}
                className="rounded-xl bg-slate-50 p-3 text-sm text-slate-900 ring-1 ring-slate-100"
              >
                <p>{c.text ?? ""}</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  {c.profile?.displayName ?? "Anonymous"} ·{" "}
                  {new Date(c.createdAt).toLocaleString()}
                </p>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
