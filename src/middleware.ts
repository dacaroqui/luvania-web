import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { landingDefaultProfiles } from "@/data/landings/default-profiles";

export function middleware(request: NextRequest) {
  const profilePath = /^(\/lp\/[a-z0-9-]+)-(hombre|mujer)\/?$/.exec(request.nextUrl.pathname);
  if (profilePath && Object.hasOwn(landingDefaultProfiles, profilePath[1])) {
    const destination = request.nextUrl.clone();
    destination.pathname = profilePath[1];
    destination.hash = profilePath[2];
    return NextResponse.redirect(destination, 308);
  }

  const response = NextResponse.next();
  const host = request.headers.get("host") ?? "";
  if (host.endsWith(".vercel.app")) {
    response.headers.set("X-Robots-Tag", "noindex, follow");
  }
  if (request.nextUrl.searchParams.get("demo") === "carrito") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
