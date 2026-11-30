import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ACCOUNT_COOKIE, generateRef, isValidRef } from "@/lib/account";

// Next 16 renamed middleware to proxy. Issue an httpOnly account_ref cookie; account scoping reads it server-side.
export function proxy(request: NextRequest) {
  const existing = request.cookies.get(ACCOUNT_COOKIE)?.value;
  const response = NextResponse.next();
  if (!isValidRef(existing)) {
    const ref = generateRef();
    response.cookies.set(ACCOUNT_COOKIE, ref, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|opengraph-image|robots.txt|sitemap.xml).*)"],
};
