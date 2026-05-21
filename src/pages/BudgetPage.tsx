import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import type { Expense, ExpenseCategory } from "@/types";
import { useAppStore } from "@/store/appStore";

function startOfWeek(d: Date): string {
  const x = new Date(d);
  const day = x.getDay();
  const diff = x.getDate() - day + (day === 0 ? -6 : 1);
  x.setDate(diff);
  return x.toISOString().slice(0, 10);
}

function ExpenseQuickAdd({ onAdd }: { onAdd: (e: Omit<Expense, "id">) => void }) {
  const [amount, setAmount] = useState("20");
  const [category, setCategory] = useState<ExpenseCategory>("groceries");
  const [notes, setNotes] = useState("");

  return (
    <form
      className="mt-3 grid gap-3 md:grid-cols-2"
      onSubmit={(ev) => {
        ev.preventDefault();
        const n = Number(amount);
        if (Number.isNaN(n)) return;
        onAdd({
          amount: n,
          category,
          date: new Date().toISOString().slice(0, 10),
          userId: "laura",
          householdId: "the_apt",
          notes,
          shared: true,
        });
        setNotes("");
      }}
    >
      <label className="text-sm font-medium text-slate-700">
        Amount
        <input
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Category
        <select
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          value={category}
          onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
        >
          <option value="groceries">Groceries</option>
          <option value="gas">Gas</option>
          <option value="medical">Medical</option>
          <option value="utilities">Utilities</option>
          <option value="school">School</option>
          <option value="household">Household</option>
          <option value="transportation">Transportation</option>
          <option value="personal">Personal</option>
          <option value="free_items">Free items</option>
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700 md:col-span-2">
        Notes
        <input
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>
      <button
        type="submit"
        className="md:col-span-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
      >
        Add expense
      </button>
    </form>
  );
}

export function BudgetPage() {
  const expenses = useAppStore((s) => s.expenses);
  const addExpense = useAppStore((s) => s.addExpense);
  const weekStart = startOfWeek(new Date());
  const weekly = expenses.filter((e) => e.date >= weekStart);
  const total = weekly.reduce((a, e) => a + e.amount, 0);

  return (
    <div>
      <PageHeader title="Budget" subtitle="Shared and personal expenses" />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">This week</h2>
          <p className="mt-2 text-3xl font-bold text-slate-900">${total.toFixed(2)}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {weekly.map((e) => (
              <li key={e.id} className="flex justify-between border-t border-slate-100 pt-2">
                <span>
                  {e.category} — {e.notes ?? "Expense"}
                </span>
                <span className="font-semibold">${e.amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Quick add</h2>
          <ExpenseQuickAdd onAdd={addExpense} />
        </section>
      </main>
    </div>
  );
}
