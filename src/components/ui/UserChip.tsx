import { getUserById } from "@/data/mock/family";

export function UserChip({ userId, className = "" }: { userId: string; className?: string }) {
  const user = getUserById(userId);
  if (!user) {
    return (
      <span className={`rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 ${className}`}>
        Unknown
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${user.accentBgClass} ${user.accentClass} ${className}`}
    >
      {user.displayName}
    </span>
  );
}
