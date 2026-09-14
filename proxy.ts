import { NextResponse, type NextRequest } from "next/server";

const legacyRoutes: Record<string, string> = {
  "/dashboard/calls": "/dashboard", "/dashboard/live": "/dashboard", "/dashboard/analytics": "/dashboard",
  "/dashboard/appointments": "/dashboard", "/dashboard/customers": "/dashboard", "/dashboard/logs": "/dashboard",
  "/dashboard/quality": "/dashboard", "/dashboard/ai": "/dashboard/receptionist",
  "/dashboard/business-hours": "/dashboard/business", "/dashboard/knowledge": "/dashboard/business",
  "/dashboard/services": "/dashboard/business", "/dashboard/phone-numbers": "/dashboard/settings",
  "/dashboard/team": "/dashboard/settings", "/dashboard/billing": "/dashboard/settings",
  "/dashboard/integrations": "/dashboard/settings",
};

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const target = legacyRoutes[path];
  if (target) return NextResponse.redirect(new URL(target, request.url));
  const sessionCookie = request.cookies.get("ringlya.session_token")?.value || request.cookies.get("__Secure-ringlya.session_token")?.value;
  if ((path.startsWith("/dashboard") || path.startsWith("/onboarding")) && !sessionCookie) return NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(path)}`, request.url));

  // A cookie can outlive its database session (for example after sessions are
  // truncated). Let the login and signup pages load in that case instead of
  // creating a /dashboard <-> /login redirect loop. Protected pages perform
  // the authoritative session check on the server.
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*", "/onboarding", "/login", "/signup"] };
