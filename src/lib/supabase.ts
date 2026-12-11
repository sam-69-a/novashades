import { createBrowserClient } from "@supabase/ssr";

let browserClient: ReturnType<typeof createBrowserClient> | null = null;

/** Uses Supabase's cookie-backed SSR-compatible session storage. */
export function getSupabaseBrowserClient() {
  if (typeof window === "undefined") return null;

  const url = import.meta.env.VITE_SUPABASE_URL?.trim();
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !publishableKey) return null;

  browserClient ??= createBrowserClient(url, publishableKey, {
    cookieOptions: {
      name: "nova-auth",
      sameSite: "lax",
      secure: window.location.protocol === "https:",
      path: "/",
    },
  });

  return browserClient;
}
