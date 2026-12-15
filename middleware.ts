import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/config";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    }
  );
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/connexion";
    url.search = `?suite=${encodeURIComponent(request.nextUrl.pathname + request.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }
  const pathname = request.nextUrl.pathname;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const adminOnly = ["/admin/offres", "/admin/tarifs", "/admin/equipe", "/admin/journal"].some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    );
    const { data: allowed, error } = await supabase.rpc(adminOnly ? "bd_is_admin" : "bd_is_staff");
    if (error || allowed !== true) {
      const denied = NextResponse.redirect(new URL("/espace", request.url));
      response.cookies.getAll().forEach((cookie) => denied.cookies.set(cookie));
      return denied;
    }
  }
  return response;
}

export const config = { matcher: ["/espace/:path*", "/admin/:path*"] };
