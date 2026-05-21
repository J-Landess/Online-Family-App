import { Link, useParams } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { useAppStore } from "@/store/appStore";
import { getUserById } from "@/data/mock/family";

export function EmergencyPage() {
  const { userId } = useParams();
  const profiles = useAppStore((s) => s.healthProfiles);
  const meds = useAppStore((s) => s.medications);
  const doctors = useAppStore((s) => s.doctors);
  const profile = profiles.find((p) => p.userId === userId);
  const user = userId ? getUserById(userId) : undefined;
  const activeMeds = meds.filter((m) => m.userId === userId && m.active);

  if (!userId || !profile || !user) {
    return (
      <div>
        <PageHeader title="Emergency" />
        <main className="p-6">
          <p className="text-slate-600">Profile not found.</p>
          <Link to="/health" className="mt-4 inline-block font-semibold text-blue-700">
            Back to health
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={`Emergency — ${user.displayName}`} subtitle="Large type for caregivers" />
      <main className="mx-auto max-w-2xl space-y-4 px-4 py-6 text-xl leading-relaxed">
        <section className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-6 text-rose-950">
          <p className="text-2xl font-bold">Allergies</p>
          <p className="mt-2">{profile.allergies.length ? profile.allergies.join(", ") : "None listed"}</p>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-2xl font-bold text-slate-900">Blood type</p>
          <p className="mt-2 text-slate-800">{profile.bloodType ?? "Unknown"}</p>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-2xl font-bold text-slate-900">Medications</p>
          <ul className="mt-2 list-disc pl-6 text-slate-800">
            {activeMeds.length === 0 ? <li>None listed</li> : null}
            {activeMeds.map((m) => (
              <li key={m.id}>
                {m.name} — {m.dosage} ({m.frequency})
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-2xl font-bold text-slate-900">Emergency contacts</p>
          <ul className="mt-2 space-y-2 text-slate-800">
            {profile.emergencyContacts.map((c) => (
              <li key={c.id}>
                {c.name} ({c.relationship}) — {c.phone}
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-2xl font-bold text-slate-900">Doctors</p>
          <ul className="mt-2 space-y-2 text-slate-800">
            {doctors
              .filter((d) => d.userId === userId)
              .map((d) => (
                <li key={d.id}>
                  {d.name} — {d.phone}
                </li>
              ))}
          </ul>
        </section>
        <Link to="/health" className="inline-block text-lg font-semibold text-blue-700">
          ← Health hub
        </Link>
      </main>
    </div>
  );
}
