import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { NotificationBell } from "@/components/ops/NotificationBell";
import { HouseholdBadge } from "@/components/ui/HouseholdBadge";
import type { HouseholdId } from "@/types";
import { useAppStore } from "@/store/appStore";

export function ShoppingPage() {
  const shoppingItems = useAppStore((s) => s.shoppingItems);
  const addItem = useAppStore((s) => s.addShoppingItem);
  const toggle = useAppStore((s) => s.toggleShoppingPurchased);
  const [filter, setFilter] = useState<HouseholdId | "all">("all");
  const [name, setName] = useState("");
  const [qty, setQty] = useState("1");
  const [householdId, setHouseholdId] = useState<HouseholdId>("the_apt");

  const filtered =
    filter === "all" ? shoppingItems : shoppingItems.filter((s) => s.householdId === filter);

  return (
    <div>
      <PageHeader title="Shopping" right={<NotificationBell />} />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <div className="flex flex-wrap gap-2">
          {(["all", "the_house", "the_apt"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={[
                "rounded-full px-3 py-1 text-sm font-semibold",
                filter === f ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-800",
              ].join(" ")}
            >
              {f === "all" ? "All" : f === "the_house" ? "The House" : "The Apt"}
            </button>
          ))}
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Quick add</h2>
          <div className="mt-3 flex flex-col gap-2 md:flex-row">
            <input
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2"
              placeholder="Item"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="w-full rounded-lg border border-slate-200 px-3 py-2 md:w-24"
              placeholder="Qty"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
            <select
              className="rounded-lg border border-slate-200 px-3 py-2"
              value={householdId}
              onChange={(e) => setHouseholdId(e.target.value as HouseholdId)}
            >
              <option value="the_house">The House</option>
              <option value="the_apt">The Apt</option>
            </select>
            <button
              type="button"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              onClick={() => {
                if (!name.trim()) return;
                addItem({
                  name: name.trim(),
                  quantity: qty,
                  requestedBy: "laura",
                  priority: "normal",
                  purchased: false,
                  householdId,
                  weeklyEssential: false,
                });
                setName("");
              }}
            >
              Add
            </button>
          </div>
        </section>

        <ul className="space-y-2">
          {filtered.map((s) => (
            <li
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
            >
              <label className="flex flex-1 items-center gap-3">
                <input
                  type="checkbox"
                  checked={s.purchased}
                  onChange={() => toggle(s.id)}
                  className="h-5 w-5 rounded border-slate-300"
                />
                <span className={s.purchased ? "text-slate-400 line-through" : "font-medium"}>
                  {s.name}{" "}
                  <span className="text-slate-500">({s.quantity})</span>
                </span>
              </label>
              <div className="flex items-center gap-2">
                {s.weeklyEssential ? (
                  <span className="text-xs font-semibold uppercase text-blue-700">Weekly</span>
                ) : null}
                <HouseholdBadge householdId={s.householdId} />
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
