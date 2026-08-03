import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const isLoginPage = request.nextUrl.pathname === "/admin/login";
  const session = request.cookies.get("admin_session")?.value;
  const isAuthed = Boolean(session) && session === process.env.ADMIN_SESSION_SECRET;

  if (!isAuthed && !isLoginPage) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthed && (isLoginPage || request.nextUrl.pathname === "/admin")) {
    return NextResponse.redirect(new URL("/admin/shipments", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*",
};
