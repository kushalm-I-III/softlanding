"use client";

type AttendanceBarProps = {
  going: number;
  interested: number;
  notGoing: number;
  userStatus: "event_going" | "event_interested" | "event_not_going" | null;
  onSetStatus: (type: "event_going" | "event_interested" | "event_not_going") => void;
};

export default function AttendanceBar({
  going,
  interested,
  notGoing,
  userStatus,
  onSetStatus,
}: AttendanceBarProps) {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-sm shadow-sky-100">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-500">
        Your attendance
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSetStatus("event_going")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
            userStatus === "event_going"
              ? "bg-teal-500 text-white shadow shadow-teal-400/60"
              : "bg-teal-50 text-teal-700 hover:bg-teal-100"
          }`}
        >
          Going ({going})
        </button>
        <button
          onClick={() => onSetStatus("event_interested")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
            userStatus === "event_interested"
              ? "bg-cyan-400 text-white shadow shadow-cyan-300/60"
              : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100"
          }`}
        >
          Interested ({interested})
        </button>
        <button
          onClick={() => onSetStatus("event_not_going")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
            userStatus === "event_not_going"
              ? "bg-slate-500 text-white shadow shadow-slate-400/60"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Not Going
        </button>
      </div>
    </div>
  );
}
