import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { useAppStore } from "@/store/appStore";

const skillsSeed = [
  "Mirror check",
  "Smooth braking",
  "Lane change",
  "Parking — pull-in",
  "Parking — parallel",
  "Highway merge",
];

export function DrivingPage() {
  const lessons = useAppStore((s) => s.drivingLessons);
  const addLesson = useAppStore((s) => s.addDrivingLesson);
  const [topic, setTopic] = useState("");
  const [hours, setHours] = useState("1");
  const [instructor, setInstructor] = useState("Justin");

  return (
    <div>
      <PageHeader title="Driving lessons" subtitle="Regan — Nevada practice log" />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <section className="rounded-2xl border border-slate-200 bg-amber-50 p-4 text-amber-950">
          <h2 className="font-semibold">Nevada Driver Handbook</h2>
          <p className="mt-1 text-sm">
            Upload the PDF to Supabase Storage bucket <code className="rounded bg-white px-1">handbooks</code>{" "}
            (see README). This UI stays local until Slice 4 Storage is configured.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Log a lesson</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              Topic
              <input
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Hours
              <input
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Instructor
              <input
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
              />
            </label>
          </div>
          <button
            type="button"
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            onClick={() => {
              const h = Number(hours);
              if (!topic.trim() || Number.isNaN(h)) return;
              addLesson({
                date: new Date().toISOString().slice(0, 10),
                instructor,
                hours: h,
                topic: topic.trim(),
                skillsCompleted: skillsSeed.slice(0, 2),
                notes: "",
              });
              setTopic("");
            }}
          >
            Save lesson
          </button>
        </section>

        <ul className="space-y-3">
          {lessons.map((l) => (
            <li key={l.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="font-semibold text-slate-900">
                {l.date} — {l.topic}
              </p>
              <p className="text-sm text-slate-600">
                {l.hours}h with {l.instructor}
              </p>
              <p className="mt-2 text-xs text-slate-500">Skills: {l.skillsCompleted.join(", ")}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
