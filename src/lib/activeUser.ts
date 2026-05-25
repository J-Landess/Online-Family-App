import type { User as AuthUser } from "@supabase/supabase-js";
import { getUserById, users } from "@/data/mock/family";
import type { User as FamilyUser } from "@/types";
import { isSupabaseConfigured } from "@/lib/supabase";

/** Map Supabase auth user to the mock family roster via app_metadata.slug or email hint. */
export function resolveActiveFamilyUser(authUser: AuthUser | null): FamilyUser | null {
  if (!authUser) {
    if (!isSupabaseConfigured()) {
      return getUserById("regan") ?? null;
    }
    return null;
  }

  const slug = authUser.app_metadata?.slug as string | undefined;
  if (slug) {
    const bySlug = getUserById(slug);
    if (bySlug) return bySlug;
  }

  const email = authUser.email?.toLowerCase() ?? "";
  const byEmail = users.find(
    (u) => email.includes(u.id) || email.includes(u.displayName.toLowerCase()),
  );
  if (byEmail) return byEmail;

  return null;
}
